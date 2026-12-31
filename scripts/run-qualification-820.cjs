'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto'),cp=require('node:child_process'),os=require('node:os');
const {freshReportDirectory,campaignType,campaignFailed,resolveWorkers,resolveHistoricalWorkers,rejectWorkerOverride}=require('./qualification-820-policy.cjs');
const {qualityMime}=require('./public-quality-files.cjs');
const root=path.resolve(__dirname,'..'), args=process.argv.slice(2);
rejectWorkerOverride(args);
const workers=resolveWorkers(),historicalWorkers=resolveHistoricalWorkers();
const expected=process.env.QA_EXPECTED_SHA256;
const html=process.env.QA_HTML?fs.readFileSync(process.env.QA_HTML):cp.execFileSync('git',['cat-file','blob','HEAD:index.html'],{cwd:root,maxBuffer:40*1024*1024});
const sha=crypto.createHash('sha256').update(html).digest('hex');
if(expected&&sha!==expected.toLowerCase())throw Error('Candidate SHA-256 mismatch: '+sha);
const server=http.createServer((req,res)=>{
 let file;
 try{const u=new URL(req.url,'http://127.0.0.1'); const pathname=decodeURIComponent(u.pathname);if(pathname==='/'||pathname==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);return;}
 file=path.resolve(root,'.'+pathname);if(!file.startsWith(root+path.sep)||(!pathname.startsWith('/assets/')&&!qualityMime(pathname))){res.writeHead(404);res.end();return;}
 if(!fs.statSync(file).isFile())throw Error('not file');res.writeHead(200,{'Content-Type':qualityMime(pathname)||(file.endsWith('.webp')?'image/webp':'application/octet-stream')});fs.createReadStream(file).pipe(res);
 }catch{res.writeHead(404);res.end();}
});
const rows=require('../tests/historical-820-map.json');
const {validateRegister,oracleKey}=require('./qualification-820-register.cjs');
const registerIdentity=validateRegister(rows);
const work=fs.mkdtempSync(path.join(os.tmpdir(),'tech-qa-820-'));
const candidate=path.join(work,'index.html');fs.writeFileSync(candidate,html);
const flags=new Set(args.filter(x=>['--smoke','--web-only','--historical-only'].includes(x)));
const forwarded=args.filter(x=>!flags.has(x));
const modes=flags.has('--smoke')?['smoke']:flags.has('--web-only')?['web']:flags.has('--historical-only')?['historical']:['web','smoke','historical'];
const type=campaignType(forwarded);
const reportDir=freshReportDirectory(process.env.QA_REPORT_DIR?path.resolve(process.env.QA_REPORT_DIR):work);
const observations=new Map(),modeErrors={},modeMetrics={};
function suiteResults(suites,mode,parent=[]){
 for(const suite of suites||[]){
  const chain=[...parent,suite.title];
  for(const spec of suite.specs||[]){
   const names=chain.filter(Boolean).filter(x=>!x.endsWith('.spec.cjs'));
   const title=[...names,spec.title].join(' › ');
   if(spec.tests.length!==1||spec.tests[0].results.length>1)throw Error('Repeated execution or project for: '+title);
   const statuses=spec.tests.flatMap(t=>t.results.map(r=>r.status));
   const status=statuses.length?statuses.every(x=>x==='passed')?'PASS':statuses.some(x=>x==='failed'||x==='timedOut'||x==='interrupted')?'FAIL':'SKIPPED':'NOT_RUN';
   const key=[mode,path.basename(spec.file||suite.file||''),title].join('\0');
   if(observations.has(key))throw Error('Duplicate executed oracle: '+key);
   observations.set(key,{status,statuses});
  }
  suiteResults(suite.suites,mode,chain);
 }
}
function run(cmd,args,env,cwd){
 return new Promise((resolve,reject)=>{const child=cp.spawn(cmd,args,{cwd,env,stdio:'inherit'});child.on('error',reject);child.on('exit',code=>resolve(code??1));});
}
server.listen(0,'127.0.0.1',async()=>{
 const base='http://127.0.0.1:'+server.address().port+'/';
 const env={...process.env,QA_BASE_URL:base,QA_HTML:candidate,QA_CANDIDATE_SHA256:sha,QA_VIEWPORT_ONLY:'1'};
 console.log(JSON.stringify({candidateSha256:sha,base,reportDir,modes,workers,historicalWorkers,campaignType:type.kind}));
 let bad=false;
 try{
  const cli=require.resolve('@playwright/test/cli');
  for(const mode of modes){
   let config=path.join(root,mode==='smoke'?'playwright.config.cjs':'playwright.functional.config.cjs');
   if(mode==='historical'){
    if(!env.QA_HISTORICAL_SOURCES){modeErrors[mode]='SOURCES_ABSENTES: set QA_HISTORICAL_SOURCES to authenticated original 664 directory';bad=true;continue;}
    const generated=path.join(work,'historical');
    const prep=await run(process.execPath,[path.join(root,'scripts','prepare-historical-web-checks.cjs'),env.QA_HISTORICAL_SOURCES,generated],env,root);
    if(prep!==0){modeErrors[mode]='SOURCE_AUTHENTICATION_OR_GENERATION_FAILED';bad=true;continue;}
    config=path.join(generated,'playwright.historical.config.cjs');
    fs.writeFileSync(config,`module.exports={testDir:'.',testMatch:['action.spec.cjs','advanced.spec.cjs','audit.spec.cjs','differential.spec.cjs','full.spec.cjs','hidden.spec.cjs','tactical.spec.cjs'],workers:${historicalWorkers},fullyParallel:true,retries:0,timeout:120000,expect:{timeout:15000},use:{browserName:'firefox'}};\n`);
   }
   const result=path.join(reportDir,mode+'.json');
   const started=Date.now();
   const code=await run(process.execPath,[cli,'test','--config',config,...forwarded.filter(x=>!x.startsWith('--reporter')),'--reporter=list,json','--output',path.join(reportDir,mode+'-artifacts')],{...env,PLAYWRIGHT_JSON_OUTPUT_NAME:result},root);
   if(code!==0){bad=true;modeErrors[mode]='RUNNER_EXIT_'+code;}
   if(fs.existsSync(result)){
    const parsed=JSON.parse(fs.readFileSync(result,'utf8'));
    const configured=mode==='smoke'?1:mode==='historical'?historicalWorkers:workers;
    if(parsed.config?.workers!==configured){bad=true;modeErrors[mode]='UNEXPECTED_WORKER_COUNT';}
    modeMetrics[mode]={configuredWorkers:configured,reportedWorkers:parsed.config?.workers,durationMs:Date.now()-started,stats:parsed.stats};
    suiteResults(parsed.suites,mode);
   }
   else {bad=true;modeErrors[mode]=modeErrors[mode]||'REPORT_MISSING';}
  }
  const register=rows.map(r=>{
   const observation=observations.get(oracleKey(r));
   const status=observation?.status||(modes.includes(r.suite)&&modeErrors[r.suite]?.startsWith('SOURCES_ABSENTES')?'BLOCKED_SOURCE':modes.includes(r.suite)&&modeErrors[r.suite]?.includes('GENERATION_FAILED')?'BLOCKED_GENERATION':'NOT_RUN');
   return {id:r.id,suite:r.suite,file:r.file,title:r.title,status,duplicateOf:r.duplicateOf||null,adaptation:r.adaptation};
  });
  const counts=Object.fromEntries([...new Set(register.map(r=>r.status))].map(s=>[s,register.filter(r=>r.status===s).length]));
  const known=new Set(rows.map(oracleKey));
  const unrecognized=[...observations.keys()].filter(x=>!known.has(x));
  const mapped=new Set(rows.filter(r=>modes.includes(r.suite)).map(oracleKey));
  const missing=[...mapped].filter(k=>!observations.has(k));
  const additionalTests=unrecognized.map(k=>({test:k.split('\0'),...observations.get(k)}));
  const result={candidateSha256:sha,campaignType:type.kind,purpose:process.env.QA_DIAGNOSTIC==='1'?'performance-diagnostic':'qualification',selectedModes:modes,workers,historicalWorkers,modeMetrics,registerCount:register.length,uniqueHistoricalOracles:registerIdentity.uniqueHistoricalOracles,canonicalByMode:registerIdentity.canonicalByMode,aliases:registerIdentity.aliases,observedOracles:observations.size,counts,modeErrors,unrecognized,additionalTests,missing,register};
  fs.writeFileSync(path.join(reportDir,'register-820-results.json'),JSON.stringify(result,null,2));
  console.log(JSON.stringify({counts,modeErrors,unrecognized:unrecognized.length,report:path.join(reportDir,'register-820-results.json')}));
  if(campaignFailed({register,modes,missing,unrecognized,modeErrors,type}))bad=true;
 }catch(e){console.error(e);bad=true;}
 finally{server.close();process.exitCode=bad?1:0;}
});

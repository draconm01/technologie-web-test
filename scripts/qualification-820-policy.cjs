'use strict';
const fs=require('node:fs'),path=require('node:path');
function freshReportDirectory(parent){
 fs.mkdirSync(parent,{recursive:true});
 return fs.mkdtempSync(path.join(parent,'qualification-820-'));
}
function campaignType(args){
 const list=args.includes('--list');
 const partial=args.some(x=>x==='--grep'||x==='-g'||x==='--grep-invert'||x==='-gv'||x.startsWith('--grep=')||x.startsWith('--grep-invert=')||x.startsWith('-g=')||x.startsWith('-gv='));
 return {list,partial,kind:list?(partial?'partial-inventory':'inventory'):(partial?'partial-execution':'execution')};
}
function campaignFailed({register,modes,missing,unrecognized,modeErrors,type}){
 const selected=register.filter(r=>modes.includes(r.suite));
 if(Object.keys(modeErrors).length||selected.some(r=>r.status==='FAIL'||r.status.startsWith('BLOCKED')))return true;
 if(type.partial)return false;
 if(missing.length||unrecognized.length)return true;
 return !type.list&&selected.some(r=>r.status!=='PASS');
}
// Two isolated Playwright processes at most; use 1 to diagnose resource contention.
function resolveWorkers(value=process.env.QA_WORKERS){
 if(value===undefined||value==='')return 2;
 if(value!=='1'&&value!=='2')throw Error('QA_WORKERS must be 1 or 2');
 return Number(value);
}
// Moteur: le gain mesuré avec deux workers est négligeable; garder 1 hors diagnostic.
function resolveHistoricalWorkers(value=process.env.QA_HISTORICAL_WORKERS){
 return value===undefined||value===''?1:resolveWorkers(value);
}
function rejectWorkerOverride(args){
 if(args.some(a=>a==='--workers'||a==='-j'||a.startsWith('--workers=')||a.startsWith('-j=')))throw Error('Use QA_WORKERS=1 or 2 for web (QA_HISTORICAL_WORKERS for diagnostics); smoke remains sequential');
 const forbidden=['--repeat-each','--retries','--config','-c','--project','--fully-parallel'];
 if(args.some(a=>forbidden.some(f=>a===f||a.startsWith(f+'='))))throw Error('Cannot override canonical browser/config or repeat historical oracles');
}
module.exports={freshReportDirectory,campaignType,campaignFailed,resolveWorkers,resolveHistoricalWorkers,rejectWorkerOverride};

'use strict';
const {test,expect}=require('@playwright/test');
const {qualityMime}=require('../scripts/public-quality-files.cjs');const {pathToFileURL}=require('node:url');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const data=require('./historical-820-map.json'),{scanTheme}=require('../scripts/theme-scan.cjs');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'));
const sha=crypto.createHash('sha256').update(html).digest('hex');
if(process.env.QA_EXPECTED_SHA256&&sha!==process.env.QA_EXPECTED_SHA256.toLowerCase())throw Error('Unexpected candidate SHA');
const canonical=data.filter(r=>!r.duplicateOf),ids=canonical.map(r=>r.id).sort(),aliases=data.filter(r=>r.duplicateOf);
let server,base;
test.beforeAll(async()=>{server=http.createServer((req,res)=>{try{let u=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(u==='/'||u==='/index.html')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html);if(!u.startsWith('/assets/')&&!qualityMime(u))return res.writeHead(404).end();let f=path.resolve(root,'.'+u);if(!f.startsWith(root+path.sep)||!fs.existsSync(f))return res.writeHead(404).end();res.writeHead(200,{'Content-Type':qualityMime(u)||(u.endsWith('.webp')?'image/webp':'application/octet-stream')});fs.createReadStream(f).pipe(res);}catch{res.writeHead(404).end();}});await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok)});base='http://127.0.0.1:'+server.address().port+'/';});
test.afterAll(async()=>{if(server)await new Promise(ok=>server.close(ok));});
async function open(page,touch=false){await page.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());await page.goto(base);const qa=page.locator('.home-info-tools [data-act="quality"]');await expect(qa).toBeVisible();expect(await page.evaluate(()=>({loaded:typeof window.TECHNOLOGIE_PERMANENT_QA!=='undefined',scripts:[...document.scripts].filter(x=>x.src.includes('/quality/')).length}))).toEqual({loaded:false,scripts:0});await (touch?qa.tap():qa.click());await expect(page.locator('.qa-catalog-overlay')).toBeVisible();return page.locator('.qa-catalog-overlay');}
test('all 818 distinct register IDs are listed once; 31 archives and two aliases are retained without duplicate rows',async({page})=>{
 const o=await open(page);await expect(o).toContainText('820 identifiants · 818 contrôles distincts');await expect(o).toContainText('31 tests historiques');await expect(o.locator('#qaTestCount')).toHaveText('Résultats 1–40 sur 849');
 let got=[],archive=0;for(let i=0;i<22;i++){const rows=await o.locator('.qa-test').evaluateAll(a=>a.map(e=>({id:e.dataset.qaId,cat:e.dataset.qaCategory})));expect(rows.length).toBeGreaterThan(0);expect(rows.length).toBeLessThanOrEqual(40);for(const r of rows)r.id?got.push(r.id):archive++;if(i<21)await o.locator('[data-qa-page="1"]').first().click();}
 expect(got.sort()).toEqual(ids);expect(archive).toBe(31);await expect(o.locator('[data-qa-page="1"]').first()).toBeDisabled();await expect(o.locator('#qaTestCount')).toHaveText('Résultats 841–849 sur 849');
 for(const a of aliases){await o.locator('#qaTestSearch').fill(a.id);await expect(o.locator('.qa-test')).toHaveCount(1);const row=o.locator('.qa-test');await expect(row).toHaveAttribute('data-qa-id',a.duplicateOf);await row.locator('summary').click();await expect(row).toContainText(a.id);await expect(row).toContainText('même contrôle');}
 await o.locator('#qaTestSearch').fill('');await o.locator('#qaTestCategory').selectOption('ACTION');await expect(o.locator('#qaTestCount')).toHaveText('Résultats 1–40 sur 270');await expect(o.locator('.qa-test[data-qa-category="ACTION"]')).toHaveCount(40);
 await o.locator('#qaTestSearch').fill('QA-ACTION-001');await expect(o.locator('.qa-test')).toHaveCount(1);const row=o.locator('.qa-test');await row.locator('summary').click();await expect(row).toContainText('Source historique privée');await expect(row).toContainText('Réussi · V25 lot 47 R2');await expect(row).toContainText('3a1bff15f943f55f83bb1cfd4e6f595159cc9d8e6a7e02574a86ef2af3928a32');
 await o.locator('#qaTestSearch').fill('un-test-qui-n-existe-pas');await expect(o.locator('#qaTestCount')).toHaveText('0 résultat');await expect(o.locator('.qa-test')).toHaveCount(0);
});
for(const [device,viewport,touch] of [['portrait',{width:360,height:800},true],['paysage',{width:844,height:390},true],['bureau',{width:1280,height:800},false]])for(const colorScheme of ['light','dark'])test.describe(`${device} ${colorScheme}`,()=>{
 test.use({viewport,hasTouch:touch,isMobile:false,colorScheme});
 test('catalogue accessible, lisible, filtres et pagination sans débordement',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));const o=await open(page,touch);await expect(o).toContainText('jamais au candidat courant');await expect(o.locator('#qaTestSearch')).toBeVisible();await expect(o.locator('#qaTestCategory')).toBeVisible();
  const act=el=>touch?el.tap():el.click();await act(o.locator('.qa-file > summary').first());await act(o.locator('.qa-file[open] .qa-test > summary').first());await expect(o.locator('.qa-test[open] pre code').first()).toBeVisible();
  const scan=await page.evaluate(scanTheme);expect(scan.activeRoot).toBe('quality');expect(scan.bad).toEqual([]);expect(scan.gradientSamples.filter(x=>x.min<x.limit)).toEqual([]);
  await o.locator('#qaTestSearch').fill('QA-AUDIT-001');await expect(o.locator('.qa-test')).toHaveCount(1);await act(o.locator('.qa-test summary'));await expect(o.locator('.qa-test')).toContainText('Sources historiques privées');
  const sizes=await o.locator('.qa-catalog-scroll').evaluate(e=>({scroll:e.scrollWidth,client:e.clientWidth}));expect(sizes.scroll).toBeLessThanOrEqual(sizes.client+2);
  const detail=await page.evaluate(scanTheme);expect(detail.bad).toEqual([]);expect(detail.gradientSamples.filter(x=>x.min<x.limit)).toEqual([]);expect(errors).toEqual([]);
  await act(o.locator('.modal-close-x'));await expect(o).toHaveCount(0);
 });
});

for(const colorScheme of ['light','dark'])test.describe('standalone '+colorScheme,()=>{
 test.use({viewport:{width:360,height:800},colorScheme,hasTouch:true,isMobile:false});
 test('independent quality page, same register, theme, filters and return',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());await page.goto(base+'quality/qualite.html');const o=page.locator('.qa-catalog-overlay');await expect(o).toBeVisible();await expect(page.locator('html')).toHaveAttribute('data-theme-effective',colorScheme);await expect(o.locator('#qaTestCount')).toHaveText('Résultats 1–40 sur 849');await expect(o).toContainText('V25 lot 47 R2');expect(await page.evaluate(()=>!!document.querySelector('#game'))).toBe(false);await o.locator('#qaTestSearch').fill('QA-AUDIT-001');await expect(o.locator('.qa-test')).toHaveCount(1);await o.locator('.qa-test summary').tap();const scan=await page.evaluate(scanTheme);expect(scan.bad).toEqual([]);expect(scan.gradientSamples.filter(x=>x.min<x.limit)).toEqual([]);const sizes=await o.locator('.qa-catalog-scroll').evaluate(e=>({scroll:e.scrollWidth,client:e.clientWidth}));expect(sizes.scroll).toBeLessThanOrEqual(sizes.client+2);await o.locator('.modal-close-x').tap();await expect(page.locator('.home-info-tools [data-act="quality"]')).toBeVisible();expect(errors).toEqual([]);
 });
});
test('local HTML opens catalogue without an HTTP server or external requests',async({page,context})=>{
 const blocked=[];await page.route(/^https?:/,r=>{blocked.push(r.request().url());return r.abort()});await context.setOffline(true);await page.goto(pathToFileURL(path.join(root,'index.html')).href);await expect(page.locator('.home-info-tools [data-act="quality"]')).toBeVisible();await page.locator('.home-info-tools [data-act="quality"]').click();const o=page.locator('.qa-catalog-overlay');await expect(o).toBeVisible();await expect(o.locator('#qaTestCount')).toHaveText('Résultats 1–40 sur 849');await o.locator('.modal-close-x').click();await expect(o).toHaveCount(0);await page.goto(pathToFileURL(path.join(root,'quality','qualite.html')).href);await expect(page.locator('.qa-catalog-overlay')).toBeVisible();await expect(page.locator('#qaTestCount')).toHaveText('Résultats 1–40 sur 849');expect(blocked).toEqual([]);
});

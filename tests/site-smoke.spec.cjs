const {test,expect}=require('@playwright/test');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'assets/art-manifest.json'),'utf8'));
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
test('home menu and six selectable factions',async({browser})=>{
 // A single canonical oracle retains the former desktop AND mobile smoke variants.
 for(const viewport of [{width:412,height:915},{width:1280,height:720}]){
  const context=await browser.newContext({viewport});
  try{
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base,{waitUntil:'domcontentloaded'});
   await expect(page.locator('.home-title')).toContainText('TECHNOLOGIE');
   await expect(page.locator('.home-menu button')).toHaveCount(9);
   await page.locator('.home-menu [data-act="new"]').click();
   const factions=page.locator('.factions button[data-act="faction"]');
   await expect(factions).toHaveCount(6);
   for(let i=0;i<6;i++){await factions.nth(i).click();await expect(factions.nth(i)).toHaveAttribute('aria-pressed','true')}
   expect(errors).toEqual([]);
  }finally{await context.close();}
 }
});
test('all 238 assets load and decode in Chromium',async({page})=>{
 await page.goto(base,{waitUntil:'domcontentloaded'});
 const failures=await page.evaluate(async entries=>{
  let cursor=0;const failures=[];
  async function worker(){while(cursor<entries.length){const e=entries[cursor++];try{
   const response=await fetch(new URL(e.path,document.baseURI));
   if(!response.ok)throw Error('HTTP '+response.status);
   const blob=await response.blob();if(blob.size!==e.bytes)throw Error('wrong size');
   const image=await createImageBitmap(blob);if(image.width<1||image.height<1)throw Error('empty image');image.close();
  }catch(err){failures.push(e.id+': '+err.message)}}}
  await Promise.all(Array.from({length:8},worker));return failures;
 },manifest.files);
 expect(failures).toEqual([]);
});

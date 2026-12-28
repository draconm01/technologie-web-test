// Audit géométrique et visuel des 6 tutoriels interactifs (desktop + mobile, clair + sombre).
// Pour chaque étape : cible active, indice visuel, recouvrement éventuel par le panneau, clic souris réel.
const path = require('path');
const fs = require('fs');
const os = require('os');
const { firefox }=require(process.env.PLAYWRIGHT_CORE_PATH||"playwright-core");
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';
const OUT = process.env.SHOT_DIR || path.join(os.tmpdir(), 'technologie-audit-tutoriels');
fs.mkdirSync(OUT, { recursive: true });

const OLD_PROFILES = [
  { name: 'desktop', viewport: { width: 1366, height: 768 }, opts: {}, scheme: 'light', shots: true },
  { name: 'desktopDark', viewport: { width: 1366, height: 768 }, opts: {}, scheme: 'dark', shots: false },
  { name: 'mobile390', viewport: { width: 390, height: 844 }, opts: { isMobile:false, hasTouch: true, deviceScaleFactor: 1 }, scheme: 'light', shots: true },
  { name: 'mobile390Dark', viewport: { width: 390, height: 844 }, opts: { isMobile:false, hasTouch: true, deviceScaleFactor: 1 }, scheme: 'dark', shots: false },
  { name: 'mobile360', viewport: { width: 360, height: 640 }, opts: { isMobile:false, hasTouch: true, deviceScaleFactor: 1 }, scheme: 'light', shots: true }
];
const PROFILES=[{name:'desktop',viewport:{width:1366,height:768},opts:{},scheme:'light',shots:true}, ...['compact','normal','comfort'].map((layout,i)=>({name:'mobile360-'+layout,viewport:{width:360,height:640},opts:{isMobile:false,hasTouch:true,deviceScaleFactor:1},scheme:i===2?'dark':'light',shots:true,layout,text:i===2?'xlarge':'normal'})),{name:'mobile390-large',viewport:{width:390,height:844},opts:{isMobile:false,hasTouch:true,deviceScaleFactor:1},scheme:'light',shots:true,layout:'normal',text:'large'}, {name:'mobile360-type',viewport:{width:360,height:640},opts:{isMobile:false,hasTouch:true,deviceScaleFactor:1},scheme:'light',shots:true,layout:'compact',text:'large',sort:'type'}, {name:'mobile360-name',viewport:{width:360,height:640},opts:{isMobile:false,hasTouch:true,deviceScaleFactor:1},scheme:'light',shots:true,layout:'normal',text:'xlarge',sort:'name'}];
const MODULES = [
  { id: 'first-steps', prefix: null, finish: 'trainingfinish', done: 'done' },
  { id: 'attack', prefix: 'attack', finish: 'attacktrainingfinish', done: 'attack-done' },
  { id: 'defense', prefix: 'defense', finish: 'defensetrainingfinish', done: 'defense-done' },
  { id: 'abilities', prefix: 'abilities', finish: 'abilitiestrainingfinish', done: 'abilities-done' },
  { id: 'technology', prefix: 'technology', finish: 'technologytrainingfinish', done: 'technology-done' },
  { id: 'full-game', prefix: 'fullgame', finish: 'fullgametrainingfinish', done: 'fullgame-done' }
];

async function inspect(page) {
  return page.evaluate(() => {
    const rect = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), right: Math.round(r.right), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
    const overlap = (a, b) => a && b ? Math.max(0, Math.min(a.right, b.right) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y)) : 0;
    const visible = (el) => { if (!el) return false; const cs = getComputedStyle(el), r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
    const sels = ['.tech37c-focus', '.tech37c-focus-card', '.tech37-defense-focus-card', '.tech37-fullgame-focus-card', '.tech37-ability-control-focus', '.tech37-technology-focus', '.tech37-right-focus'];
    let target = null, targetClass = null;
    for (const s of sels) { const el = document.querySelector(s); if (el) { target = el; targetClass = s; break; } }
    const panel = document.getElementById('tech37-training');
    const pr = rect(panel), tr = rect(target);
    const hit = target ? document.elementFromPoint((tr.x + tr.right) / 2, (tr.y + tr.bottom) / 2) : null;
    const hitInside = !!(target && hit && (hit === target || target.contains(hit)));
    const hitDesc = hit ? hit.tagName + '.' + String(hit.className).slice(0, 46) + (hit.dataset?.act ? '[' + hit.dataset.act + ']' : '') : null;
    const cues = [...document.querySelectorAll('[id^="tech37-"][id$="-cue"]')].filter(visible).map(el => ({ id: el.id, text: el.textContent, rect: rect(el), overlapPanel: overlap(pr, rect(el)) }));
    const after = target ? getComputedStyle(target, '::after') : null;
    const cs = target ? getComputedStyle(target) : null;
    const ring = target?.querySelector('.tech37-attack-focus-ring,.tech37-defense-focus-ring,.tech37-fullgame-focus-ring') || null;
    const ringBorder = ring ? getComputedStyle(ring).border : null;
    // modale ouverte : bouton de fermeture visible
    const modal = document.getElementById('modal');
    let modalClose = null, modalInfo = null;
    if (modal && visible(modal)) {
      const cands = [...modal.querySelectorAll('.modal-close-x, [data-act="close"]')].filter(visible);
      const close = cands.find(el => { const r = el.getBoundingClientRect(); const h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return h && (h === el || el.contains(h)); }) || cands[0] || null;
      if (close) {
        const cr = rect(close);
        const ch = document.elementFromPoint((cr.x + cr.right) / 2, (cr.y + cr.bottom) / 2);
        modalClose = { rect: cr, act: close.dataset.act || '', cls: String(close.className), hitDesc: ch ? ch.tagName + '.' + String(ch.className).slice(0, 40) : null, hitOk: !!(ch && (ch === close || close.contains(ch))), overlapPanel: overlap(pr, cr) };
      }
      modalInfo = { kind: modal.dataset.kind || '', panel: rect(modal.querySelector('.modal')) };
    }
    return {
      trainingStep: document.body.dataset.trainingStep || null,
      panel: pr,
      target: tr,
      targetClass,
      targetAct: target?.dataset?.act || null,
      targetUid: target?.dataset?.uid || null,
      targetTeam: target?.dataset?.team || null,
      targetText: (target?.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 70),
      targetClassFull: target ? String(target.className) : null,
      targetInViewport: tr ? tr.x >= 0 && tr.y >= 0 && tr.right <= innerWidth && tr.bottom <= innerHeight : null,
      overlapPanel: overlap(pr, tr),
      hitInside,
      hitDesc,
      outline: cs ? cs.outline : null,
      boxShadow: cs ? cs.boxShadow : null,
      ring: ringBorder,
      afterContent: after ? after.content : null,
      afterTop: after ? after.top : null,
      afterRight: after ? after.right : null,
      cues,
      modalClose,
      modalInfo,
      innerW: innerWidth, innerH: innerHeight,
      scrollY: Math.round(scrollY)
    };
  });
}

async function targetPoint(page, kind) {
  return page.evaluate((kind) => {
    const visible = (el) => { if (!el) return false; const cs = getComputedStyle(el), r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
    let el = null;
    if (kind === 'close') {
      const modal = document.getElementById('modal');
      const cands = modal ? [...modal.querySelectorAll('.modal-close-x, [data-act="close"]')].filter(visible) : [];
      el = cands.find(x => { const r = x.getBoundingClientRect(); const h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return h && (h === x || x.contains(h)); }) || cands[0] || null;
    } else {
      for (const s of ['.tech37c-focus', '.tech37c-focus-card', '.tech37-defense-focus-card', '.tech37-fullgame-focus-card', '.tech37-ability-control-focus', '.tech37-technology-focus', '.tech37-right-focus']) {
        const q = document.querySelector(s); if (q) { el = q; break; }
      }
    }
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, text: (el.innerText || '').replace(/\s+/g, ' ').slice(0, 50), sel: kind === 'close' ? 'close' : String(el.className).slice(0, 50) };
  }, kind);
}

function signature(s) {
  return [s.trainingStep, s.targetClass, s.targetAct, s.targetUid, s.targetTeam, s.targetText, s.modalClose ? 'modal' : '', s.modalInfo?.kind || ''].join('|');
}

async function runModule(browser, profile, mod) {
  const ctx = await browser.newContext({ viewport: profile.viewport, colorScheme: profile.scheme, ...profile.opts });
  if(profile.sort)await ctx.addInitScript(sort=>{let k='technologie_ui_preferences_v274';if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({handSort:sort,layoutVersion:2}));},profile.sort);const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  const res = { module: mod.id, profile: profile.name, steps: [], blocked: [], completed: false, errors };
  try {
    await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==new URL(BASE).origin)return r.abort();const rel=u.pathname==='/'?'index.html':u.pathname.slice(1);const root=process.env.TUTORIAL_ASSETS_ROOT||path.dirname(process.env.TUTORIAL_HTML||process.env.QA_HTML||path.resolve(__dirname,'../../index.html'));const f=rel==='index.html'?path.resolve(process.env.TUTORIAL_HTML||process.env.QA_HTML||path.join(root,'index.html')):path.resolve(root,rel);if((rel!=='index.html'&&!f.startsWith(path.resolve(root)+path.sep))||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404});return r.fulfill({path:f});});await page.goto(BASE,{waitUntil:'load'});if(profile.layout){await page.locator('.home-menu [data-act="settings"]').tap();await page.locator('[data-key="layout"][data-value="'+profile.layout+'"]').tap();await page.locator('[data-key="text"][data-value="'+profile.text+'"]').tap();await page.goto(BASE,{waitUntil:'load'});}
    await page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 20000 });
    if(profile.sort){await page.locator('.home-menu [data-act="new"]').tap();await page.locator('.secondary-page-modal [data-act="faction"]').first().tap();await page.locator('.secondary-page-modal [data-act="start"]').tap();await page.locator('#fieldSection').waitFor();await page.locator('[data-act="handsort"][data-value="'+profile.sort+'"]').tap();await page.waitForTimeout(300);if(await page.locator('[data-act="handsort"][data-value="'+profile.sort+'"]').getAttribute('aria-pressed')!=='true')throw new Error('requested sort not activated');await page.locator('[data-act="home"]').first().tap();}await page.locator('[data-act="traininghub"]').click();
    await page.locator(`.training-hub-list [data-act="trainingmodule"][data-id="${mod.id}"]`).click();
    if (mod.prefix) await page.waitForFunction((p) => (document.body.dataset.trainingStep || '').startsWith(p + '-'), mod.prefix, { timeout: 8000 });
    else await page.waitForFunction(() => document.body.dataset.trainingStep !== undefined, null, { timeout: 8000 });
    await page.waitForTimeout(850);
    let guard = 0;
    while (guard++ < 25) {
      const s = await inspect(page);
      const tag = `${profile.name}_${mod.id}_${String(res.steps.length).padStart(2, '0')}_${s.trainingStep}`;
      // Captures pour inspection visuelle
      if (profile.shots || (s.overlapPanel > 0 || (s.target && !s.hitInside) || (s.modalClose && !s.modalClose.hitOk))) {
        try { await page.screenshot({ path: path.join(OUT, `audit_${tag}.png`) }); } catch {}
      }

      const flags = [];
      if(profile.sort){const activeSort=await page.locator('[data-act="handsort"][aria-pressed="true"]').first().getAttribute('data-value').catch(()=>null);if(activeSort&&activeSort!==profile.sort)flags.push('WRONG_HAND_SORT:'+activeSort);}
      const extra=await page.evaluate(()=>{const active=!!document.body.dataset.trainingStep,shown=e=>{const r=e.getBoundingClientRect();return getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&r.width>0&&r.height>0;},hint=[...document.querySelectorAll('.hand-turn-guidance,.ux1-turn-guidance')].some(shown);const panel=document.querySelector('#tech37-training'),host=document.querySelector('#modal[data-kind="abilityInfo"]:not(.hidden)'),sheet=host?.querySelector('.modal'),r=sheet?.getBoundingClientRect(),p=panel?.getBoundingClientRect();return {hint:active&&hint,modalOverlap:!!(r&&p&&shown(panel)&&r.top<p.bottom&&r.bottom>p.top&&r.left<p.right&&r.right>p.left),modalWithinViewport:!r||(r.top>=-1&&r.bottom<=innerHeight+1),resume:host?!![...host.querySelectorAll('[data-act="close"]')].find(x=>x.textContent.includes('Reprendre le combat')):true};});if(extra.hint)flags.push('GENERIC_HINT_VISIBLE_DURING_TRAINING');if(extra.modalOverlap)flags.push('ABILITY_SHEET_UNDER_PANEL');if(!extra.modalWithinViewport)flags.push('ABILITY_SHEET_OUT_OF_VIEWPORT');if(!extra.resume)flags.push('RESUME_MISSING');
      const cueCheck=await page.evaluate(()=>{
        const target=document.querySelector('.tech37c-focus,.tech37c-focus-card,.tech37-defense-focus-card,.tech37-fullgame-focus-card,.tech37-ability-control-focus,.tech37-technology-focus,.tech37-right-focus');
        if(!target)return null;
        const live=[...document.querySelectorAll('[id^="tech37-"][id$="-cue"]')].find(x=>x.getBoundingClientRect().width>0&&getComputedStyle(x).visibility!=='hidden');
        const t=target.getBoundingClientRect(),a=getComputedStyle(target,'::after'),r=live?.getBoundingClientRect();
        let box=r?{left:r.left,top:r.top,right:r.right,bottom:r.bottom}:null;
        let pseudo=false;
        if(!box&&a.content!=='none'&&a.content!=='normal'&&a.content.includes('Touchez ici')){
          pseudo=true;const px=x=>Number.parseFloat(x)||0,tc=getComputedStyle(target),b=px(tc.borderLeftWidth),bt=px(tc.borderTopWidth),width=px(a.width)+(a.boxSizing==='border-box'?0:px(a.paddingLeft)+px(a.paddingRight)+px(a.borderLeftWidth)+px(a.borderRightWidth)),height=px(a.height)+(a.boxSizing==='border-box'?0:px(a.paddingTop)+px(a.paddingBottom)+px(a.borderTopWidth)+px(a.borderBottomWidth));
          let x=a.left!=='auto'?t.left+b+px(a.left):t.right-px(tc.borderRightWidth)-px(a.right)-width,y=t.top+bt+px(a.top);
          if(a.transform!=='none'){const m=new DOMMatrix(a.transform);x+=m.m41;y+=m.m42;}
          box={left:x,top:y,right:x+width,bottom:y+height};
        }
        if(!box)return {kind:'absent',act:target.dataset.act,target:target.className};
        let clipping=[];
        for(let e=pseudo?target:live?.parentElement;e&&e!==document.body;e=e.parentElement){
          const c=getComputedStyle(e),er=e.getBoundingClientRect(),l=er.left+e.clientLeft,tr=er.top+e.clientTop,rr=l+e.clientWidth,bb=tr+e.clientHeight;
          if((!['visible','unset'].includes(c.overflowX)&&(box.left<l-1||box.right>rr+1))||(!['visible','unset'].includes(c.overflowY)&&(box.top<tr-1||box.bottom>bb+1)))clipping.push({tag:e.tagName,id:e.id,cls:String(e.className).slice(0,100),overflow:[c.overflowX,c.overflowY],rect:[l,tr,rr,bb]});
        }
        const panel=document.querySelector('#tech37-training')?.getBoundingClientRect(),nav=document.querySelector('.quicknav')?.getBoundingClientRect();
        const intersects=(v)=>v&&Math.min(v.right,box.right)>Math.max(v.left,box.left)&&Math.min(v.bottom,box.bottom)>Math.max(v.top,box.top);
        let painted=true,costOverlap=false;if(live){const old=live.style.pointerEvents;live.style.pointerEvents='auto';const hit=document.elementFromPoint((box.left+box.right)/2,(box.top+box.bottom)/2);painted=hit===live||live.contains(hit);live.style.pointerEvents=old;if(live.id==='tech37-first-card-cue'){costOverlap=!!intersects(target.querySelector('.cost')?.getBoundingClientRect());}}return {kind:pseudo?'pseudo':'element',painted,costOverlap,text:live?.textContent||a.content,box,clipping,panelOverlap:!!intersects(panel),navOverlap:!!intersects(nav),offscreen:box.left<0||box.top<0||box.right>innerWidth||box.bottom>innerHeight,act:target.dataset.act,target:target.className};
      });
      if(cueCheck){
        if(cueCheck.kind==='absent')flags.push('NO_TOUCH_LABEL');
        if(cueCheck.clipping?.length)flags.push('TOUCH_LABEL_CLIPPED');if(cueCheck.painted===false)flags.push('TOUCH_LABEL_OCCLUDED');if(cueCheck.costOverlap)flags.push('TOUCH_LABEL_OVER_COST');if(cueCheck.box&&s.target&&cueCheck.box.bottom>s.target.y-3)flags.push('TOUCH_LABEL_NOT_ABOVE_FRAME');
        if(cueCheck.panelOverlap)flags.push('TOUCH_LABEL_UNDER_PANEL');
        if(cueCheck.navOverlap)flags.push('TOUCH_LABEL_UNDER_NAV');
        if(cueCheck.offscreen)flags.push('TOUCH_LABEL_OUTSIDE_VIEWPORT');
      }
      if (s.target) {
        if (s.overlapPanel > 0) flags.push('TARGET_UNDER_PANEL');
        if (!s.hitInside) flags.push('TARGET_HIT_OUTSIDE:' + s.hitDesc);
        if (!s.targetInViewport) flags.push('TARGET_OUT_OF_VIEWPORT');
        const hasRing = !!s.ring && /solid|dashed|double/.test(s.ring) && !/0px/.test(s.ring);
        const hasOutline = !!s.outline && !/none/.test(s.outline) && !/^0px/.test(s.outline);
        const hasAfter = !!s.afterContent && s.afterContent !== 'none' && s.afterContent !== 'normal' && s.afterContent !== '""';
        const hasCue = s.cues.length > 0;
        const visual = hasRing || hasOutline || hasAfter || hasCue;
        if (!visual) flags.push('NO_VISUAL_CUE');
        for (const c of s.cues) { if (c.overlapPanel > 0) flags.push('CUE_UNDER_PANEL:' + c.id); }
      }
      if (s.modalClose && !s.target && (!s.modalClose.hitOk || s.modalClose.overlapPanel > 0)) flags.push('MODAL_CLOSE_BLOCKED');
      res.steps.push({ label: tag, flags, step: s, cueCheck,extra });
      // Condition de fin
      const isDone = s.trainingStep === mod.done;
      if (isDone) { res.completed = true; break; }
      const kind = s.target ? 'target' : (s.modalClose ? 'close' : 'target');
      const pt = await targetPoint(page, kind);
      if (!pt) { res.blocked.push({ reason: 'NO_ACTION_TARGET', step: s.trainingStep }); break; }
      const before = signature(s);
      let clicked = false, realError = null;
      // Clic souris réel au centre visible
      try {
        if (pt.x >= 0 && pt.y >= 0 && pt.x <= profile.viewport.width && pt.y <= profile.viewport.height) {
          if(profile.opts.hasTouch)await page.touchscreen.tap(pt.x,pt.y);else await page.mouse.click(pt.x,pt.y);
          clicked = true;
        } else realError = 'point hors fenêtre';
      } catch (e) { realError = e.message.slice(0, 120); }
      await page.waitForTimeout(850);
      let after = await inspect(page);
      if (signature(after) === before) {
        // Le clic réel n'a pas progressé : noter le blocage puis poursuivre par clic DOM pour auditer la suite.
        res.blocked.push({ reason: 'REAL_CLICK_NO_PROGRESS', step: s.trainingStep, target: pt.text, flags, realError });
        const okFallback = await page.evaluate((kind) => {
          const visible = (el) => { if (!el) return false; const cs = getComputedStyle(el), r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
          let el = null;
          if (kind === 'close') { const modal = document.getElementById('modal'); el = modal ? [...modal.querySelectorAll('[data-act="close"]')].filter(visible)[0] || null : null; }
          else { for (const s of ['.tech37c-focus', '.tech37c-focus-card', '.tech37-defense-focus-card', '.tech37-fullgame-focus-card', '.tech37-ability-control-focus', '.tech37-technology-focus']) { const q = document.querySelector(s); if (q) { el = q; break; } } }
          if (!el) return false; el.click(); return true;
        }, kind);
        if (!okFallback) { res.blocked.push({ reason: 'NO_FALLBACK_TARGET', step: s.trainingStep }); break; }
        await page.waitForTimeout(650);
        after = await inspect(page);
        if (signature(after) === before) { res.blocked.push({ reason: 'NO_PROGRESS_AFTER_FALLBACK', step: s.trainingStep }); break; }
      }
      // digérer un éventuel 2e temps (ex. fermeture de modale)
      await page.waitForTimeout(100);
    }
    // Vérifier que le bouton Terminer est présent et réellement cliquable en fin de module
    if (res.completed) {
      const fin = await page.evaluate((act) => {
        const b = document.querySelector(`[data-act="${act}"]`); if (!b) return null; const r = b.getBoundingClientRect(); const h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, hitOk: !!(h && (h === b || b.contains(h))), text: b.innerText };
      }, mod.finish);
      res.finish = fin;
      if (!fin || !fin.hitOk) res.blocked.push({ reason: 'FINISH_BUTTON_BLOCKED', detail: fin });
    }
  } catch (e) {
    res.blocked.push({ reason: 'EXCEPTION', message: String(e.message || e).slice(0, 300) });
  }
  await ctx.close();
  return res;
}

(async () => {
  const browser = await firefox.launch({headless:true});
  const all = [];
  for (const profile of PROFILES.filter(x=>!process.env.TUTORIAL_PROFILES||process.env.TUTORIAL_PROFILES.split(',').includes(x.name))) {
    for (const mod of MODULES.filter(x=>!process.env.TUTORIAL_MODULES||process.env.TUTORIAL_MODULES.split(',').includes(x.id))) {
      const r = await runModule(browser, profile, mod);
      all.push(r);fs.writeFileSync(path.join(OUT,'progress.json'),JSON.stringify(all,null,2));
      const flagged = r.steps.flatMap(s => s.flags.map(f => s.label + ':' + f));
      console.log(`${profile.name} ${mod.id}: ${r.completed ? 'OK' : 'INCOMPLET'} steps=${r.steps.length} flags=${flagged.length} blocked=${r.blocked.length}${flagged.length ? ' -> ' + flagged.slice(0, 6).join(', ') : ''}`);
      if (r.blocked.length) console.log('   blocked:', JSON.stringify(r.blocked).slice(0, 400));
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'audit_tutoriels_resultats.json'), JSON.stringify({ date: new Date().toISOString(), base: BASE, modules: MODULES.length, profiles: PROFILES.map(p => p.name), runs: all }, null, 2));
  const incomplete = all.filter(r => !r.completed).length, blocked = all.reduce((n, r) => n + r.blocked.length, 0), flags = all.reduce((n, r) => n + r.steps.reduce((m, s) => m + s.flags.length, 0), 0);
  console.log(`AUDIT TUTORIELS — runs=${all.length} incomplets=${incomplete} blocages=${blocked} alertes=${flags}`);
if(incomplete||blocked||flags||all.some(r=>r.errors.length))process.exitCode=1;
})().catch((e) => { console.error('AUDIT FAIL', e); process.exit(1); });

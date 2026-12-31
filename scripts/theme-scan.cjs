'use strict';
// Browser-side inventory of every rendered element in the active screen.
function scanTheme(includeSolid=false){
 // Active stacking surface: an underlying home modal can remain in DOM below
 // the online overlay. Its palette is not the online board's palette.
 const visibleLayer=e=>!!e&&e.getClientRects().length&&!e.closest('[inert],[hidden],[aria-hidden="true"]')&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden';
 const layers=[...document.querySelectorAll('#modal:not(.hidden),#onlineOverlay:not(.hidden),.qa-catalog-overlay')].filter(visibleLayer);
 layers.sort((a,b)=>(parseInt(getComputedStyle(a).zIndex)||0)-(parseInt(getComputedStyle(b).zIndex)||0));
 const top=layers.at(-1),modal=top?.id==='modal'?[...top.querySelectorAll('.modal')].filter(visibleLayer).at(-1):null;
 const root=modal||top||document.body;
 const activeRoot=top?.id==='onlineOverlay'?'online':top?.matches('.qa-catalog-overlay')?'quality':modal?'modal':'body';
 const visible=e=>{if(!e||!e.getClientRects().length||e.closest('[hidden],[aria-hidden="true"],[inert]'))return false;for(let p=e;p;p=p.parentElement){if(p!==e&&p.matches('details:not([open])')&&!p.querySelector(':scope > summary')?.contains(e))return false;let s=getComputedStyle(p);if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)===0)return false;}return true;};
 const parse=s=>{let m=s.match(/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[, /]+([\d.]+))?\)$/);if(m)return [+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]];m=s.match(/^color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)$/);return m?[255*+m[1],255*+m[2],255*+m[3],m[4]===undefined?1:+m[4]]:null;};
 const over=(f,b)=>{let a=f[3]+b[3]*(1-f[3]);return a?[...f.slice(0,3).map((v,i)=>(v*f[3]+b[i]*b[3]*(1-f[3]))/a),a]:[0,0,0,0];};
 const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
 const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 function bg(e){let c=[0,0,0,0];for(let p=e;p;p=p.parentElement){const s=getComputedStyle(p),b=parse(s.backgroundColor);if(s.backgroundImage!=='none'&&c[3]<.999){
 const g=s.backgroundImage;
 // A single gradient with opaque RGB stops can be sampled at its stops.
 // Do not mark the entire gradient as measured: text may sit between stops.
 const colors=[...g.matchAll(/rgba?\([^)]*\)|color\(srgb [^)]*\)/g)].map(m=>parse(m[0]));
 const simple=/^(?:linear|radial|conic)-gradient\(/.test(g)&&!/\),\s*(?:url|(?:linear|radial|conic)-gradient)\(/.test(g)&&!g.includes('url(')&&colors.length>=2&&colors.every(x=>x&&x[3]>.999);
 return {unknown:'gradient/image',gradientColors:simple?colors.map(x=>over(c,x)):null};
}if(!b)return {unknown:'unparsed color'};c=over(c,b);if(c[3]>.999)return {c};}return {unknown:'transparent canvas'};}
 const key=e=>[e.tagName,e.id||'',typeof e.className==='string'?e.className.trim().split(/\s+/).sort().join('.'):'',e.dataset.act||'',e.dataset.key||'',e.dataset.value||'',e.getAttribute('role')||''].join('|');
 const appearance=e=>{let s=getComputedStyle(e);return [s.color,s.backgroundColor,s.backgroundImage,s.borderTopColor,s.borderRightColor,s.borderBottomColor,s.borderLeftColor,s.outlineColor,s.boxShadow,s.textShadow].join(';');};
 const palette={},surfaces={},bad=[],unknown={},review=[],gradientSamples=[],solidSamples=[];let visibleCount=0,textChecked=0,textExempt=0;
 const els=[root,...root.querySelectorAll('*')];if(modal){const panel=document.querySelector('#tech37-training');if(panel)els.push(panel,...panel.querySelectorAll('*'));}
 for(const e of new Set(els)){if(!visible(e)||['SCRIPT','STYLE','SVG','PATH','IMG','VIDEO','CANVAS'].includes(e.tagName))continue;
  visibleCount++;const k=key(e),a=appearance(e);(palette[k]??=[]).includes(a)||palette[k].push(a); if(e.matches('.home-modal,.secondary-page-modal,.setting-card,.reaction-panel,.card-action-bar,.quicknav,.log,.phase,.builder-toolbar,#tech37-training,#onlineOverlay,.online-panel,.online-lobby-head,#ux1Info,#ux1JournalPanel')){const st=getComputedStyle(e);const v=st.backgroundColor+';'+st.backgroundImage+';'+st.color;(surfaces[k]??=[]).includes(v)||surfaces[k].push(v);} let measuredNativeInfo=false;for(const pseudo of ['::before','::after']){const ps=getComputedStyle(e,pseudo);if(ps.display==='none'||ps.visibility==='hidden'||Number(ps.opacity)===0||ps.content==='none'||ps.content==='normal'||!/\p{L}|\p{N}/u.test(ps.content.replace(/url\(.*\)/g,'')))continue;const pk=k+pseudo;const pv=[ps.color,ps.backgroundColor,ps.backgroundImage,ps.borderTopColor,ps.outlineColor].join(';');(palette[pk]??=[]).includes(pv)||palette[pk].push(pv);const fg=parse(ps.color),pb=parse(ps.backgroundColor),b=pb&&pb[3]>.999&&ps.backgroundImage==='none'?{c:pb}:bg(e);const nativeInfo=e.matches('.hand-slot > button.card-info-control[data-act="inspectlibrary"]')&&pseudo==='::after'&&ps.content.replace(/[\"']/g,'')==='i'&&Number(ps.opacity)===1&&fg&&fg[3]>0&&ps.backgroundImage==='none'&&pb&&(pb[3]===0||pb[3]===1)&&parseFloat(ps.width)>0&&parseFloat(ps.height)>0;
 if(nativeInfo&&b.gradientColors){const ratios=b.gradientColors.map(bgColor=>contrast(over(fg,bgColor),bgColor));gradientSamples.push({key:pk,text:'i',min:+Math.min(...ratios).toFixed(2),max:+Math.max(...ratios).toFixed(2),limit:3,fg:ps.color});measuredNativeInfo=true;continue;}
 if(!fg||!b.c||ps.backgroundImage!=='none'||(pb&&pb[3]!==0&&pb[3]!==1)){unknown['pseudo background']=(unknown['pseudo background']||0)+1;continue;}if(nativeInfo)measuredNativeInfo=true;const ratio=contrast(over(fg,b.c),b.c),min=(e.matches('.card-info-control')&&ps.content.replace(/[\"']/g,'')==='i')||parseFloat(ps.fontSize)>=24||(parseInt(ps.fontWeight)>=700&&parseFloat(ps.fontSize)>=18.667)?3:4.5;textChecked++;if(ratio<min)bad.push({key:pk,text:ps.content,ratio:+ratio.toFixed(2),min});}
  const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim();const text=own||(e.matches('input:not([type=hidden]),textarea,select')?(e.value||e.placeholder||e.selectedOptions?.[0]?.textContent||''):'');
  if(!text||!/\p{L}|\p{N}/u.test(text))continue;
  if(e.closest(':disabled,[aria-disabled="true"]')){textExempt++;continue;}
  const s=getComputedStyle(e),foreground=parse(s.color),background=bg(e);
  // The actual painted i was measured above. The transparent original glyph is only a hitbox label, not a second visible glyph.
  if(measuredNativeInfo&&own==='\u2139'&&foreground&&foreground[3]===0){textExempt++;continue;}
  if(!foreground||!background.c||Number(s.opacity)<.999){
 if(foreground&&background.gradientColors&&Number(s.opacity)>=.999){
  const limit=(parseFloat(s.fontSize)>=24||(parseInt(s.fontWeight)>=700&&parseFloat(s.fontSize)>=18.667))?3:4.5;
  const ratios=background.gradientColors.map(b=>contrast(over(foreground,b),b));
  const minRatio=Math.min(...ratios),maxRatio=Math.max(...ratios);
  gradientSamples.push({key:k,text:text.slice(0,90),min:+minRatio.toFixed(2),max:+maxRatio.toFixed(2),limit,fg:s.color});
 }
 const why=background.unknown||'opacity/color';unknown[why]=(unknown[why]||0)+1; if(review.length<100)review.push({key:k,text:text.slice(0,90),reason:why});continue;}
  const actual=contrast(over(foreground,background.c),background.c),size=parseFloat(s.fontSize),bold=parseInt(s.fontWeight)>=700;const min=(size>=24||(bold&&size>=18.667))?3:4.5;textChecked++;
  if(includeSolid)solidSamples.push({key:k,text:text.slice(0,90),min:+actual.toFixed(2),limit:min,fg:s.color});
  if(actual+0.001<min)bad.push({key:k,text:text.slice(0,90),ratio:+actual.toFixed(2),min,fg:s.color,bg:background.c});
 }
 for(const v of [...Object.values(palette),...Object.values(surfaces)])v.sort();
 const panel=document.querySelector('#tech37-training');
 const tutorial=visible(panel)?{background:getComputedStyle(panel).backgroundColor,luminance:lum(parse(getComputedStyle(panel).backgroundColor)||[255,255,255]),text:getComputedStyle(panel).color,button:[...panel.querySelectorAll('button')].filter(visible).map(b=>({text:b.textContent,color:getComputedStyle(b).color,background:getComputedStyle(b).backgroundColor}))}:null;
 return {activeRoot,effective:document.documentElement.dataset.themeEffective,choice:document.documentElement.dataset.themeChoice,visibleCount,textChecked,textExempt,unknown,review,gradientSamples,solidSamples,bad,palette,surfaces,tutorial,body:appearance(document.body),step:document.body.dataset.trainingStep||null};
}
module.exports={scanTheme};

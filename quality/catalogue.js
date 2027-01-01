(()=>{
'use strict';
  const esc = (v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const statusLabel = s => ({passed:'Réussi',failed:'Échec',skipped:'Ignoré','not-run':'Non exécuté'}[s] || 'Non exécuté');
  const statusClass = s => ({passed:'qa-pass',failed:'qa-fail',skipped:'qa-skip','not-run':'qa-notrun'}[s] || 'qa-notrun');

  const PERMANENT_QA=window.TECHNOLOGIE_PERMANENT_QA;
  if(!PERMANENT_QA||!window.TECHNOLOGIE_TEST_CATALOG)throw Error("Catalogue data unavailable");
  const qaPageSize=40;
  const qaFamilyLabels={web:'Web',smoke:'Smoke',ACTION:'Moteur — Actions',ADVANCED:'Moteur — Avancé',AUDIT:'Moteur — Audit',DIFFERENTIAL:'Moteur — Différentiel',FULL:'Moteur — Parties complètes',HIDDEN:'Moteur — Informations cachées',TACTICAL:'Moteur — Tactique',archive:'Archives complémentaires'};
  const qaNormalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function catalog(){
    const c=window.TECHNOLOGIE_TEST_CATALOG;
    const files=Array.isArray(c.files)?c.files:[];
    const total=files.reduce((n,f)=>n+(Array.isArray(f.tests)?f.tests.length:0),0);
    return {...c, files, total};
  }
  function qaEntries(){
    const old=catalog(),key=(f,t)=>f+'\u0000'+t;
    const oldByKey=new Map(old.files.flatMap(f=>f.tests.map(t=>[key(f.file,t.title),t])));
    const currentByKey=new Map(PERMANENT_QA.rows.map(r=>[key(r.file,r.title),r]));
    const used=new Set(),entries=[];
    const add=r=>{if(used.has(r.id))return;used.add(r.id);const prior=oldByKey.get(key(r.file,r.title));const category=r.suite==='historical'?r.id.split('-')[1]:r.suite;
      entries.push({...r,category,group:r.file,prior,archive:false,search:qaNormalize([r.id,...r.aliases,r.title,r.file,qaFamilyLabels[category],r.adaptation,prior?.objective].join(' '))});};
    // Preserve the familiar group order and the original source excerpts of matching old Web tests.
    for(const f of old.files)for(const t of f.tests){const r=currentByKey.get(key(f.file,t.title));if(r)add(r);}
    for(const r of PERMANENT_QA.rows)add(r);
    for(const f of old.files)for(const t of f.tests){if(currentByKey.has(key(f.file,t.title)))continue;entries.push({id:'',aliases:[],title:t.title,file:f.file,group:f.file,category:'archive',prior:t,archive:true,search:qaNormalize([t.title,f.file,t.objective,'archive'].join(' '))});}
    return entries;
  }
  function qaResult(e){if(e.archive)return statusLabel(e.prior?.status)+' · archive';return e.status==='PASS'?'Réussi · '+PERMANENT_QA.reference:'Non exécuté';}
  function qaAdaptationLabel(e){if(e.suite==='historical')return 'Comparaison du moteur instrumenté avec le modèle VM et l’oracle historique adaptés. Ne constitue pas un test de l’interface ni du stockage réel.';if(e.adaptation?.startsWith('restored:'))return 'Contrôle restauré et adapté au stockage WEB45 et aux parcours réels.';if(e.adaptation?.startsWith('oracle changed:'))return 'Oracle actualisé : migration automatique annulée, ancienne clé préservée, nouvelle partie à 45 cartes.';if(e.adaptation==='retained')return 'Contrôle conservé.';return e.adaptation||'Conservé';}
  function qaRenderEntry(e){
    const reference=e.archive?`Instantané du ${catalog().generatedAt||'non daté'}`:`${PERMANENT_QA.reference} · ${PERMANENT_QA.date} · SHA-256 ${PERMANENT_QA.sha256}`;
    const resultClass=e.archive?statusClass(e.prior?.status):e.status==='PASS'?'qa-pass':'qa-notrun';
    const objective=e.prior?.objective||e.title||'Non documenté';
    const source=e.suite==='historical'?'Sources historiques privées, non incluses dans ce dépôt public. Correspondance disponible dans le registre permanent.':e.prior?.code||'Test public : consulter le fichier correspondant dans le dépôt Git.';
    return `<details class="qa-test" data-qa-id="${esc(e.id)}" data-qa-category="${esc(e.category)}" data-qa-search="${esc(e.search)}">
      <summary><span class="qa-status ${resultClass}">${esc(qaResult(e))}</span><strong>${e.id?`<small class="qa-test-id">${esc(e.id)}</small>`:''}${esc(e.title||'Test sans titre')}</strong></summary>
      <div class="qa-test-body"><dl>
        <dt>Catégorie</dt><dd>${esc(qaFamilyLabels[e.category])}</dd>
        ${e.id?`<dt>Identifiant</dt><dd><code>${esc(e.id)}</code></dd>`:''}
        ${e.aliases.length?`<dt>Aliases historiques</dt><dd>${esc(e.aliases.join(', '))} (même contrôle)</dd>`:''}
        <dt>Fichier</dt><dd><code>${esc(e.file)}</code></dd>
        <dt>Objectif</dt><dd>${esc(objective)}</dd>
        <dt>Dernier résultat</dt><dd>${esc(qaResult(e))}</dd>
        <dt>Preuve datée</dt><dd class="qa-proof">${esc(reference)}</dd>
        ${e.archive?'':`<dt>Adaptation</dt><dd>${esc(qaAdaptationLabel(e))}</dd>`}
      </dl>
      <div class="qa-code-head">${e.prior?.code?'Code source — instantané historique du catalogue':e.suite==='historical'?'Source historique privée':'Source publique'}</div>
      <pre><code>${esc(source)}</code></pre></div></details>`;
  }
  function qaPager(){return `<div class="qa-pager"><button type="button" data-qa-page="-1" aria-label="Page précédente">← Précédent</button><span data-qa-page-info></span><button type="button" data-qa-page="1" aria-label="Page suivante">Suivant →</button></div>`;}
  function renderRecent(){
    const d=window.TECHNOLOGIE_RECENT_QA;
    if(!d||!Array.isArray(d.series))return '';
    return `<details class="qa-recent"><summary><strong>Recettes ciblées et compléments récents</strong><span>${esc(d.reference)} · ${d.series.length} suites</span></summary>
      <p>Résultats datés, hors registre permanent : les 820 identifiants historiques gardent leur propre preuve. Ces groupes ne constituent pas une nouvelle campagne complète.</p>
      ${d.series.map(s=>`<details class="qa-recent-suite"><summary><strong>${esc(s.title)}</strong><span>${s.groups.filter(g=>g.status==='PASS').length}/${s.groups.length} réussis · ${esc(s.date)}</span></summary>
        <p>HTML testé : <code>${esc(s.sha256)}</code></p><p>Preuve : <code>${esc(s.proof)}</code></p>
        <ul>${s.groups.map(g=>`<li><strong class="qa-status qa-pass">Réussi</strong> ${esc(g.label)}</li>`).join('')}</ul></details>`).join('')}
    </details>`;
  }  function render(){
    const c=catalog(),rows=PERMANENT_QA.rows,n=rows.length,aliases=rows.reduce((a,r)=>a+r.aliases.length,0),native=rows.filter(r=>r.suite!=='historical').length,entries=qaEntries(),archives=entries.filter(e=>e.archive).length;
    return `<div class="qa-catalog">
      <div class="qa-summary">
        <div><span>Registre permanent</span><strong>${n+aliases} identifiants · ${n} contrôles distincts</strong></div>
        <div><span>Contrôles du registre</span><strong>${native} Web · ${n-native} moteur instrumenté</strong></div>
        <div><span>Archives complémentaires</span><strong>${archives} tests historiques</strong></div>
        <div><span>Catalogue précédent</span><strong>${c.total} tests · ${c.files.length} fichiers</strong></div>
        <div><span>Dernière preuve du registre</span><strong>${esc(PERMANENT_QA.reference)} · ${esc(PERMANENT_QA.date)}</strong></div>
        <div><span>Politique actuelle de test</span><strong>Firefox uniquement</strong></div>
      </div>
      ${renderRecent()}
      <label class="qa-search">🔎 <input id="qaTestSearch" type="search" aria-label="Rechercher un test" placeholder="Rechercher un identifiant, un fichier, un objectif…" autocomplete="off"></label>
      <label class="qa-filter"><span>Catégorie</span><select id="qaTestCategory"><option value="">Toutes les catégories</option>${Object.entries(qaFamilyLabels).map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></label>
      <div class="qa-note">${n} contrôles distincts du registre et ${archives} archives complémentaires. Les ${aliases} identifiants équivalents sont rattachés à leurs contrôles, sans doublons. Les résultats se rapportent uniquement à la preuve datée indiquée, jamais au candidat courant. Les sources historiques privées ne sont pas incluses. Sans preuve d'exécution : <strong>Non exécuté</strong>.</div>
      <p class="qa-count" id="qaTestCount" aria-live="polite"></p>${qaPager()}<div id="qaTestFiles"></div>${qaPager()}
    </div>`;
  }
  function bindSearch(root){
    const input=root.querySelector('#qaTestSearch'),category=root.querySelector('#qaTestCategory'),files=root.querySelector('#qaTestFiles'),count=root.querySelector('#qaTestCount');if(!input||!category||!files||!count)return;
    const entries=qaEntries();let page=0;
    const update=(openMatches=false)=>{
      const q=qaNormalize(input.value),tokens=q.split(/\s+/).filter(Boolean);const selected=entries.filter(e=>(!category.value||e.category===category.value)&&tokens.every(token=>e.search.includes(token)));
      const pages=Math.max(1,Math.ceil(selected.length/qaPageSize));page=Math.max(0,Math.min(page,pages-1));const offset=page*qaPageSize,slice=selected.slice(offset,offset+qaPageSize);
      const groups=new Map();for(const e of slice){const k=e.category+'\u0000'+e.group;let a=groups.get(k);if(!a){a=[];groups.set(k,a);}a.push(e);}
      files.innerHTML=groups.size?[...groups.values()].map(list=>`<details class="qa-file" ${openMatches||q?'open':''}><summary><strong>${esc(list[0].group)}</strong><span>${list.length} test${list.length>1?'s':''} · ${esc(qaFamilyLabels[list[0].category])}</span></summary><div class="qa-tests">${list.map(qaRenderEntry).join('')}</div></details>`).join(''):'<div class="qa-empty">Aucun test ne correspond à la recherche.</div>';
      count.textContent=selected.length?`Résultats ${offset+1}–${offset+slice.length} sur ${selected.length}`:'0 résultat';root.querySelectorAll('[data-qa-page-info]').forEach(x=>x.textContent=`Page ${page+1} / ${pages}`);
      root.querySelectorAll('[data-qa-page]').forEach(b=>b.disabled=Number(b.dataset.qaPage)<0?page===0:page>=pages-1);
    };
    input.addEventListener('input',()=>{page=0;update(true);});category.addEventListener('change',()=>{page=0;update(true);});
    root.querySelectorAll('[data-qa-page]').forEach(b=>b.addEventListener('click',()=>{page+=Number(b.dataset.qaPage);update(true);count.scrollIntoView({block:'nearest'});}));update();
  }

  function openCatalog(options={}){
    const existing=document.querySelector(".qa-catalog-overlay");if(existing){existing.querySelector(".modal-close-x")?.focus();return existing;}
    const previous=document.activeElement;
    const modal=document.createElement('div');
    modal.className='qa-catalog-overlay';
    modal.innerHTML=`<section class="qa-catalog-modal" role="dialog" aria-modal="true" aria-labelledby="qaCatalogTitle">
      <header><div><h2 id="qaCatalogTitle">🧪 Qualité & développement — Tests automatiques</h2>
      <p>Catalogue technique synchronisé depuis les suites automatiques.</p></div>
      ${typeof window.modalCloseButtonHTML==='function'?window.modalCloseButtonHTML('Fermer'):'<button type="button" class="modal-close-x" aria-label="Retour au jeu" title="Retour au jeu"><span aria-hidden="true">×</span></button>'}</header>
      <div class="qa-catalog-scroll">${render()}</div>
    </section>`;
    document.body.appendChild(modal);
    const close=()=>{modal.remove();document.removeEventListener("keydown",escClose);if(options.onClose)options.onClose();else if(previous?.isConnected)previous.focus();};
    modal.querySelector('.modal-close-x').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();close();});
    modal.addEventListener('click',e=>{if(e.target===modal)close()});
    const escClose=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
    document.addEventListener('keydown',escClose);
    bindSearch(modal);
    modal.querySelector('.modal-close-x').focus();return modal;
  }

  window.openTechnologieTestCatalog=openCatalog;
})();

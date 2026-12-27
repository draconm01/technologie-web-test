// FICHIER GÉNÉRÉ par build-engine.cjs — ne pas modifier à la main.
// Source des règles : ../index.html (script principal), exécuté sans DOM.
export async function createServerEngine() {
  const noop = () => {};
  const memory = new Map();
  const stateKey = 'technologie_web45_state_v1';
  memory.set(stateKey, JSON.stringify({ decks: {}, stats: { win: 0, loss: 0 } }));
  const localStorageStub = {
    getItem(k) { return memory.has(k) ? memory.get(k) : null; },
    setItem(k, v) { memory.set(k, String(v)); },
    removeItem(k) { memory.delete(k); },
    clear() { memory.clear(); }
  };
  const adapter = {
    getItem: (k) => localStorageStub.getItem(k),
    setItem: (k, v) => localStorageStub.setItem(k, v),
    removeItem: (k) => localStorageStub.removeItem(k)
  };
  const WEB45 = {
    STATE: stateKey,
    adapter,
    setTimeout: () => 0,
    raf: () => 0,
    enter: async () => true,
    reveal: noop,
    complete: noop,
    bootReceipt: () => null,
    halt: (msg) => { throw new Error(String(msg)); },
    active: () => true,
    importGate: {}
  };
  const elementStub = new Proxy({}, {
    get(_t, p) {
      if (p === 'addEventListener' || p === 'removeEventListener') return noop;
      if (p === 'classList') return { add: noop, remove: noop, toggle: noop, contains: () => true };
      if (p === 'style' || p === 'dataset') return {};
      if (p === 'children') return [];
      if (p === 'querySelectorAll') return () => [];
      if (p === 'querySelector') return () => null;
      if (p === 'getBoundingClientRect') return () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 1, height: 1 });
      if (p === 'replaceChildren' || p === 'appendChild' || p === 'append' || p === 'prepend' || p === 'remove' || p === 'setAttribute' || p === 'removeAttribute') return noop;
      return undefined;
    }
  });
  const document = new Proxy({}, {
    get(_t, p) {
      if (p === 'addEventListener' || p === 'removeEventListener') return noop;
      if (p === 'getElementById') return () => elementStub;
      if (p === 'querySelector') return () => elementStub;
      if (p === 'querySelectorAll') return () => [];
      if (p === 'createElement') return () => elementStub;
      if (p === 'documentElement') return { style: {}, dataset: {} };
      if (p === 'body') return { classList: { add: noop, remove: noop, toggle: noop }, dataset: {}, appendChild: noop, addEventListener: noop };
      return undefined;
    }
  });
  const window = {
    addEventListener: noop, removeEventListener: noop,
    matchMedia: () => ({ matches: false, addEventListener: noop }),
    location: { href: 'http://localhost/', hostname: 'localhost' },
    history: { pushState: noop, state: null },
    localStorage: localStorageStub
  };
  const navigator = { userAgent: 'server', maxTouchPoints: 0, onLine: true, vibrate: noop };
  const location = { href: 'http://localhost/', hostname: 'localhost' };
  const history = { pushState: noop, state: null };
  const performance = { now: () => Date.now() };
  const observers = { observe: noop, disconnect: noop, unobserve: noop };
  const MutationObserver = class { constructor() { return observers; } };
  const ResizeObserver = class { constructor() { return observers; } };
  const IntersectionObserver = class { constructor() { return observers; } };
  const Audio = class { constructor() { return {}; } };
  const Image = class { constructor() { return {}; } };
  const requestAnimationFrame = () => 0;
  const setTimeout = () => 0;
  const localStorage = localStorageStub;
  let __serverRng = Math.random;

  const api = await (async () => {
'use strict';
const localStorage=WEB45.adapter,setTimeout=WEB45.setTimeout,requestAnimationFrame=WEB45.raf;
const $=id=>document.getElementById(id),r=x=>Math.floor(__serverRng()*x),rnd=a=>a[r(a.length)],shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=r(i+1);[b[i],b[j]]=[b[j],b[i]]}return b},escape=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[k]));
const FA={helios:{name:'EMPIRE HÉLIOS',short:'HÉLIOS',tag:'⬡',color:'#70defb',dark:'#14364f',desc:'Armée humaine interarmes: infanterie, chars, aviation, marine et flotte spatiale.'},nyx:{name:'FAUNE FERRIQUE',short:'FERRIQUE',tag:'✺',color:'#d4a1ff',dark:'#3a214b',desc:'Dragons métalliques, essaims robotiques et léviathans d’acier.'},synode:{name:'SYNODE ASTRA',short:'ASTRA',tag:'◇',color:'#edd48b',dark:'#453c27',desc:'Pilotes, drones, automates et commandement quantique.'},spectre:{name:'RÉSEAU SPECTRE',short:'SPECTRE',tag:'⟡',color:'#ff8b9c',dark:'#49212e',desc:'Commandos humains, sous-marins furtifs et guerre électronique.'},biosyn:{name:'COLLECTIF BIOSYN',short:'BIOSYN',tag:'✧',color:'#77e7b4',dark:'#17463b',desc:'Guerriers animaux humanoïdes, armures blanches et machines militaires pilotées.'},nexus:{name:'NEXUS LA CONSCIENCE MÉCANIQUE',short:'NEXUS',tag:'⬡',color:'#76e7fd',dark:'#133b50',desc:'Robots, cyborgs, drones, machines autonomes et stratégie de Synchronisation.'}};
const C={};const add=(id,f,name,cost,atk,hp,shape,ability='',text='')=>C[id]={id,f,name,cost,atk,hp,shape,ability,text,kind:'unit'};
// Les noms et les illustrations de toutes les cartes sont originaux.
add('h1','helios','Fantassin orbital',1,2,2,'soldier','','Infanterie de sécurité impériale.');add('h2','helios','Drone Sentinelle',2,2,2,'drone','flying','Vol: seuls les appareils volants et les anti-aériens peuvent le bloquer.');add('h3','helios','Char Béhémoth',3,3,4,'tank','armor','Blindage: dégâts reçus réduits de 1.');add('h4','helios','Escadron Comète',3,3,2,'jet','flying,haste','Vol et déploiement rapide: attaque dès son arrivée.');add('h5','helios','Cuirassé de Fer',4,4,4,'ship','flying','Vaisseau de ligne impérial.');add('h6','helios','Artillerie Titan',4,4,5,'titan','reach','Anti-aérien: peut bloquer les unités volantes.');add('h7','helios','Destroyer Polaris',5,5,4,'ship','flying','Navire de guerre spatial.');add('h8','helios','Blindé Mammouth',5,5,6,'tank','armor','Blindage lourd.');add('h9','helios','Dreadnought Impérial',7,7,7,'ship','flying,armor','Vaisseau de guerre capital, volant et blindé.');add('h10','helios','Porte-cuirassés Oméga',8,8,9,'ship','flying,trample','Percée: les dégâts excédentaires passent aux points de vie adverses.');
add('n1','nyx','Louveteau Chromé',1,2,1,'beast','haste','Rapidité: attaque le tour de son arrivée.');add('n2','nyx','Panthère d’Acier',2,3,3,'beast','','Prédateur artificiel.');add('n3','nyx','Scarabée Blindé',2,1,4,'beast','armor','Blindage composite.');add('n4','nyx','Gargouille de Chrome',3,2,4,'dragon','flying','Vol: unité aérienne.');add('n5','nyx','Hydre Mécanique',4,5,4,'dragon','trample','Percée: excédent vers la base ennemie.');add('n6','nyx','Griffon de Titane',4,4,3,'dragon','flying,haste','Vol et déploiement rapide.');add('n7','nyx','Chimère de Tungstène',5,5,5,'beast','armor','Créature métallique renforcée.');add('n8','nyx','Wyverne Ferroviaire',5,5,4,'dragon','flying','Prédateur aérien motorisé.');add('n9','nyx','Dragon d’Acier Noir',7,7,6,'dragon','flying,trample','Vol et percée.');add('n10','nyx','Archidragon d’Iridium',8,9,8,'dragon','flying,armor','Dragon mécanique colossal.');
// CANDIDATE ÉQUILIBRAGE COMPLEXITÉ — rééquilibrage ASTRA : Sonde d’Observation 1/2 → 2/2, coût et Vol inchangés.
add('s1','synode','Sonde d’Observation',1,2,2,'drone','flying','Drone d’observation volant.');add('s2','synode','Garde Photonique',2,2,3,'robot','armor','Champ d’absorption: réduit de 1 les dégâts subis.');add('s3','synode','Chasseur Ionique',2,2,2,'jet','flying,haste','Vol et déploiement rapide.');add('s4','synode','Automate Sigma',3,3,3,'robot','','Infanterie robotique.');add('s5','synode','Réseau Antiaérien',3,2,5,'turret','reach','Anti-aérien.');add('s6','synode','Spectre Quantique',4,4,3,'drone','flying','Unité de reconnaissance aérienne.');add('s7','synode','Colosse Photon',5,5,5,'titan','armor','Blindage énergétique.');add('s8','synode','Plateforme Aegis',5,4,6,'turret','reach,armor','Anti-aérien et blindage.');add('s9','synode','Arche Quantique',7,7,7,'ship','flying,haste','Vaisseau quantique à arrivée rapide.');add('s10','synode','Titan Transcendant',8,8,9,'titan','armor,trample','Titan blindé à percée.');

// — nouvelles branches militaires (cartes d'origine préservées).
C['h1'].branch='Infanterie';C['h2'].branch='Air';C['h3'].branch='Terre';C['h4'].branch='Air';C['h5'].branch='Espace';C['h6'].branch='Terre';C['h7'].branch='Espace';C['h8'].branch='Terre';C['h9'].branch='Espace';C['h10'].branch='Espace';C['n1'].branch='Terre';C['n2'].branch='Terre';C['n3'].branch='Terre';C['n4'].branch='Air';C['n5'].branch='Terre';C['n6'].branch='Air';C['n7'].branch='Terre';C['n8'].branch='Air';C['n9'].branch='Air';C['n10'].branch='Air';C['s1'].branch='Air';C['s2'].branch='Terre';C['s3'].branch='Air';C['s4'].branch='Infanterie';C['s5'].branch='Terre';C['s6'].branch='Air';C['s7'].branch='Terre';C['s8'].branch='Terre';C['s9'].branch='Espace';C['s10'].branch='Terre';
add("h11","helios","Commando terrestre",2,2,2,"soldier","haste","Rapidité: unité humaine d’assaut, peut attaquer dès son déploiement.");C["h11"].branch="Infanterie";
add("h12","helios","Médecin de campagne",2,1,3,"soldier","medic","Soutien médical: restaure 2 PV à votre base lorsqu’il arrive sur le terrain.");C["h12"].branch="Infanterie";
add("h13","helios","Chasseur Aéronaval",3,3,3,"jet","flying","Avion de chasse humain: Vol.");C["h13"].branch="Air";
add("h14","helios","Sous-marin Triton",4,3,5,"submarine","stealth","Furtivité: blocable uniquement par ATQ 3+, Détection ou Furtivité.");C["h14"].branch="Mer";
add("h15","helios","Destroyer Atlantide",5,5,5,"naval","reach","Navire de surface: Anti-aérien, protège les forces alliées.");C["h15"].branch="Mer";
add("h16","helios","Amiral de flotte Varen",6,4,6,"commander","command","Commandement: vos autres unités de coût 3 ⚡ ou moins gagnent +1 ATQ.");C["h16"].branch="Commandement";
add("n11","nyx","Dresseur des Chimères",2,3,2,"soldier","haste","Éclaireur humain des forges ferriques: Rapidité.");C["n11"].branch="Infanterie";
add("n12","nyx","Taureau Hydrauliqué",3,3,4,"beast","armor","Prédateur d’assaut terrestre: Blindage.");C["n12"].branch="Terre";
add("n13","nyx","Raie des Abysses",3,3,3,"submarine","stealth","Créature marine mécanisée: Furtivité.");C["n13"].branch="Mer";
add("n14","nyx","Faucon au Radar",3,3,2,"jet","flying,detect","Détection et Vol: intercepte les unités furtives et aériennes.");C["n14"].branch="Air";
add("n15","nyx","Léviathan de Tungstène",6,6,7,"naval","reach,armor","Monstre marin cybernétique: Blindage et Anti-aérien.");C["n15"].branch="Mer";
add("n16","nyx","Matriarche d’Iridium",7,6,8,"dragon","command","Commandement mécanique: +1 ATQ à vos autres petites unités.");C["n16"].branch="Commandement";
add("s11","synode","Technicien quantique",1,1,2,"soldier","detect","Soldat humain équipé de capteurs de Détection.");C["s11"].branch="Infanterie";
add("s12","synode","Pilote neuronal",2,2,2,"soldier","haste","Pilote humain de combat: Rapidité.");C["s12"].branch="Infanterie";
add("s13","synode","Corvette Lumière",3,3,2,"ship","flying","Vaisseau spatial de reconnaissance: Vol.");C["s13"].branch="Espace";
add("s14","synode","Vigie des Profondeurs",4,3,5,"submarine","reach,detect","Sous-marin de surveillance: Anti-aérien et Détection.");C["s14"].branch="Mer";
add("s15","synode","Porte-Drones Aegis",5,4,6,"naval","replicate","Déploiement : crée gratuitement un drone 1/1 de soutien.");C["s15"].branch="Mer";
add("s16","synode","Archonte de Calcul",6,4,6,"commander","command","Commandement: vos autres petites unités gagnent +1 ATQ.");C["s16"].branch="Commandement";
// — compensation de complexité SPECTRE :
// Agent Fantôme 2/2 → 2/3 ; Opérateur brouilleur 1/2 → 2/2 ; 2 copies de l’Opérateur dans le deck par défaut.
// Objectif : relever le plafond tactique de la faction experte sans modifier ses règles.
add("sp1","spectre","Agent Fantôme",1,2,2,"soldier","stealth","Soldat humain furtif: blocable par ATQ 3+, Détection ou Furtivité.");C["sp1"].branch="Infanterie";
add("sp2","spectre","Éclaireur Spectral",1,2,1,"soldier","haste","Infanterie d’assaut rapide.");C["sp2"].branch="Infanterie";
add("sp3","spectre","Tireur Nocturne",2,2,2,"soldier","reach,detect","Tireur humain avec viseur de Détection et arme anti-aérienne.");C["sp3"].branch="Infanterie";
add("sp4","spectre","Drone Brouilleur",2,2,2,"drone","flying","Drone d’observation furtive: Vol.");C["sp4"].branch="Air";
add("sp5","spectre","Commando Oméga",3,3,2,"soldier","haste","Unité humaine des opérations spéciales: Rapidité.");C["sp5"].branch="Infanterie";
add("sp6","spectre","Exosquelette Fantôme",3,3,3,"robot","armor","Combattant en armure motorisée: Blindage.");C["sp6"].branch="Terre";
add("sp7","spectre","Pirate de Combat",3,2,4,"soldier","jammer","Sabotage: engage l’unité ennemie prête à plus forte ATQ en arrivant.");C["sp7"].branch="Infanterie";
add("sp8","spectre","Chasseur Ombre",3,3,2,"jet","flying,haste","Intercepteur furtif: Vol et Rapidité.");C["sp8"].branch="Air";
add("sp9","spectre","Sous-marin Mirage",4,4,4,"submarine","stealth","Sous-marin de frappe: Furtivité.");C["sp9"].branch="Mer";
add("sp10","spectre","Canon Silencieux",4,4,3,"tank","reach","Artillerie dissimulée avec missiles anti-aériens.");C["sp10"].branch="Terre";
add("sp11","spectre","Frégate Fantôme",5,5,4,"ship","flying","Vaisseau d’infiltration orbital: Vol.");C["sp11"].branch="Espace";
add("sp12","spectre","Croiseur Brouilleur",5,4,6,"naval","armor","Vaisseau de commandement maritime blindé.");C["sp12"].branch="Mer";
add("sp13","spectre","Corvette Invisible",6,6,5,"ship","flying,stealth","Croiseur furtif: Vol et Furtivité.");C["sp13"].branch="Espace";
add("sp14","spectre","Stratège Masqué",6,4,5,"commander","command","Commandement: les autres unités à 3 ⚡ ou moins gagnent +1 ATQ.");C["sp14"].branch="Commandement";
add("sp15","spectre","Destroyer Sépia",7,7,6,"naval","reach,armor","Destroyer naval lourd: Anti-aérien et Blindage.");C["sp15"].branch="Mer";
add("sp16","spectre","Léviathan Invisible",8,8,8,"ship","stealth,armor","Vaisseau amiral furtif: Furtivité et Blindage.");C["sp16"].branch="Espace";
add("b1","biosyn","Cellule Bioactive",1,1,2,"beast","regen","Régénération: contribue à soigner votre base en début de tour.");C["b1"].branch="Terre";
add("b2","biosyn","Fantassin Augmenté",1,2,1,"soldier","haste","Soldat humain augmenté: Rapidité.");C["b2"].branch="Infanterie";
add("b3","biosyn","Médecin Cyborg",2,1,3,"soldier","medic","Soin d’arrivée: restaure 2 PV à votre base.");C["b3"].branch="Infanterie";
// — légère réduction de robustesse BIOSYN pour maintenir les factions faciles sous les factions expertes.
add("b4","biosyn","Scarabée Émeraude",2,2,2,"beast","armor","Insecte biomécanique: Blindage.");C["b4"].branch="Terre";
add("b5","biosyn","Drone Mycélien",2,2,2,"drone","flying,detect","Vol et Détection: drone des laboratoires vivants.");C["b5"].branch="Air";
add("b6","biosyn","Symbiote de Guerre",3,3,3,"soldier","regen","Soldat symbiotique: Régénération.");C["b6"].branch="Infanterie";
add("b7","biosyn","Char Racinaire",3,3,4,"tank","armor","Char semi-vivant: Blindage.");C["b7"].branch="Terre";
add("b8","biosyn","Chasseur Biotique",3,3,2,"jet","flying,haste","Avion organomécanique: Vol et Rapidité.");C["b8"].branch="Air";
add("b9","biosyn","Réplicateur Organique",4,3,4,"robot","replicate","Crée gratuitement un drone symbiote 1/1 en arrivant.");C["b9"].branch="Terre";
add("b10","biosyn","Serpent Abyssal",4,4,4,"submarine","stealth","Créature marine d’infiltration: Furtivité.");C["b10"].branch="Mer";
add("b11","biosyn","Frégate Vivante",5,4,6,"ship","flying","Bio-vaisseau spatial: Vol.");C["b11"].branch="Espace";
add("b12","biosyn","Titan Mycélien",5,5,6,"titan","regen","Titan bio-ingénierie: Régénération.");C["b12"].branch="Terre";
add("b13","biosyn","Matriarche des Cellules",6,4,7,"commander","command","Commandement: petites unités alliées gagnent +1 ATQ.");C["b13"].branch="Commandement";
add("b14","biosyn","Bombardier Symbiote",6,6,5,"jet","flying","Bombardier organique lourd: Vol.");C["b14"].branch="Air";
add("b15","biosyn","Léviathan Biomécanique",7,7,7,"naval","regen,trample","Monstre de haute mer: Régénération et Percée.");C["b15"].branch="Mer";
add("b16","biosyn","Monde-Corail",8,8,9,"titan","armor,trample","Colosse biomécanique: Blindage et Percée.");C["b16"].branch="Terre";
// Jetons gratuits créés sur le terrain ; jamais ajoutés au deck ou en main.
C['tk_astra']={id:'tk_astra',f:'synode',name:'Drone Aegis',cost:0,atk:1,hp:1,shape:'drone',ability:'',branch:'Air',text:'Drone 1/1 créé par le Porte-Drones Aegis.',kind:'token'};
C['tk_bio']={id:'tk_bio',f:'biosyn',name:'Symbiote Miniature',cost:0,atk:1,hp:1,shape:'beast',ability:'',branch:'Terre',text:'Symbiote 1/1 créé par Réplicateur Organique.',kind:'token'};
C['tk_nyx']={id:'tk_nyx',f:'nyx',name:'Scarabée auxiliaire',cost:0,atk:1,hp:1,shape:'beast',ability:'',branch:'Terre',text:'Scarabée ferrique 1/1 créé par la Reine Scarabée.',kind:'token'};

// — Identité BIOSYN : données visuelles uniquement, aucun changement de mécanique.
Object.assign(C["b1"],{"name":"Lynx vigie","branch":"Infanterie","text":"Éclaireur félin · Régénération: restaure votre base en début de tour.","species":"Lynx humanoïde","role":"Éclaireur et soutien technique","weapon":"Carabine laser compacte et balise de réparation"});
Object.assign(C["b2"],{"name":"Commando Loup Blanc","branch":"Infanterie","text":"Commando canin · Rapidité: peut attaquer dès son déploiement.","species":"Loup humanoïde","role":"Assaut rapproché","weapon":"Fusil à impulsions et lame photonique"});
Object.assign(C["b3"],{"name":"Ours secouriste Polaris","branch":"Infanterie","text":"Médecin polaire · À son arrivée, restaure 2 PV à votre base.","species":"Ours polaire humanoïde","role":"Médecin de campagne","weapon":"Injecteur médical sans implant et pistolet ionique"});
Object.assign(C["b4"],{"name":"Rhinocéros Bastion","branch":"Terre","text":"Défenseur lourd · Blindage: réduit de 1 les dégâts reçus.","species":"Rhinocéros humanoïde","role":"Fantassin antichar lourd","weapon":"Canon à plasma portable et bouclier frontal"});
Object.assign(C["b5"],{"name":"Faucon vigie aérienne","branch":"Air","text":"Vigie aérienne · Vol et Détection des unités furtives.","species":"Faucon humanoïde","role":"Reconnaissance et interception","weapon":"Fusil électromagnétique et radar portatif"});
Object.assign(C["b6"],{"name":"Tigre gardien émeraude","branch":"Infanterie","text":"Infanterie d’élite · Régénération de la base en début de tour.","species":"Tigre humanoïde","role":"Infanterie d’élite de soutien","weapon":"Carabine à énergie et projecteur de réparation de base"});
Object.assign(C["b7"],{"name":"Bison cuirassier","branch":"Terre","text":"Pilote de char d’assaut · Blindage: réduit les dégâts subis de 1.","species":"Bison humanoïde","role":"Pilote de char d’assaut","weapon":"Canon lourd monté sur char et fusil laser"});
Object.assign(C["b8"],{"name":"Aigle intercepteur","branch":"Air","text":"Intercepteur · Vol et Rapidité: peut attaquer dès son déploiement.","species":"Aigle humanoïde","role":"Pilote de chasseur supersonique","weapon":"Missiles à énergie d’un chasseur blanc et arme de poing plasma"});
Object.assign(C["b9"],{"name":"Gorille chef de déploiement","branch":"Terre","text":"Officier des renforts · Réplication : crée un auxiliaire BIOSYN 1/1.","species":"Gorille humanoïde","role":"Officier de renforts terrestres","weapon":"Canon à impulsions et émetteur tactique de déploiement"});
Object.assign(C["b10"],{"name":"Crocodile des abysses","branch":"Mer","text":"Commandant sous-marin · Furtivité: difficile à bloquer.","species":"Crocodile humanoïde","role":"Commandant d’un sous-marin furtif","weapon":"Torpilles à impulsions et lance-plasma de bord"});
Object.assign(C["b11"],{"name":"Panthère capitaine d’orbite","branch":"Espace","text":"Capitaine d’une frégate stellaire · Vol.","species":"Panthère des neiges humanoïde","role":"Capitaine d’une frégate stellaire","weapon":"Batteries laser de frégate et sabre énergétique"});
Object.assign(C["b12"],{"name":"Grizzli gardien Atlas","branch":"Terre","text":"Champion de défense lourde · Régénération de votre base.","species":"Grizzli humanoïde","role":"Champion de défense lourde","weapon":"Marteau ionique colossal et bouclier énergétique"});
Object.assign(C["b13"],{"name":"Général Léonidas","branch":"Commandement","text":"Commandant suprême · Vos autres unités de coût 3 ⚡ ou moins gagnent +1 ATQ.","species":"Lion humanoïde","role":"Commandant suprême des légions","weapon":"Lance à énergie et pistolet d’officier"});
Object.assign(C["b14"],{"name":"Condor bombardier stellaire","branch":"Espace","text":"Pilote d’un bombardier spatial · Vol.","species":"Condor humanoïde","role":"Pilote d’assaut spatial","weapon":"Canons orbitaux d’un bombardier blanc"});
Object.assign(C["b15"],{"name":"Requin amiral des profondeurs","branch":"Mer","text":"Amiral de guerre navale · Régénération et Percée.","species":"Requin humanoïde","role":"Amiral d’un croiseur marin","weapon":"Artillerie navale à plasma et canon dorsal de commandement"});
Object.assign(C["b16"],{"name":"Éléphant Titan d’ivoire","branch":"Terre","text":"Colosse de fin de partie · Blindage et Percée.","species":"Éléphant humanoïde","role":"Unité colossale de fin de partie","weapon":"Canon quantique massif, poings à champ de force"});
Object.assign(C['tk_bio'],{name:'Auxiliaire BIOSYN',branch:'Infanterie',text:'Renfort animal 1/1 créé par le Gorille chef de déploiement.'});
// NEXUS — sixième faction indépendante (16 unités, coûts et capacités de la conception).
add("nx1","nexus","Éclaireur neuronal",1,1,2,"soldier","detect","Reconnaissance: Détection des unités furtives.");C["nx1"].branch="Infanterie";
add("nx2","nexus","Fantassin synthétique",1,2,1,"soldier","haste","Rapidité: peut attaquer le tour de son déploiement.");C["nx2"].branch="Infanterie";
add("nx3","nexus","Drone réparateur",2,1,3,"drone","medic","Soins de campagne: restaure 2 PV à votre base à son arrivée.");C["nx3"].branch="Air";
add("nx4","nexus","Centurion d’acier",2,2,3,"robot","armor","Blindage: réduit de 1 les dégâts reçus.");C["nx4"].branch="Terre";
add("nx5","nexus","Assassin cybernétique",3,2,3,"soldier","stealth,jammer","Furtivité et Sabotage: engage l’unité ennemie prête à plus forte ATQ à son arrivée.");C["nx5"].branch="Infanterie";
add("nx6","nexus","Marcheur quadrupède",3,3,4,"tank","reach","Anti-aérien: peut bloquer les unités avec Vol.");C["nx6"].branch="Terre";
add("nx7","nexus","Char algorithmique",3,3,4,"tank","sync","Synchronisation: gagne +1 ATQ avec au moins deux autres unités NEXUS alliées sur le terrain.");C["nx7"].branch="Terre";
add("nx8","nexus","Exécuteur mécanique",4,4,5,"robot","armor","Blindage: robot d’assaut lourd.");C["nx8"].branch="Terre";
add("nx9","nexus","Chasseur sans pilote",4,4,3,"jet","flying,detect","Vol et Détection: intercepteur sans pilote.");C["nx9"].branch="Air";
add("nx10","nexus","Colosse assembleur",4,3,6,"titan","sync","Synchronisation: +1 ATQ avec au moins deux autres unités NEXUS alliées.");C["nx10"].branch="Terre";
add("nx11","nexus","Porte-drones Ruche",5,4,6,"ship","replicate","Réplication : crée un microdrone NEXUS 1/1 à son arrivée.");C["nx11"].branch="Air";
add("nx12","nexus","Prétorien de titane",5,5,5,"robot","armor","Blindage: garde d’élite.");C["nx12"].branch="Terre";
add("nx13","nexus","Bombardier quantique",6,6,5,"jet","flying","Vol: bombardier de frappe lourde.");C["nx13"].branch="Air";
add("nx14","nexus","Commandant suprême androïde",6,4,6,"commander","command","Commandement: vos autres unités NEXUS gagnent +1 ATQ.");C["nx14"].branch="Commandement";
add("nx15","nexus","Forteresse mobile",7,6,8,"tank","reach,armor","Anti-aérien et Blindage: forteresse mobile autonome.");C["nx15"].branch="Terre";
add("nx16","nexus","Titan du Noyau",8,8,8,"titan","armor,trample","Blindage et Percée: unité suprême NEXUS.");C["nx16"].branch="Terre";
// CANDIDATE ÉQUILIBRAGE COMPLEXITÉ — cinq cartes expérimentales issues de l’audit .
// Elles sont disponibles dans le constructeur et l’encyclopédie, mais exclues des decks de départ.
add("nx17","nexus","Relais de cohérence",2,1,3,"robot","sync","Synchronisation: gagne +1 ATQ avec au moins deux autres unités NEXUS alliées sur le terrain.");C["nx17"].branch="Soutien";C["nx17"].experimental=true;C["nx17"].expansion="audit_v1";
add("nx18","nexus","Aéronef de convergence",5,4,5,"jet","flying,sync","Vol et Synchronisation: gagne +1 ATQ avec au moins deux autres unités NEXUS alliées sur le terrain.");C["nx18"].branch="Air";C["nx18"].experimental=true;C["nx18"].expansion="audit_v1";
add("sp17","spectre","Opérateur brouilleur",2,2,2,"soldier","jammer","Sabotage: engage l’unité ennemie prête à plus forte ATQ à son arrivée.");C["sp17"].branch="Infanterie";C["sp17"].experimental=true;C["sp17"].expansion="audit_v1";
add("s17","synode","Contrôleur quantique",4,3,4,"soldier","jammer","Sabotage: engage l’unité ennemie prête à plus forte ATQ à son arrivée.");C["s17"].branch="Infanterie";C["s17"].experimental=true;C["s17"].expansion="audit_v1";
add("n17","nyx","Reine Scarabée",4,3,4,"beast","replicate","Réplication : crée gratuitement un auxiliaire ferrique 1/1 à son arrivée.");C["n17"].branch="Terre";C["n17"].experimental=true;C["n17"].expansion="audit_v1";

C['tk_nexus']={id:'tk_nexus',f:'nexus',name:'Microdrone NEXUS',cost:0,atk:1,hp:1,shape:'drone',ability:'',branch:'Air',text:'Microdrone 1/1 créé par le Porte-drones Ruche.',kind:'token'};
const addTech=(id,name,cost,effect,text,shape='gear',kind='tech')=>C[id]={id,f:'neutral',name,cost,effect,text,shape,kind};
addTech('t1','Frappe orbitale',3,'strike','Inflige 4 dégâts à une unité adverse.','blast');addTech('t2','Nano-réparation',2,'heal','Restaure 4 PV à votre base ou 4 points de résistance à une unité.','gear');addTech('t3','Fabrication accélérée',3,'draw','Pioche 2 cartes.','grid');addTech('t4','Surcadence balistique',2,'boost','Une unité alliée gagne +3 ATQ jusqu’à la fin du tour.','bolt');addTech('t5','Purge électromagnétique',4,'jam','Engage toutes les unités adverses.','blast');addTech('t6','Tir perforant',2,'ping','Inflige 2 dégâts à une unité adverse.','bolt');
addTech('t7','Contre-impulsion',2,'counter','TECHNOLOGIE INSTANTANÉE : neutralise une technologie adverse en attente dans la pile.','bolt');addTech('t8','Bouclier de phase',1,'shield','TECHNOLOGIE INSTANTANÉE DE DÉFENSE : prévient jusqu’à 3 dégâts directs à votre base pendant cet assaut.','gear');
for(const id of ['t2','t4','t6','t7','t8'])C[id].instant=true;
addTech('m1','Centre de commandement',3,'command','Installation: vos unités gagnent +1 ATQ.','grid','module');addTech('m2','Station nanomédicale',3,'medic','Installation: restaure 1 PV à votre base au début de votre tour.','gear','module');addTech('m3','Bunker orbital',3,'bunker','Installation: réduit de 1 les dégâts directs subis par votre base à chaque assaut.','grid','module');
// L’énergie électrique forme une réserve automatique, pas des cartes.
const deckCardAllowed=(id,f)=>Object.hasOwn(C,id)&&['unit','tech','module'].includes(C[id].kind)&&(C[id].f==='neutral'||C[id].f===f);
const DECK_SIZE=45, LEGACY_DECK_LIMIT=60, STARTER_UNIT_COUNT=24;
const deckCardsValid=(d,f)=>Array.isArray(d)&&d.every(id=>deckCardAllowed(id,f)&&d.filter(v=>v===id).length<=4);
const deckValid=(d,f)=>Array.isArray(d)&&d.length===DECK_SIZE&&deckCardsValid(d,f);
const storedDeckValid=(d,f)=>Array.isArray(d)&&d.length<=LEGACY_DECK_LIMIT&&deckCardsValid(d,f);
const allDeckCards=f=>Object.values(C).filter(c=>deckCardAllowed(c.id,f));
const TACTICS=['t1','t2','t3','t4','t5','t6','t7','t8'];
// Équilibrage des seuls decks de départ (45 cartes) : un exemplaire à coût égal.
const STARTER_BALANCE={
 helios:[['h4','h13'],['h5','h6'],['h2','h12'],['h13','h3']],
 biosyn:[['b4','b5'],['b7','b8'],['b3','b5'],['b10','b9']],
 spectre:[['sp6','sp8'],['sp17','sp4'],['sp7','sp8'],['sp2','sp1']],
 nexus:[['nx8','nx10']],
 nyx:[['n4','n14']]
};
function defaultDeck(f){
 // Partir des unités du deck historique et conserver ses substitutions de faction.
 let arr=[];
 const candidates=Object.values(C).filter(c=>c.kind==='unit'&&c.f===f&&!c.experimental).sort((a,b)=>a.cost-b.cost||a.id.localeCompare(b.id));
 const units=candidates;
 const counts=[4,3,3,3,3,2,2,2,2,2,1,1,1,1,1,1]; // total 32 ; 16 unités différentes
 for(let i=0;i<counts.length;i++)arr.push(...Array(counts[i]).fill(units[i].id));
 if(f==='biosyn'){
  const swapCopies=(from,to,n)=>{for(let k=0;k<n;k++){const i=arr.indexOf(from);if(i<0||arr.filter(id=>id===to).length>=4)break;arr[i]=to}};
  // Moins d'empilement précoce de Régénération, davantage de diversité défensive.
  swapCopies('b1','b4',1);
  swapCopies('b6','b5',1);
 }
 if(f==='spectre'){
  // Rééquilibrage du deck par défaut uniquement (decks personnels inchangés).
  const swapCopies=(from,to,n)=>{for(let k=0;k<n;k++){const i=arr.indexOf(from);if(i<0||arr.filter(id=>id===to).length>=4)break;arr[i]=to}};
  swapCopies('sp5','sp6',2);
  swapCopies('sp10','sp13',1);
  // — 2 Opérateurs brouilleurs (2 ⚡) remplacent 2 Drones Brouilleurs (2 ⚡), courbe d’énergie inchangée.
  swapCopies('sp4','sp17',2);
  // La dernière copie de Pilote? Non : conserver Croiseur Brouilleur pour avoir 16 unités.
  // Ne pas retirer le dernier sp12.
 }
 if(f==='nyx'){
  // CANDIDATE ÉQUILIBRAGE COMPLEXITÉ — Reine Scarabée : même coût que l'Hydre Mécanique, courbe inchangée.
  const swapCopies=(from,to,n)=>{for(let k=0;k<n;k++){const i=arr.indexOf(from);if(i<0||arr.filter(id=>id===to).length>=4)break;arr[i]=to}};
  swapCopies('n5','n17',1);
 }
 if(f==='synode'){
  // CANDIDATE ÉQUILIBRAGE COMPLEXITÉ — Contrôleur quantique : même coût que Spectre Quantique, courbe inchangée.
  const swapCopies=(from,to,n)=>{for(let k=0;k<n;k++){const i=arr.indexOf(from);if(i<0||arr.filter(id=>id===to).length>=4)break;arr[i]=to}};
  // Équilibrage 2C : Astra conserve Spectre Quantique ; substitution s6→s17 retirée après simulation déterministe.
 }
 if(f==='nexus'){
  // CANDIDATE ÉQUILIBRAGE COMPLEXITÉ — Synchronisation rendue visible dans le deck de départ sans modifier la courbe.
  const swapCopies=(from,to,n)=>{for(let k=0;k<n;k++){const i=arr.indexOf(from);if(i<0||arr.filter(id=>id===to).length>=4)break;arr[i]=to}};
  swapCopies('nx4','nx17',1);   // 2 ⚡ -> 2 ⚡
  swapCopies('nx12','nx18',1); // 5 ⚡ -> 5 ⚡
 }
 // Répartir les retraits sur les doublons dans l’ordre du deck historique.
 // Le premier exemplaire de chaque unité et les substitutions restent présents.
 const seen=new Set(), duplicates=[];
 for(const [index,id] of arr.entries()){
  if(seen.has(id))duplicates.push(index);
  seen.add(id);
 }
 const removed=new Set(), removeCount=arr.length-STARTER_UNIT_COUNT;
 for(let i=0;i<removeCount;i++)removed.add(duplicates[Math.floor((i+0.5)*duplicates.length/removeCount)]);
 const starter=arr.filter((_,index)=>!removed.has(index));
 for(const [from,to] of STARTER_BALANCE[f]||[]){
  const index=starter.indexOf(from);
  if(index!==-1)starter[index]=to;
 }
 // Équilibrage decks de départ — lot 1 (2026-12-08) : six substitutions ciblées.
 // Appliquées après les ajustements historiques ; decks personnalisés inchangés.
 const starterAdjustment={
  helios:[['h12','h1'],['h13','h4']],
  nyx:[['n12','n1'],['n13','n1']],
  biosyn:[['b5','b3'],['b9','b10']],
  spectre:[['sp3','sp1']]
 };
 for(const [from,to] of starterAdjustment[f]||[]){
  const index=starter.indexOf(from);
  if(index!==-1)starter[index]=to;
 }
 return [...starter,...TACTICS.flatMap(id=>[id,id]),'m1','m1','m2','m2','m3'];
}
// Différenciation légère des trois unités précédemment dominées à coût égal.
// Équilibrage 2C : bonus expérimental de +1 PV de h13 retiré ; Chasseur Aéronaval revient à sa définition 3/2 Vol.
C['s12'].hp+=1;   // Pilote neuronal : 2/3, Rapidité (contre 2/2 Vol+Rapidité pour Ionique)
C['sp5'].hp+=1;   // Commando Oméga : 3/3, Rapidité (contre 3/2 Vol+Rapidité pour Chasseur Ombre)
const BACKUP_KIND='TECHNOLOGIE_SAUVEGARDE';
if(!await WEB45.enter(validateBackup))return;
const STORE=WEB45.STATE;const bootState=JSON.parse(localStorage.getItem(STORE));let saved={decks:bootState.decks,stats:bootState.stats};
const EFFECTS_PREF='technologie_v21_visual_fx';
let fxEnabledState=true;
try{fxEnabledState=localStorage.getItem(EFFECTS_PREF)!=='0'}catch{}
function applyFxPreference(){document.body.classList.toggle('fx-off',!fxEnabledState);const b=$('effectsBtn');if(b){b.textContent=fxEnabledState?'✨ Effets ON':'✨ Effets OFF';b.setAttribute('aria-pressed',String(fxEnabledState))}}
function toggleFx(){fxEnabledState=!fxEnabledState;uiPrefs.effects=fxEnabledState;saveUiPrefs();applyFxPreference()}
let pendingCombatFx=null;
let fxSnapshot=null; // État DOM éphémère, jamais inclus dans les sauvegardes.

const AI_DIFFICULTY_KEY='technologie_ai_difficulty_v3a';
const AI_DIFFICULTIES={discovery:{label:'Facile',decisionScale:.66,playThreshold:2.85,maxPlays:14,tradeThreshold:1.85,reactionThreshold:4.15,blockDepth:1,reserveScale:.45},strategic:{label:'Normal',decisionScale:1,playThreshold:2.25,maxPlays:24,tradeThreshold:1.4,reactionThreshold:3.3,blockDepth:2,reserveScale:1},expert:{label:'Difficile',decisionScale:1,playThreshold:2.2,maxPlays:28,tradeThreshold:1.35,reactionThreshold:2.8,blockDepth:3,reserveScale:1.15}};
let aiDifficulty='strategic';try{const d=localStorage.getItem(AI_DIFFICULTY_KEY);if(AI_DIFFICULTIES[d])aiDifficulty=d}catch{}
function aiDifficultyId(){return AI_DIFFICULTIES[game?.aiDifficulty]?game.aiDifficulty:(AI_DIFFICULTIES[aiDifficulty]?aiDifficulty:'strategic')}
function aiDifficultyProfile(){return AI_DIFFICULTIES[aiDifficultyId()]||AI_DIFFICULTIES.strategic}
function setAiDifficulty(id){if(!AI_DIFFICULTIES[id])return;aiDifficulty=id;localStorage.setItem(AI_DIFFICULTY_KEY,id);if(!game||game.phase==='finished'){};openStart()}
let chosen='helios',opponentMode='random',opponentChosen='nyx',game=null,ui={pick:null,multiPicks:[],cardReady:false,attackers:[],blockUnit:null,blocks:{},blockHistory:[],inspect:null,unitPick:null};
// Le terrain est construit seulement lors de l'entrée effective dans une partie.
let deferredGameRender=true;
// : les affectations des bloqueurs sont incluses dans la sauvegarde.
// À la reprise, une affectation obsolète ou non autorisée est écartée.
function validatedDefenseBlocks(raw){
 const result={};
 if(!game||game.phase!=='block'||!raw||typeof raw!=='object'||Array.isArray(raw))return result;
 const attacks=new Set((game.pendingAttack||[]).map(Number));
 const used=new Set();
 for(const [key,ids] of Object.entries(raw)){
  const attackerUID=Number(key);
  if(!Number.isSafeInteger(attackerUID)||!attacks.has(attackerUID)||!Array.isArray(ids))continue;
  const attacker=game.a.units.find(u=>u.uid===attackerUID);
  if(!attacker)continue;
  const valid=[];
  for(const rawUID of ids){
   const uid=Number(rawUID);
   if(!Number.isSafeInteger(uid)||used.has(uid))continue;
   const blocker=game.p.units.find(u=>u.uid===uid&&!u.exhaust);
   if(!blocker||!canBlock(blocker,attacker))continue;
   valid.push(uid);used.add(uid);
  }
  if(valid.length)result[attackerUID]=valid;
 }
 return result;
}
const v02Ids=new WeakMap(),v02Reports=new WeakSet(),v03Archives=new WeakSet(),v02Settling=new WeakSet();
function v02Training(){return !!(fieldTraining||fieldAttackTraining||fieldDefenseTraining||fieldAbilityTraining||fieldTechnologyTraining||fieldFullGameTraining);}
function persist(){
 if(v02Training())return;
 if(game?.phase==='finished'&&(game.reaction||(game.stack||[]).length))return;
 if(game?.phase==='finished'&&!v02Reports.has(game))return;
 if(game)game.blocks=validatedDefenseBlocks(ui.blocks);
 WEB45.queue({...saved,game},game?v02Ids.get(game):null);
}
function v02FinishView(target,options){
 if(v02Settling.has(target)||target.reaction||(target.stack||[]).length)return;
 const id=v02Ids.get(target);
 if(!id){WEB45.halt('Identité de la partie absente.');return;}
 v02Settling.add(target);
 toast('Résultat en cours de vérification…');
 target.blocks=validatedDefenseBlocks(ui.blocks);
 WEB45.queue({...saved,game:target},id).then(answer=>{
  if(!answer||!WEB45.active())return;
  if(!answer.receipt||answer.receipt.gameId!==id||game!==target){
   WEB45.halt('Impossible de relier le résultat confirmé à la partie affichée.');return;
  }
  // Affiche exactement le plateau durable relu, pas une version mémoire éventuellement modifiée.
  game=structuredClone(answer.head.data.game);
  v02Ids.set(game,id);v02Reports.add(game);
  saved.stats=structuredClone(answer.head.data.stats);
  show({...options,skipPersist:true});
 });
}{const s=bootState;if(s?.game?.p?.deck&&s.game.turn){game=s.game;v02Ids.set(game,WEB45.bootIdentity());if(WEB45.bootReceipt()){v02Reports.add(game);if(WEB45.bootReceipt().importOperation)v03Archives.add(game);}game.aiDifficulty=AI_DIFFICULTIES[game.aiDifficulty]?game.aiDifficulty:'strategic';aiDifficulty=game.aiDifficulty;game.stack=Array.isArray(game.stack)?game.stack:[];game.reaction=game.reaction||null;game.seq=Number.isSafeInteger(game.seq)?game.seq:0;for(const x of [game.p,game.a])x.shield=Number.isFinite(x.shield)?x.shield:0;if(game.phase==='reaction'&&!game.reaction){game.phase='main1';game.stack=[]}if(typeof game.emptyAttackConfirmed!=='boolean'){const last=game.log?.find(item=>item.who==='p'&&item.t?.startsWith('Votre assaut:'));game.emptyAttackConfirmed=game.phase==='main2'&&!!last&&/^Votre assaut : 0 attaquant\(s\)/.test(last.t)}ui.blocks=validatedDefenseBlocks(game.blocks);game.blocks=ui.blocks;if(FA[game.p?.fid])chosen=game.p.fid;}}
// Message discret et bref au centre lors d'un nouveau tour; n'affecte ni l'énergie ni les actions.
let turnNoticeTimer=null;


const UI_PREF_KEY='technologie_ui_preferences_v274';
let uiPrefs={layout:'comfort',layoutVersion:2,text:'normal',contrast:false,haptics:true,effects:true,animSpeed:'normal',handSort:'arrival',theme:'system'};
function loadUiPrefs(){try{const raw=JSON.parse(localStorage.getItem(UI_PREF_KEY)||'{}')||{};const r=raw&&typeof raw==='object'?raw:{};uiPrefs={...uiPrefs,...r};if(r.layoutVersion!==2&&r.layout==='compact')uiPrefs.layout='normal';if(!['compact','normal','comfort'].includes(uiPrefs.layout))uiPrefs.layout='comfort';uiPrefs.layoutVersion=2}catch{};try{const h=localStorage.getItem(HAPTIC_PREF);if(h!==null)uiPrefs.haptics=h!=='0'}catch{};try{const e=localStorage.getItem(EFFECTS_PREF);if(e!==null)uiPrefs.effects=e!=='0'}catch{}}
function saveUiPrefs(){localStorage.setPrefs({[UI_PREF_KEY]:JSON.stringify(uiPrefs),[HAPTIC_PREF]:uiPrefs.haptics?'1':'0',[EFFECTS_PREF]:uiPrefs.effects?'1':'0'});}
const THEME_MEDIA=window.matchMedia?.('(prefers-color-scheme: dark)');
function effectiveTheme(){return uiPrefs.theme==='light'?'light':uiPrefs.theme==='dark'?'dark':(THEME_MEDIA?.matches?'dark':'light')}
function applyThemePreference(){
 const choice=['system','light','dark'].includes(uiPrefs.theme)?uiPrefs.theme:'system';uiPrefs.theme=choice;
 const effective=effectiveTheme();
 document.documentElement.dataset.themeChoice=choice;
 document.documentElement.dataset.themeEffective=effective;
 document.documentElement.style.colorScheme=effective;
 const tc=document.querySelector('meta[name="theme-color"]:not([media])');if(tc)tc.setAttribute('content',effective==='light'?'#eaf4fb':'#08121c');
}
function applyUiPrefs(){
 applyThemePreference();
 document.body.classList.toggle('ui-normal',uiPrefs.layout==='normal'||uiPrefs.layout==='compact');
 document.body.classList.toggle('ui-compact',uiPrefs.layout==='compact');
 document.body.classList.toggle('ui-comfort',uiPrefs.layout==='comfort');
 document.body.classList.toggle('ui-text-large',uiPrefs.text==='large');
 document.body.classList.toggle('ui-text-xlarge',uiPrefs.text==='xlarge');
 document.body.classList.toggle('ui-high-contrast',!!uiPrefs.contrast);
 document.body.classList.toggle('anim-fast',uiPrefs.animSpeed==='fast');
 document.body.classList.toggle('anim-normal',uiPrefs.animSpeed==='normal');
 document.body.classList.toggle('anim-cinematic',uiPrefs.animSpeed==='cinematic');
 fxEnabledState=uiPrefs.effects!==false;applyFxPreference?.();
}
THEME_MEDIA?.addEventListener?.('change',()=>{if(uiPrefs.theme==='system'){applyThemePreference();if($('modal')&&!$('modal').classList.contains('hidden')&&$('modal').dataset.kind==='settings')openSettings()}});
function setUiPref(key,value){
 const active=document.activeElement, panel=modalPanel();
 const restore=active?.dataset?.act==='setpref'&&active.dataset.key===key&&panel?.contains(active);
 const top=panel?.scrollTop||0;
 uiPrefs[key]=value;saveUiPrefs();applyUiPrefs();if(key==='layout'||key==='text'){requestAnimationFrame(()=>alignCardOverlayControls())}if(key==='effects'&&!deferredGameRender)show();
 if($('modal')&&!$('modal').classList.contains('hidden')&&$('modal').dataset.kind==='settings'){
  openSettings();
  if(restore){const next=modalPanel();const controls=[...next.querySelectorAll('button[data-act="setpref"]')].filter(el=>el.dataset.key===key&&!el.disabled);const target=controls.find(el=>el.dataset.value===String(value))||controls[0];if(target){next.scrollTop=top;target.focus({preventScroll:true});const r=target.getBoundingClientRect(),p=next.getBoundingClientRect();if(r.top<p.top||r.bottom>p.bottom)target.scrollIntoView({block:'nearest'});}}
 }
}
// Les confirmations restent indépendantes et réutilisent leurs clés historiques.
// Ne pas déplacer ces préférences dans la sauvegarde de la partie.
function setCombatConfirmation(kind,enabled){
 const key=kind==='attack'?ATTACK_CONFIRM_PREF:kind==='defense'?DEFENSE_CONFIRM_PREF:null;
 if(!key||typeof enabled!=='boolean')return;
 try{
  if(enabled)localStorage.removeItem(key);
  else localStorage.setItem(key,'1');
  // En cas de stockage indisponible, ne pas afficher une valeur non enregistrée.
  const actual=kind==='attack'?!isAttackConfirmationDisabled():!isDefenseConfirmationDisabled();
  if(actual!==enabled)throw Error('Préférence non enregistrée');
 }catch{toast('⚠ Impossible d’enregistrer ce réglage sur cet appareil.');return}
 const group=$('modal')?.querySelector(`.combat-confirmation-options[data-confirm="${kind}"]`);
 if(group)for(const button of group.querySelectorAll('button[data-act="combatconfirm"]')){
  const active=(button.dataset.value==='true')===enabled;
  button.classList.toggle('active',active);
  button.setAttribute('aria-pressed',String(active));
 }
}
function openSettings(){
 const layout=uiPrefs.layout,textSize=uiPrefs.text;
 openPageModal(`<div class="kicker">CONFORT & ACCESSIBILITÉ</div><h1>Réglages</h1><p class="help">Ces préférences sont enregistrées uniquement sur cet appareil.</p><div class="settings-grid">
 <section class="setting-card"><h3>Apparence</h3><p><b>Système</b> suit automatiquement le thème clair ou sombre d’Android. Vous pouvez aussi imposer un thème au jeu.</p><div class="setting-options" role="group" aria-label="Apparence du jeu"><button class="btn ${uiPrefs.theme==='system'?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.theme==='system'}" data-key="theme" data-value="system">📱 Système</button><button class="btn ${uiPrefs.theme==='dark'?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.theme==='dark'}" data-key="theme" data-value="dark">🌙 Sombre</button><button class="btn ${uiPrefs.theme==='light'?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.theme==='light'}" data-key="theme" data-value="light">☀ Clair</button></div><p class="tiny" style="margin-top:8px">Thème actif : <strong>${effectiveTheme()==='light'?'Clair':'Sombre'}</strong></p></section>
 <section class="setting-card"><h3>Affichage des cartes</h3><p>Compact : cartes réduites au minimum. Normal : ancien format compact. Confort : cartes larges, plus faciles à lire.</p><div class="setting-options"><button class="btn ${layout==='compact'?'active':''}" data-act="setpref" aria-pressed="${layout==='compact'}" data-key="layout" data-value="compact">Compact</button><button class="btn ${layout==='normal'?'active':''}" data-act="setpref" aria-pressed="${layout==='normal'}" data-key="layout" data-value="normal">Normal</button><button class="btn ${layout==='comfort'?'active':''}" data-act="setpref" aria-pressed="${layout==='comfort'}" data-key="layout" data-value="comfort">Confort</button></div></section>
 <section class="setting-card"><h3>Taille du texte</h3><p>Agrandit les descriptions et informations sans modifier les règles.</p><div class="setting-options"><button class="btn ${textSize==='normal'?'active':''}" data-act="setpref" aria-pressed="${textSize==='normal'}" data-key="text" data-value="normal">Normal</button><button class="btn ${textSize==='large'?'active':''}" data-act="setpref" aria-pressed="${textSize==='large'}" data-key="text" data-value="large">Grand</button><button class="btn ${textSize==='xlarge'?'active':''}" data-act="setpref" aria-pressed="${textSize==='xlarge'}" data-key="text" data-value="xlarge">Très grand</button></div></section>
 <section class="setting-card"><h3>Contraste renforcé</h3><p>Renforce les contours et états importants, sans dépendre uniquement des couleurs.</p><div class="setting-options"><button class="btn ${uiPrefs.contrast?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.contrast}" data-key="contrast" data-value="${uiPrefs.contrast?'false':'true'}">${uiPrefs.contrast?'Désactiver':'Activer'}</button></div></section>
 <section class="setting-card"><h3>Vibrations</h3><p>Retour haptique sur sélection, confirmation et certaines erreurs.</p><div class="setting-options"><button class="btn ${uiPrefs.haptics?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.haptics}" data-key="haptics" data-value="${uiPrefs.haptics?'false':'true'}">${uiPrefs.haptics?'Désactiver':'Activer'}</button></div></section>
 <section class="setting-card"><h3>Animations</h3><p>Déploiement des cartes, tirs, dégâts et effets visuels.</p><div class="setting-options"><button class="btn ${uiPrefs.effects?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.effects}" data-key="effects" data-value="${uiPrefs.effects?'false':'true'}">${uiPrefs.effects?'Désactiver':'Activer'}</button></div></section>
 ${window.TechnologieAudio?.controlsHTML?.()||''}\n <section class="setting-card combat-confirmation-card"><h3>Confirmations de combat</h3>
 <div class="combat-confirmation-row"><div class="combat-confirmation-info"><h4 id="attackConfirmationSetting">Confirmation des attaques</h4><p>Demander une confirmation avant de lancer une attaque.</p></div><div class="setting-options combat-confirmation-options" role="group" aria-labelledby="attackConfirmationSetting" data-confirm="attack"><button type="button" class="btn ${!isAttackConfirmationDisabled?'active':''}" data-act="combatconfirm" data-confirm="attack" data-value="true" aria-pressed="${!isAttackConfirmationDisabled}">Oui</button><button type="button" class="btn ${isAttackConfirmationDisabled?'active':''}" data-act="combatconfirm" data-confirm="attack" data-value="false" aria-pressed="${isAttackConfirmationDisabled}">Non</button></div></div>
 <div class="combat-confirmation-row"><div class="combat-confirmation-info"><h4 id="defenseConfirmationSetting">Confirmation de la défense</h4><p>Demander une confirmation avant de valider les bloqueurs.</p></div><div class="setting-options combat-confirmation-options" role="group" aria-labelledby="defenseConfirmationSetting" data-confirm="defense"><button type="button" class="btn ${!isDefenseConfirmationDisabled?'active':''}" data-act="combatconfirm" data-confirm="defense" data-value="true" aria-pressed="${!isDefenseConfirmationDisabled}">Oui</button><button type="button" class="btn ${isDefenseConfirmationDisabled?'active':''}" data-act="combatconfirm" data-confirm="defense" data-value="false" aria-pressed="${isDefenseConfirmationDisabled}">Non</button></div></div>
 </section>
 <section class="setting-card"><h3>Vitesse des animations</h3><p>Réglez le rythme sans modifier les règles ni la résolution.</p><div class="setting-options"><button class="btn ${uiPrefs.animSpeed==='fast'?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.animSpeed==='fast'}" data-key="animSpeed" data-value="fast">Rapide</button><button class="btn ${uiPrefs.animSpeed==='normal'?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.animSpeed==='normal'}" data-key="animSpeed" data-value="normal">Normal</button><button class="btn ${uiPrefs.animSpeed==='cinematic'?'active':''}" data-act="setpref" aria-pressed="${uiPrefs.animSpeed==='cinematic'}" data-key="animSpeed" data-value="cinematic">Cinématique</button></div></section>
 </div><div class="row" style="margin-top:12px"><button type="button" class="btn" data-act="quality">🧪 Qualité & développement — consulter les contrôles</button></div>`);
 $('modal').dataset.kind='settings';
}

const HAPTIC_PREF='technologie_haptics_enabled_v274';
function hapticsEnabled(){return uiPrefs.haptics!==false}
function haptic(kind='tap'){if(!hapticsEnabled()||!navigator.vibrate)return;const pattern=kind==='error'?[22,35,22]:kind==='confirm'?[14,24,18]:kind==='destroy'?[28,35,38]:8;try{navigator.vibrate(pattern)}catch{}}

function hideTurnNotice(){clearTimeout(turnNoticeTimer);turnNoticeTimer=null;const el=$('turnNotice');if(el){el.classList.add('hidden');el.classList.remove('player','opponent')}}
function showTurnNotice(w){
 hideTurnNotice();if(!game||game.phase==='finished')return;
 const player=w==='p',el=$('turnNotice');if(!el)return;
 $('turnNoticeRound').textContent='TOUR'+game.turn;
 $('turnNoticeTitle').textContent=player?'À VOUS DE JOUER !':'AU TOUR DE L’ADVERSAIRE !';
 $('turnNoticeSubtitle').textContent=player?'Posez une unité ou une installation, ou activez une technologie.':'Le Robot prépare sa stratégie.';
 el.classList.add(player?'player':'opponent');el.classList.remove('hidden');
 turnNoticeTimer=setTimeout(hideTurnNotice,2103);
}
let aiPassNoticeTimer=null;
let suppressOpponentTurnNotice=false;
function showAiPassNotice(){
 hideTurnNotice();clearTimeout(aiPassNoticeTimer);const el=$('aiPassNotice');if(!el)return;
 el.classList.remove('hidden');aiPassNoticeTimer=setTimeout(()=>el.classList.add('hidden'),1900);
}
function deckFor(f){const d=saved.decks[f];return Array.isArray(d)?d:defaultDeck(f)}
function side(which){return game[which]};function foe(which){return which==='p'?'a':'p'};function avail(x){return Math.max(0,x.gold||0)}
function mkUnit(id,x){let c=C[id];return{uid:++game.uid,id,atk:c.atk,hp:c.hp,dmg:0,exhaust:false,entered:x.turns,bonus:0}}
function draw(x,n=1){for(let j=0;j<n;j++){if(!x.deck.length){x.hp=0;log((x===game.p?'Vous':'Le Robot ')+'ne peut plus piocher: paquet épuisé.');return}x.hand.push(x.deck.pop())}}
function log(t,who='sys'){game.log.unshift({t,who});game.log=game.log.slice(0,55)}
function endCheck(){if(game.p.hp<=0||game.a.hp<=0){game.phase='finished';setTimeout(()=>window.TechnologieAudio?.syncMusic?.(),0);game.winner=game.p.hp<=0&&game.a.hp<=0?'draw':game.p.hp<=0?'a':'p';setTimeout(()=>{if(game.winner==='p')window.TechnologieAudio?.play?.('victory');else if(game.winner==='a')window.TechnologieAudio?.play?.('defeat')},0);if(v02Training())game.counted=true;return true}return false}
window.__technologieSoloStatus=function(){try{return {active:!!(game&&game.phase!=='finished'),turn:game?.turn||0,phase:game?.phase||null};}catch(e){return {active:false};}};
window.__technologieStartSolo=function(faction,allowReplace){
 const active=!!(game&&game.phase!=='finished');
 if(active&&!allowReplace)return {started:false,active:true};
 chosen=FA[faction]?faction:'helios';
 opponentMode='random';
 if(!AI_DIFFICULTIES[aiDifficulty])aiDifficulty='strategic';
 openGame();
 try{toast('Aucun joueur trouvé — partie contre l’IA.');}catch(e){}
 return {started:true,active:false};
};
function openGame(){chosen=chosen||'helios';if(!deckValid(deckFor(chosen),chosen)){toast(`Deck non conforme : ajustez-le à ${DECK_SIZE} cartes.`);return builder()}const choices=Object.keys(FA).filter(f=>f!==chosen),ef=opponentMode==='manual'&&FA[opponentChosen]?opponentChosen:rnd(choices);function player(fid){return{fid,hp:20,deck:shuffle(deckValid(deckFor(fid),fid)?deckFor(fid):defaultDeck(fid)),hand:[],units:[],mods:[],gold:0,goldMax:0,turns:0,shield:0}}game={p:player(chosen),a:player(ef),aiDifficulty:AI_DIFFICULTIES[aiDifficulty]?aiDifficulty:'strategic',turn:1,phase:'main1',uid:0,log:[],winner:null,counted:false,emptyAttackConfirmed:false,stack:[],reaction:null,seq:0,aiStage:null};v02Ids.set(game,crypto.randomUUID());draw(game.p,7);draw(game.a,8);game.secondSeatBonusV2527=true;game.p.turns=1;refillTurnGold(game.p);ui={pick:null,cardReady:false,attackers:[],blockUnit:null,blocks:{},blockHistory:[],inspect:null,unitPick:null};log('Conflit interstellaire:'+FA[chosen].name+'contre'+FA[ef].name+'.');log('Difficulté du Robot : '+AI_DIFFICULTIES[game.aiDifficulty].label+'.','a');log('Tour 1 — joueur : réserve rechargée à 1/1 ⚡ (capacité +1).','p');window.__turnOwner='p';hideModal();fxSnapshot=null;pendingCombatFx=null;show();showTurnNotice('p');window.TechnologieAudio?.play?.('tour_joueur');window.TechnologieAudio?.syncMusic?.();}
function kw(u){return C[u.id].ability?C[u.id].ability.split(','):[]}
function has(u,name){return kw(u).includes(name)}
function canAttack(u,x){return !u.exhaust&&(u.entered<x.turns||has(u,'haste'))}
function canBlock(u,att){return !u.exhaust&&(!has(att,'flying')||has(u,'flying')||has(u,'reach'))&&(!has(att,'stealth')||u.atk>=3||has(u,'detect')||has(u,'stealth'))}
function atk(u,x){
 const faction=C[u.id]?.f;
 const commandBonus=x.units.some(q=>q.uid!==u.uid&&has(q,'command')&&(C[q.id]?.f==='nexus'?faction==='nexus':C[u.id].cost<=3))?1:0;
 const syncBonus=has(u,'sync')&&faction==='nexus'&&x.units.filter(q=>q.uid!==u.uid&&C[q.id]?.f==='nexus').length>=2?1:0;
 return Math.max(0,u.atk+u.bonus+x.mods.filter(q=>q==='m1').length+commandBonus+syncBonus);
}
function alive(u){return u.hp-u.dmg>0}
function onUnitDeployed(w,u){
 const x=side(w),y=side(foe(w)),c=C[u.id];
 if(has(u,'medic')){const n=Math.min(2,20-x.hp);x.hp+=n;if(n)log(c.name+': soin de'+n+'PV à'+FA[x.fid].short+'.',w)}
 if(has(u,'jammer')){const ready=y.units.filter(v=>!v.exhaust).sort((a,b)=>atk(b,y)-atk(a,y));if(ready.length){ready[0].exhaust=true;log(c.name+'neutralise temporairement'+C[ready[0].id].name+'.',w)}}
 if(has(u,'replicate')){const id=x.fid==='biosyn'?'tk_bio':x.fid==='nexus'?'tk_nexus':x.fid==='nyx'?'tk_nyx':'tk_astra';const token=mkUnit(id,x);x.units.push(token);log(c.name+'crée'+C[id].name+' (1/1).',w)}
}
function removeDead(){for(let x of [game.p,game.a]){for(let i=x.units.length-1;i>=0;i--){if(!alive(x.units[i])){log(C[x.units[i].id].name+'détruit.');x.units.splice(i,1)}}}}
// Réserve rechargeable : la capacité maximale augmente de +1 à chaque tour du joueur.
// Les cartes consomment de l'énergie disponible DURANT le tour ; au tour suivant, la
// réserve est entièrement rechargée jusqu'à la NOUVELLE capacité maximale.
// Pour une ancienne sauvegarde (), la capacité se déduit du nombre de tours
// déjà commencés pour le joueur ; l'énergie actuel est préservé jusqu'au prochain tour.
function goldCapacity(x){
  return Number.isSafeInteger(x.goldMax)&&x.goldMax>=0
    ? x.goldMax
    : Math.max(0,Number.isSafeInteger(x.turns)?x.turns:0);
}
function allocate(x,n){
  const before=Number(x.gold);
  if(!Number.isSafeInteger(before)||before<0||!Number.isSafeInteger(n)||n<0||n>before)return false;
  x.gold=before-n;
  log('⚡ Coût:'+n+'unité(s) d’énergie. Solde disponible:'+x.gold+' / '+goldCapacity(x)+'.',x===game.p?'p':'a');
  return true;
}
function refillTurnGold(x){
  // Appelée une seule fois au DÉBUT du tour de ce joueur, après x.turns++.
  const previousCapacity=Number.isSafeInteger(x.goldMax)&&x.goldMax>=0
    ? x.goldMax
    : Math.max(0,x.turns-1);
  x.goldMax=previousCapacity+1;
  x.gold=x.goldMax;
  return previousCapacity;
}
function removeHand(x,index){x.hand.splice(index,1)}
// Aucune carte de ressource : la capacité électrique augmente au début de chaque tour.
// — Fenêtre de réaction et pile LIFO (dernier effet joué, premier résolu).
function isInstant(c){return !!(c&&c.kind==='tech'&&c.instant)}
function stackTopEnemy(w){return [...(game.stack||[])].reverse().find(e=>e.owner!==w&&!e.countered&&e.kind==='tech')||null}
function legalTech(w,c,target){if(!c||c.kind!=='tech'||(game.phase==='reaction'&&!isInstant(c)))return false;const x=side(w),y=side(foe(w));if(c.effect==='counter')return game.phase==='reaction'&&!!stackTopEnemy(w)&&(target?.stackId===stackTopEnemy(w).sid);
 if(c.effect==='shield')return game.phase==='reaction'&&((game.reaction?.after==='player_attack'&&w==='a')||(game.reaction?.after==='ai_combat'&&w==='p'));
 if(['strike','ping'].includes(c.effect))return !!(target?.team===foe(w)&&y.units.some(u=>u.uid===target.uid));
 if(c.effect==='boost')return !!(target?.team===w&&x.units.some(u=>u.uid===target.uid));
 if(c.effect==='heal')return !!(target?.team===w&&((target?.base===true&&x.hp<20)||(target?.uid&&x.units.some(u=>u.uid===target.uid&&u.dmg>0))));
 return !['counter','shield'].includes(c.effect);
}
function playTech(w,index,target){const x=side(w),c=C[x.hand[index]];if(!c||c.kind!=='tech'||c.cost>avail(x)||!legalTech(w,c,target))return false;
 if(!allocate(x,c.cost))return false;
 if(game.phase==='reaction'&&game.reaction)game.reaction.actionsCommitted=true;
 removeHand(x,index);game.stack??=[];game.seq=(game.seq||0)+1;
 const entry={kind:'tech',sid:game.seq,owner:w,id:c.id,target:target||null,countered:false};game.stack.push(entry);
 const boostTarget=c.effect==='boost'&&target?.uid?x.units.find(u=>u.uid===target.uid):null;
 log((w==='p'?'Vous préparez':'Le Robot prépare ')+c.name+'(pile #'+entry.sid+')'+(boostTarget?'cible:'+C[boostTarget.id].name+'; bonus en attente de résolution.':'' )+'.',w);
 return true;
}
function directTechDamage(c){return c?.effect==='strike'?4:c?.effect==='ping'?2:0}
function applyTech(e){const c=C[e.id],x=side(e.owner),y=side(foe(e.owner)),t=e.target;
 if(c.effect==='counter') {const victim=game.stack.find(q=>q.sid===t?.stackId&&!q.countered&&q.kind==='tech');if(victim){victim.countered=true;log('⛔'+c.name+'neutralise'+C[victim.id].name+'.',e.owner)}else log(c.name+': cible déjà résolue ou neutralisée.',e.owner);return}
 if(c.effect==='shield'){x.shield=(x.shield||0)+3;log('🛡'+FA[x.fid].short+'reçoit 3 points de bouclier de base.',e.owner);return}
 if(['strike','ping'].includes(c.effect)){const u=y.units.find(q=>q.uid===t?.uid);if(!u){log(c.name+': cible disparue, aucun effet.',e.owner);return}u.dmg+=directTechDamage(c);log(c.name+'touche'+C[u.id].name+'.',e.owner)}
 else if(c.effect==='boost'){const u=x.units.find(q=>q.uid===t?.uid);if(!u){log(c.name+': cible disparue, aucun effet.',e.owner);return}const previousAtk=atk(u,x);u.bonus+=3;const newAtk=atk(u,x);log(c.name+':'+C[u.id].name+'passe de'+previousAtk+'à'+newAtk+'ATQ (+3 jusqu’à la fin du tour).',e.owner)}
 else if(c.effect==='heal'){if(t?.base){const n=Math.min(4,Math.max(0,20-x.hp));x.hp+=n;log(c.name+'restaure'+n+'PV à la base'+FA[x.fid].short+'.',e.owner)}else {const u=x.units.find(q=>q.uid===t?.uid);if(!u){log(c.name+': cible disparue, aucun effet.',e.owner);return}const n=Math.min(4,u.dmg);u.dmg-=n;log(c.name+'répare'+C[u.id].name+'de'+n+'PV.',e.owner)}}
 else if(c.effect==='draw'){draw(x,2);log(c.name+': 2 cartes piochées.',e.owner)}
 else if(c.effect==='jam'){for(const u of y.units)u.exhaust=true;log(c.name+'neutralise les unités adverses.',e.owner)}
 removeDead();endCheck();
}
function resolveStack(){game.stack??=[];while(game.stack.length&&game.phase!=='finished'){
 const e=game.stack.pop();if(e.countered){log('⛔'+C[e.id].name+'a été contrée: aucun effet.',e.owner);continue}
 log('↳ Résolution:'+C[e.id].name+'.',e.owner);applyTech(e)
}if(game.phase==='finished')game.stack=[]}
// IA stratégique + audit factionnel 2B -ai2b : contre-mesures basées sur une menace visible, sans consulter la main adverse.
function aiSpellThreat(entry){
 const c=C[entry.id],a=game.a,p=game.p,t=entry.target;
 if(!c)return 0;
 if(c.effect==='counter')return 10; // Protéger une technologie déjà préparée par l'IA.
 if(c.effect==='ping'||c.effect==='strike'){
  const u=a.units.find(q=>q.uid===t?.uid);if(!u)return 0;
  const damage=directTechDamage(c);
  return damage>=u.hp-u.dmg?5+aiUnitValue(u,'a')*.45:1+damage*.65;
 }
 if(c.effect==='boost'){
  const u=p.units.find(q=>q.uid===t?.uid);return u?(canAttack(u,p)?5.5:2.3):0;
 }
 if(c.effect==='heal'){
  if(t?.base)return Math.min(4,20-p.hp)*.7;
  const u=p.units.find(q=>q.uid===t?.uid);return u?Math.min(4,u.dmg)*.75:0;
 }
 if(c.effect==='draw')return p.deck.length>1?3.6:0;
 if(c.effect==='jam')return a.units.filter(u=>!u.exhaust).length*1.9;
 if(c.effect==='shield')return game.reaction?.after==='ai_combat'?3.6:1.4;
 return 2.5;
}
function forecastDirect(attSide,attIDs,blocks){
 const x=side(attSide),y=side(foe(attSide));let direct=0;
 for(const uid of attIDs||[]){const u=x.units.find(q=>q.uid===uid);if(!u)continue;
  const power=atk(u,x),bs=(blocks?.[uid]||[]).map(id=>y.units.find(q=>q.uid===id)).filter(Boolean);
  if(!bs.length){direct+=power;continue}
  if(has(u,'trample'))direct+=Math.max(0,power-bs.reduce((sum,b)=>sum+b.hp-b.dmg+(has(b,'armor')?1:0),0));
 }
 return Math.max(0,direct-y.mods.filter(id=>id==='m3').length);
}
function aiMayRespond(){
 if(!game||game.phase==='finished')return false;
 const a=game.a,top=game.stack?.[game.stack.length-1];
 if(top?.owner==='p'&&top.kind==='tech'){
  const i=a.hand.indexOf('t7');
  if(!top.countered&&i>=0&&avail(a)>=C.t7.cost&&aiSpellThreat(top)>=aiDifficultyProfile().reactionThreshold)
   return playTech('a',i,{stackId:top.sid});
 }
 if(aiDifficultyId()!=='discovery'&&game.reaction?.after==='player_attack'&&!game.reaction.robotTacticalUsed&&!top){
  const ids=game.reaction.attackers||[],blocks=game.reaction.blocks||{},incoming=forecastDirect('p',ids,blocks)-(a.shield||0);
  const options=[];
  const i=a.hand.indexOf('t6');
  if(i>=0&&avail(a)>=C.t6.cost)for(const u of game.p.units.filter(q=>ids.includes(q.uid)&&q.hp-q.dmg<=directTechDamage(C.t6))){
   const after=forecastDirect('p',ids.filter(id=>id!==u.uid),blocks)-(a.shield||0);
   const saved=Math.max(0,incoming-after);
   if(saved>0||aiDifficultyId()==='expert')options.push({i,target:{team:'p',uid:u.uid},score:saved*1.6+aiUnitValue(u,'p')*.65+(incoming>=a.hp&&after<a.hp?10:0)});
  }
  const heal=a.hand.indexOf('t2');
  if(heal>=0&&avail(a)>=C.t2.cost&&a.hp<20&&incoming>=a.hp&&incoming<a.hp+Math.min(4,20-a.hp))options.push({i:heal,target:{team:'a',base:true},score:14});
  const boost=a.hand.indexOf('t4');
  if(boost>=0&&avail(a)>=C.t4.cost)for(const u of a.units.filter(q=>Object.values(blocks).some(v=>v.includes(q.uid)))){
   const att=game.p.units.find(q=>(blocks[q.uid]||[]).includes(u.uid));if(!att)continue;
   const bs=(blocks[att.uid]||[]).map(id=>a.units.find(q=>q.uid===id)).filter(Boolean);
   const ret=bs.reduce((n,b)=>n+Math.max(0,atk(b,a)-(has(att,'armor')?1:0)),0);
   if(ret<att.hp-att.dmg&&ret+3>=att.hp-att.dmg)options.push({i:boost,target:{team:'a',uid:u.uid},score:aiUnitValue(att,'p')*.85});
  }
  options.sort((u,v)=>v.score-u.score);const best=options[0];
  if(best&&best.score>=aiDifficultyProfile().reactionThreshold&&playTech('a',best.i,best.target)){game.reaction.robotTacticalUsed=true;return true;}
 }
 if(game.reaction?.after==='player_attack'&&!game.reaction.aiShieldUsed){
  const n=Math.max(0,forecastDirect('p',game.reaction.attackers,game.reaction.blocks)-(a.shield||0));
  const i=a.hand.indexOf('t8');
  if(i>=0&&avail(a)>=C.t8.cost&&n>0&&(n>=(aiDifficultyId()==='discovery'?3:2)||a.hp<=n+(aiDifficultyId()==='expert'?3:2))){
   if(playTech('a',i,null)){game.reaction.aiShieldUsed=true;return true}
  }
 }
 return false;
}
function beginReaction(after,extras={}){game.reaction={after,...extras};game.phase='reaction';ui.pick=null;log('Fenêtre Technologie : activez une technologie ⚡ instantanée ou passez sans technologie.');if(after==='player_attack')aiMayRespond();show();if(!document.getElementById('tech37-training'))requestAnimationFrame(()=>document.querySelector('.phase')?.scrollIntoView({block:'start',behavior:'smooth'}))}
function canReturnToAttackersFromReaction(){
 return !!(game&&game.phase==='reaction'&&game.reaction?.after==='player_attack'
   &&Array.isArray(game.reaction.attackers)&&game.reaction.attackers.length
   &&!game.reaction.actionsCommitted&&!(game.stack||[]).length);
}
function returnToAttackersFromReaction(){
 if(!canReturnToAttackersFromReaction())return;
 const view=captureCombatView();
 const prior=game.reaction;
 const validAttackers=(prior.attackers||[]).filter(uid=>game.p.units.some(u=>u.uid===uid&&canAttack(u,game.p)));
 game.reaction=null;
 game.phase='select_attack';
 game.emptyAttackConfirmed=false;
 ui.attackers=validAttackers;
 ui.pick=null;ui.multiPicks=[];ui.cardReady=false;ui.blockUnit=null;ui.blocks={};ui.blockHistory=[];ui.unitPick=null;
 show();restoreCombatView(view);
}
function canReturnToDefenseFromReaction(){
 return !!(game&&game.phase==='reaction'&&game.reaction?.after==='ai_combat'
   &&game.aiStage==='defense'&&Array.isArray(game.pendingAttack)&&game.pendingAttack.length
   &&!game.reaction.actionsCommitted&&!(game.stack||[]).length);
}
function returnToDefenseFromReaction(){
 if(!canReturnToDefenseFromReaction())return;
 const view=captureCombatView();
 const prior=game.reaction;
 game.reaction=null;
 game.phase='block';
 ui.blocks=copyDefenseBlocks(prior.blocks||{});
 ui.pick=null;ui.cardReady=false;ui.blockUnit=null;ui.unitPick=null;
 show();restoreCombatView(view);
}
function resolveReaction(){if(!game||game.phase!=='reaction'||!game.reaction)return;
 const state={...game.reaction};ui.pick=null;resolveStack();game.reaction=null;
 if(game.phase==='finished'){show();return}
 if(state.after==='player_main'){game.phase=state.phase||'main1';show();return}
 if(state.after==='ai_spell'){game.phase='ai';aiContinue();show();return}
 if(state.after==='player_attack'){battle('p',state.attackers,state.blocks);if(!endCheck())game.phase='main2';show();return}
 if(state.after==='ai_combat'){battle('a',state.attackers,state.blocks);ui.blockHistory=[];game.pendingAttack=[];ui.blocks={};if(endCheck()){show();return}game.aiStage='post';game.phase='ai';aiContinue();show();return}
 game.phase='main1';show();
}
function useCard(w,index,target=null){const x=side(w),c=C[x.hand[index]];if(!c||c.cost>avail(x))return false;
 if(c.kind==='unit'){if(!allocate(x,c.cost))return false;const fx=w==='p'?capturePlayCardFx(index,c):null;const u=mkUnit(c.id,x);x.units.push(u);removeHand(x,index);if(fx)queuePlayCardFx(fx,{uid:u.uid});log((w==='p'?'Vous déployez':'Le Robot déploie ')+c.name,w);onUnitDeployed(w,u);if(w==='p')queueRecenter('unit',u.uid,'p');return true}
 if(c.kind==='module'){if(!allocate(x,c.cost))return false;const fx=w==='p'?capturePlayCardFx(index,c):null;x.mods.push(c.id);removeHand(x,index);if(fx)queuePlayCardFx(fx);log((w==='p'?'Vous installez':'Le Robot installe ')+c.name,w);if(w==='p')queueRecenter('base',null,'p');return true}
 if(c.kind!=='tech'||!legalTech(w,c,target))return false;
 const origin=game.phase;if(origin!=='reaction'&&['counter','shield'].includes(c.effect))return false;
 const fx=w==='p'?capturePlayCardFx(index,c):null;
 if(!playTech(w,index,target)){discardPlayCardFx(fx);return false}if(fx)queuePlayCardFx(fx);
 if(origin==='reaction'){if(w==='p')aiMayRespond();return true}
 if(w==='a'&&origin==='ai'){beginReaction('ai_spell');return true}
 if(w==='p'&&['main1','main2'].includes(origin)){
  game.reaction={after:'player_main',phase:origin};game.phase='reaction';if(aiMayRespond()){ui.pick=null;log('Le Robot a activé une technologie : vous pouvez en activer une à votre tour.');}
  else {resolveStack();game.reaction=null;if(game.phase!=='finished')game.phase=origin}
  return true;
 }
 resolveStack();return true;
}
function playReactionCard(i,target=null){if(!game||game.phase!=='reaction')return;const c=C[game.p.hand[i]];
 if(!isInstant(c)){toast('Seules les technologies instantanées sont jouables ici.');return}
 if(c.cost>avail(game.p)){toast('Énergie insuffisante: conservez de l’énergie avant le tour adverse.');return}
 if(c.effect==='counter')target={stackId:stackTopEnemy('p')?.sid};
 if(!legalTech('p',c,target)){toast('Cible invalide ou condition d’activation non remplie.');return}
 if(useCard('p',i,target)){ui.pick=null;show()}else toast('Cette technologie ne peut pas être activée.');
}
/* : multi-sélection uniquement en phase principale. L'ordre est celui des touches. Les cartes nécessitant une cible ou une fenêtre de réaction restent individuelles. */
function multiSelection(){
 if(!game||!['main1','main2'].includes(game.phase))return [];
 const ids=Array.isArray(ui.multiPicks)?ui.multiPicks:[];
 return ids.filter((i,k)=>Number.isInteger(i)&&i>=0&&i<game.p.hand.length&&ids.indexOf(i)===k);
}
function clearHandSelection(){ui.pick=null;ui.multiPicks=[];ui.cardReady=false}
function chooseCard(i){if(!game||!['main1','main2','reaction'].includes(game.phase))return;
 const c=C[game.p.hand[i]];if(!c)return;
 /* : une carte visuellement grisée est réellement non sélectionnable. */
 if(c.cost>avail(game.p)){haptic('error');toast('Énergie insuffisante: cette carte ne peut pas être sélectionnée.');return}
 if(game.phase==='reaction'&&(!isInstant(c)||(c.effect==='shield'&&!legalTech('p',c,null)))){haptic('error');toast(c.effect==='shield'?'Bouclier de phase : utilisable seulement lorsque votre base se défend.':'Pendant la fenêtre Technologie, seules les technologies instantanées sont sélectionnables.');return}
 /* v4: hand and terrain persistent selections are mutually exclusive. */
 ui.unitPick=null;
 if(game.phase==='reaction'){
  ui.multiPicks=[];
  if(ui.pick===i){ui.pick=null;ui.cardReady=false;show();return}
  if(!isInstant(c)){toast('Pendant la fenêtre Technologie, seules les technologies instantanées sont utilisables.');return}
  ui.pick=i;ui.cardReady=false;haptic('tap');show();return;
 }
 const previous=multiSelection();
 if(previous.includes(i)){
  ui.multiPicks=previous.filter(j=>j!==i);ui.pick=ui.multiPicks.length?ui.multiPicks[ui.multiPicks.length-1]:null;
 }else if(c.kind==='unit'&&(previous.length===0||previous.every(j=>C[game.p.hand[j]]?.kind==='unit'))){
  ui.multiPicks=[...previous,i];ui.pick=i;
 }else{
  ui.multiPicks=[i];ui.pick=i;
  if(previous.length>1)toast('Sélection multiple réservée aux cartes unité.');
 }
 ui.cardReady=false;haptic('tap');ui.cardReady=false;haptic('tap');
 if(['counter','shield'].includes(c.effect))toast('Cette technologie est utilisable uniquement pendant une fenêtre Technologie.');
 show();
}
function playSelectedGroup(){
 if(!game||!['main1','main2'].includes(game.phase))return;
 const picks=multiSelection();if(picks.length<2)return playSelectedCard();
 const cards=picks.map(i=>C[game.p.hand[i]]);
 const sameKind=cards.length>0&&cards.every(c=>c&&c.kind===cards[0].kind);
 if(!sameKind){toast('Sélection groupée refusée: toutes les cartes doivent être du même type.');return}
 if(cards.some(c=>!c||c.kind!=='unit')){toast('Seules les cartes unité peuvent être sélectionnées et jouées ensemble.');return}
 const cost=cards.reduce((sum,c)=>sum+c.cost,0);
 if(cost>avail(game.p)){toast('Énergie insuffisante pour ce groupe:'+cost+'⚡ nécessaires.');return}
 // Prévalidation complète : aucun paiement ni pose si une carte ne peut être jouée.
 const original=[...game.p.hand];const phase=game.phase;let played=0;const removed=[];
 for(const originalIndex of picks){
  if(game.phase!==phase||game.phase==='finished')break;
  const index=originalIndex-removed.filter(j=>j<originalIndex).length;
  const expected=original[originalIndex];
  if(game.p.hand[index]!==expected||!useCard('p',index))break;
  removed.push(originalIndex);played++;
 }
 clearHandSelection();haptic(played===picks.length?'confirm':'error');show();
 if(played!==picks.length)toast('Lot interrompu après'+played+'carte(s). Vérifiez la partie avant de continuer.');
}
function playSelectedCard(){if(!game||ui.pick===null)return;if(multiSelection().length>1)return playSelectedGroup();const i=ui.pick,c=C[game.p.hand[i]];if(!c){ui.pick=null;ui.cardReady=false;return show()}
 if(c.cost>avail(game.p)){haptic('error');toast('Énergie insuffisante pour jouer cette carte.');return}
 if(game.phase==='reaction'){
  if(!isInstant(c)){toast('Seules les technologies instantanées sont utilisables ici.');return}
  if(['counter','shield','draw','jam'].includes(c.effect)){playReactionCard(i);ui.cardReady=false;return}
  ui.cardReady=true;
  if(c.effect==='heal')toast('Touchez votre base blessée ou une unité alliée endommagée.');
  else if(['strike','ping'].includes(c.effect))toast('Touchez une unité ennemie à viser.');
  else if(c.effect==='boost')toast('Touchez une unité alliée à renforcer.');
  show();return;
 }
 if(['counter','shield'].includes(c.effect)){toast('Cette technologie doit être utilisée pendant une fenêtre Technologie.');return}
 if(c.kind==='unit'||c.kind==='module'||['draw','jam'].includes(c.effect)){
  if(useCard('p',i)){haptic('confirm');clearHandSelection();show()}else toast('Cette carte ne peut pas être jouée maintenant.');
  return;
 }
 ui.cardReady=true;
 if(c.effect==='heal')toast(game.p.hp>=20?'Touchez une unité endommagée : votre base est déjà à 20/20 PV.':'Touchez votre base ou une unité alliée endommagée.');
 else if(['strike','ping'].includes(c.effect))toast('Touchez une unité ennemie à cibler.');
 else if(c.effect==='boost')toast('Touchez une unité alliée à renforcer.');
 show();
}
/* — Historique temporaire de préparation de défense, distinct de la sauvegarde. Une entrée décrit l'état précédant UNE attribution (y compris une réaffectation). Toutes les mutations continuent de passer par validatedDefenseBlocks(). */
function copyDefenseBlocks(raw){
 const clean=validatedDefenseBlocks(raw);
 return Object.fromEntries(Object.entries(clean).map(([id,ids])=>[id,[...ids]]));
}
function commitDefenseAttribution(next){
 if(!game||game.phase!=='block')return false;
 const before=copyDefenseBlocks(ui.blocks),after=copyDefenseBlocks(next);
 if(JSON.stringify(before)===JSON.stringify(after))return false;
 ui.blockHistory??=[];
 if(ui.blockHistory.length>=200)ui.blockHistory.shift();
 ui.blockHistory.push(before);
 ui.blocks=after;
 return true;
}
function undoDefenseAttribution(){
 if(!game||game.phase!=='block'||!ui.blockHistory?.length)return;
 ui.blocks=copyDefenseBlocks(ui.blockHistory.pop());
 ui.blockUnit=null;
 showPreserveCombatView();
}
function clearDefenseAssignments(){
 if(!game||game.phase!=='block')return;
 ui.blocks={};ui.blockUnit=null;ui.blockHistory=[];
 showPreserveCombatView();
}
function chooseUnit(team,uid){if(!game)return;const unit=side(team).units.find(u=>u.uid===uid);if(!unit)return;
 if(['main1','main2','reaction'].includes(game.phase)&&ui.pick!==null&&ui.cardReady===true){const c=C[game.p.hand[ui.pick]];
  const wasReacting=game.phase==='reaction';
  const ok=wasReacting?(legalTech('p',c,{team,uid})?(playReactionCard(ui.pick,{team,uid}),true):false):useCard('p',ui.pick,{team,uid});
  if(game.phase!=='reaction'){
   if(ok){ui.pick=null;ui.cardReady=false;ui.unitPick=null}
   else toast(c?.effect==='heal'?'Cette unité est intacte ou ne peut être réparée.':'Cible incompatible avec cette technologie.');
   show();
  }else if(!ok)toast('Cible incompatible avec cette technologie.');
  else if(!wasReacting)show(); // Render and persist the newly opened reaction window.
  return;
 }
 if(game.phase==='select_attack'&&team==='p'){if(!canAttack(unit,game.p)){toast('Cette unité ne peut pas attaquer maintenant.');return}if(ui.attackers.includes(uid))ui.attackers=ui.attackers.filter(n=>n!==uid);else ui.attackers.push(uid);showPreserveCombatView();return}
 if(game.phase==='block'){
  if(team==='p'){
   if(unit.exhaust){toast('Une unité engagée ne peut pas bloquer.');return}
   ui.blockUnit=uid;toast('Sélectionnez maintenant l’attaquant à bloquer.');showPreserveCombatView();return
  }
  if(team==='a'){
   if(!ui.blockUnit){toast('Sélectionnez d’abord une unité alliée disponible.');return}
   const def=game.p.units.find(u=>u.uid===ui.blockUnit);if(!def){ui.blockUnit=null;return}
   const att=game.a.units.find(u=>u.uid===uid);if(!att||!game.pendingAttack.includes(uid)){toast('Choisissez un attaquant signalé.');return}
   if(!canBlock(def,att)){toast('Cette unité ne peut pas intercepter un aéronef sans Vol ou Anti-aérien.');return}
   const next=copyDefenseBlocks(ui.blocks);
   for(const key of Object.keys(next)){
    next[key]=next[key].filter(v=>v!==ui.blockUnit);
    if(!next[key].length)delete next[key];
   }
   (next[uid]??=[]).push(ui.blockUnit);
   commitDefenseAttribution(next);
   ui.blockUnit=null;showPreserveCombatView();return
  }
 }
 /* v4: terrain selection cancels any persistent hand selection. */
 clearHandSelection();
 ui.unitPick=ui.unitPick&&ui.unitPick.team===team&&ui.unitPick.uid===uid?null:{team,uid};
 haptic('tap');
 show()
}
function hitBase(){if(!game||!['main1','main2','reaction'].includes(game.phase)){toast('Le soin de la base est possible pendant une phase principale ou la fenêtre Technologie.');return}
 if(ui.pick===null){toast('Sélectionnez d’abord Nano-réparation dans votre main.');return}if(ui.cardReady!==true){toast('Appuyez d’abord sur « Utiliser » pour activer cette carte.');return}
 const c=C[game.p.hand[ui.pick]];if(c?.effect!=='heal'){toast('Sélectionnez la carte Nano-réparation.');return}
 if(c.cost>avail(game.p)){toast('Énergie insuffisante: Nano-réparation nécessite'+c.cost+'⚡.');return}
 if(game.p.hp>=20){toast('Base déjà à 20/20 PV : aucune énergie ni carte consommée.');return}
 const before=game.p.hp,phase=game.phase;
 if(phase==='reaction')playReactionCard(ui.pick,{team:'p',base:true});else if(useCard('p',ui.pick,{team:'p',base:true})){ui.pick=null;ui.cardReady=false;show()}
 toast(phase==='reaction'||game.phase==='reaction'?'Nano-réparation en attente dans la pile.':'Base'+FA[game.p.fid].short+': soin de +'+(game.p.hp-before)+'PV ('+game.p.hp+'/20).');
}

function prepareAttack(){if(!game||game.phase!=='main1')return;game.phase='select_attack';game.emptyAttackConfirmed=false;ui.attackers=[];ui.pick=null;show()}
function backFromAttack(){if(!game||game.phase!=='select_attack')return;if(ui.attackers.length){toast('Désélectionnez d’abord toutes les unités attaquantes.');return}game.phase='main1';ui.attackers=[];ui.pick=null;log('Retour à la phase principale I: aucune attaque engagée.','p');show()}
function backFromEmptyAttack(){if(!game||game.phase!=='main2'||game.emptyAttackConfirmed!==true)return;game.phase='select_attack';game.emptyAttackConfirmed=false;ui.attackers=[];ui.pick=null;log('Retour à la déclaration des attaquants après confirmation de 0 attaquant: aucun combat engagé.','p');show()}
function damageToUnit(u,amount){u.dmg+=Math.max(0,amount-(has(u,'armor')?1:0))}
function battle(attSide,attackerUIDs,blocks){const x=side(attSide),y=side(foe(attSide));const attacks=attackerUIDs.map(uid=>x.units.find(u=>u.uid===uid)).filter(Boolean);const fxLinks=[];
for(const a of attacks){const defenders=(blocks?.[a.uid]||[]);
 if(defenders.length)for(const uid of defenders)fxLinks.push({from:attSide,uid:a.uid,to:foe(attSide),target:uid,blocked:true});
 else fxLinks.push({from:attSide,uid:a.uid,to:foe(attSide),base:true,blocked:false});
}
for(const u of attacks)u.exhaust=true;let direct=0;
// Dégâts simultanés (un ou plusieurs bloqueurs possibles) ; la percée transmet le surplus.
const marks=[];for(let a of attacks){const bs=(blocks[a.uid]||[]).map(uid=>y.units.find(u=>u.uid===uid)).filter(Boolean);const power=atk(a,x);if(!bs.length){direct+=power;continue}let left=power;for(const b of bs){const remaining=Math.max(0,b.hp-b.dmg+(has(b,'armor')?1:0));const assigned=Math.min(left,remaining);marks.push({u:b,dmg:assigned});left=Math.max(0,left-assigned);marks.push({u:a,dmg:atk(b,y)})}if(has(a,'trample'))direct+=left;}
const damageMarks=[];for(const m of marks){const applied=Math.max(0,m.dmg-(has(m.u,'armor')?1:0));if(applied){const team=game.p.units.some(q=>q.uid===m.u.uid)?'p':'a';damageMarks.push({team,uid:m.u.uid,amount:applied})}damageToUnit(m.u,m.dmg)}const prevented=Math.min(direct,y.shield||0);direct-=prevented;y.shield=Math.max(0,(y.shield||0)-prevented);if(prevented)log('🛡 Bouclier de phase:'+prevented+'dégât(s) direct(s) absorbé(s).',foe(attSide));const blockedByBunkers=Math.min(direct,y.mods.filter(id=>id==='m3').length);direct=Math.max(0,direct-blockedByBunkers);y.hp=Math.max(0,y.hp-direct);removeDead();game.p.shield=0;game.a.shield=0;log(`${attSide==='p'?'Votre':'L’'} assaut : ${attacks.length} attaquant(s), ${direct} dégâts directs.`,attSide);if(attacks.length)pendingCombatFx={side:attSide,damage:direct,count:attacks.length,links:fxLinks,damageMarks,baseTarget:foe(attSide),origin:fxSnapshot};return direct}
// Ce choix concerne uniquement la confirmation de l'attaque, sans toucher aux sauvegardes de partie.
const ATTACK_CONFIRM_PREF='technologie_attack_confirmation_disabled_v12';
function isAttackConfirmationDisabled(){try{return localStorage.getItem(ATTACK_CONFIRM_PREF)==='1'}catch{return false}}
function askAttackConfirmation(force=false){
 if(!game||game.phase!=='select_attack')return;
 if(!force&&isAttackConfirmationDisabled())return playerAttack();
 const n=ui.attackers.length;
 const totalAtk=ui.attackers.reduce((sum,uid)=>{const u=game.p.units.find(x=>x.uid===uid);return sum+(u?atk(u,game.p):0)},0);
 const warning=n===0
  ? 'Aucune unité n’est sélectionnée. Voulez-vous passer le combat sans attaquer ? Vous pourrez revenir à la déclaration des attaquants depuis la phase principale II.'
  : `Vous allez confirmer votre attaque avec ${n} unité${n>1?'s':''}. L’adversaire choisira ensuite ses blocages et les technologies instantanées pourront encore modifier le résultat.`;
 const summary=`<div class="combat-summary"><span><b>${n}</b><small>attaquant${n>1?'s':''}</small></span><span><b>${totalAtk}</b><small>ATQ totale</small></span><span><b>${game.a.units.filter(u=>!u.exhaust).length}</b><small>défenseurs prêts</small></span></div>`;
 openModal(`<div class="attack-dialog" role="dialog" aria-modal="true" aria-labelledby="attackConfirmTitle" aria-describedby="attackConfirmDesc"><div class="modal-close-row">${modalCloseButtonHTML('Annuler et fermer','cancelattack')}</div><div class="kicker">VALIDATION DE L’ATTAQUE</div><h1 id="attackConfirmTitle">Confirmer l’attaque ?</h1>${summary}<p id="attackConfirmDesc" class="help">${warning}</p><label class="attack-confirm-option"><input type="checkbox" id="skipAttackConfirmation"><span>Ne plus afficher ce message</span></label><div class="row"><button class="btn" data-act="cancelattack">Annuler</button><button class="btn gold" data-act="confirmattack">⚔ Confirmer</button></div><p class="hint">Votre choix sera enregistré si vous confirmez. Réactivation possible dans Réglages.</p></div>`);
 $('modal').dataset.kind='attackConfirm';
 const first=$('modal').querySelector('[data-act="cancelattack"]');if(first)first.focus();
}
function confirmAttackDialog(){
 if($('modal').dataset.kind!=='attackConfirm'||!game||game.phase!=='select_attack')return;
 if($('skipAttackConfirmation')?.checked)localStorage.setItem(ATTACK_CONFIRM_PREF,'1');
 hideModal();haptic('confirm');playerAttack();
}

// La défense possède son propre réglage, indépendant de la confirmation des attaques.
const DEFENSE_CONFIRM_PREF='technologie_defense_confirmation_disabled_v13';
function isDefenseConfirmationDisabled(){try{return localStorage.getItem(DEFENSE_CONFIRM_PREF)==='1'}catch{return false}}
function askDefenseConfirmation(force=false){
 if(!game||game.phase!=='block')return;
 if(!force&&isDefenseConfirmationDisabled())return concludeBlock();
 const n=game.pendingAttack?.length||0;
 const assignments=Object.values(ui.blocks||{}).reduce((sum,ids)=>sum+ids.length,0);
 const blockedAttackers=Object.entries(ui.blocks||{}).filter(([uid,ids])=>Array.isArray(ids)&&ids.length>0&&(game.pendingAttack||[]).includes(Number(uid))).length;
 const unblocked=Math.max(0,n-blockedAttackers);
 const warning=assignments===0
  ? `Le Robot attaque avec ${n} unité${n>1?'s':''} et vous n’avez attribué aucun bloqueur. Voulez-vous résoudre la défense sans bloquer ?`
  : `Vous avez attribué ${assignments} blocage${assignments>1?'s':''}. Blindage, Percée et les technologies instantanées peuvent encore modifier le résultat final.`;
 const summary=`<div class="combat-summary"><span><b>${n}</b><small>attaquants</small></span><span><b>${blockedAttackers}</b><small>bloqués</small></span><span><b>${unblocked}</b><small>vers la base</small></span></div>`;
 openModal(`<div class="attack-dialog" role="dialog" aria-modal="true" aria-labelledby="defenseConfirmTitle" aria-describedby="defenseConfirmDesc"><div class="modal-close-row">${modalCloseButtonHTML('Annuler et fermer','canceldefense')}</div><div class="kicker">VALIDATION DE LA DÉFENSE</div><h1 id="defenseConfirmTitle">Valider votre défense ?</h1>${summary}<p id="defenseConfirmDesc" class="help">${warning}</p><label class="attack-confirm-option"><input type="checkbox" id="skipDefenseConfirmation"><span>Ne plus afficher ce message</span></label><div class="row"><button class="btn" data-act="canceldefense">Annuler</button><button class="btn gold" data-act="confirmdefense">🛡 Confirmer</button></div><p class="hint">Votre choix sera enregistré si vous confirmez. Réactivation possible dans Réglages.</p></div>`);
 $('modal').dataset.kind='defenseConfirm';
 const first=$('modal').querySelector('[data-act="canceldefense"]');if(first)first.focus();
}
function confirmDefenseDialog(){
 if($('modal').dataset.kind!=='defenseConfirm'||!game||game.phase!=='block')return;
 if($('skipDefenseConfirmation')?.checked)localStorage.setItem(DEFENSE_CONFIRM_PREF,'1');
 hideModal();haptic('confirm');concludeBlock();
}

function playerAttack(){if(!game||game.phase!=='select_attack')return;const a=[...ui.attackers];game.emptyAttackConfirmed=a.length===0;ui.attackers=[];
 if(!a.length){log('Vous passez le combat sans attaquant: retour à la déclaration des attaquants encore possible.','p');game.phase='main2';show();return}
 const blocks=autoBlocks('a',a,'p');beginReaction('player_attack',{attackers:a,blocks});
}

// Évaluation de la valeur stratégique d'une unité : coût, robustesse, ATQ et compétences.
function aiFactionDoctrine(fid){
 const scale=aiDifficultyProfile().decisionScale;
 const base={
  helios:{airPressure:1.0,tempo:.35},
  nyx:{aggression:1.0,trample:.85,haste:.55},
  synode:{control:1.0,reserve:.45},
  spectre:{timing:1.0,reserve:.55},
  biosyn:{endurance:1.0,regen:.8},
  nexus:{sync:1.0,board:.65}
 }[fid]||{};
 return Object.fromEntries(Object.entries(base).map(([k,v])=>[k,v*scale]));
}
function aiUnitValue(u,w){
 const c=C[u.id],remaining=Math.max(0,u.hp-u.dmg),fid=side(w).fid,d=aiFactionDoctrine(fid);
 let value=1+c.cost*.65+atk(u,side(w))*.45+remaining*.28+
  (has(u,'flying')?1.2:0)+(has(u,'armor')?1:0)+(has(u,'reach')?.5:0)+(has(u,'trample')?.5:0);
 // 2B : préserver les pièces dont la valeur dépend du plan de faction, sans changer leurs statistiques.
 if(fid==='biosyn'&&has(u,'regen'))value+=.55*d.regen;
 if(fid==='nexus'&&has(u,'sync'))value+=.5*d.sync;
 if(aiDifficultyId()!=='discovery'&&fid==='nexus'){
  const allies=side(w).units.filter(q=>q.uid!==u.uid),syncAllies=allies.filter(q=>has(q,'sync')).length;
  if(has(u,'command')&&!allies.some(q=>has(q,'command')))value+=Math.min(4,allies.length)*.7*d.sync;
  if(allies.length===2)value+=syncAllies*.65*d.sync;
 }
 if(fid==='spectre'&&(has(u,'stealth')||has(u,'jammer')))value+=.25*d.timing;
 return value;
}
// Le simulateur utilise les mêmes conventions que battle() : dégâts simultanés,
// répartition séquentielle des dégâts de l'attaquant et blindage par échange.
function aiBlockAssessment(att,defenders,attackSide,defSide){
 const x=side(attackSide),y=side(defSide),power=atk(att,x);
 let remainingPower=power,retaliation=0,loss=0;
 for(const d of defenders){
  const assigned=Math.min(remainingPower,d.hp-d.dmg+(has(d,'armor')?1:0));
  remainingPower-=assigned;
  const actual=Math.max(0,assigned-(has(d,'armor')?1:0));
  if(actual>=d.hp-d.dmg)loss+=aiUnitValue(d,defSide);
  retaliation+=Math.max(0,atk(d,y)-(has(att,'armor')?1:0));
 }
 const killsAtt=retaliation>=att.hp-att.dmg;
 const directPrevented=power-(has(att,'trample')?remainingPower:0);
 const pressure=y.hp<=9?3:y.hp<=14?2:1.12;
 const value=directPrevented*pressure+(killsAtt?aiUnitValue(att,attackSide)*1.12:retaliation*.28)-loss*1.05;
 return {value,killsAtt,prevented:directPrevented,remaining:has(att,'trample')?remainingPower:0};
}
// Robot : recherche bornée de répartitions défensives, sans accès aux cartes cachées.
function robotCombatPlan(attIDs,attSide,defSide,depth,wide){
 const x=side(attSide),y=side(defSide),attackers=x.units.filter(u=>attIDs.includes(u.uid));
 const available=y.units.filter(u=>!u.exhaust), power=attackers.reduce((n,u)=>n+atk(u,x),0);
 // Borner la combinatoire sur les grands terrains, sans limiter les actions légales.
 if(available.length>12||attackers.length>12){depth=Math.min(depth,2);wide=false;}
 const protection=(y.shield||0)+y.mods.filter(id=>id==='m3').length;
 const orders=[[...attackers].sort((a,b)=>atk(b,x)-atk(a,x))];
 if(wide)orders.push([...attackers].sort((a,b)=>available.filter(u=>canBlock(u,a)).length-available.filter(u=>canBlock(u,b)).length||atk(b,x)-atk(a,x)));
 let result=null;
 for(const order of orders){
  let states=[{blocks:{},used:new Set(),prevented:0,value:0}];
  for(const att of order){
   const next=[];
   for(const state of states){
    const candidates=available.filter(u=>!state.used.has(u.uid)&&canBlock(u,att));
    const ranked=[...candidates].sort((a,b)=>aiBlockAssessment(att,[b],attSide,defSide).value-aiBlockAssessment(att,[a],attSide,defSide).value);
    const pool=ranked.slice(0,wide?7:5), groups=[[],...candidates.map(u=>[u])];
    if(depth>=2)for(const a of pool)for(const b of pool)if(a!==b)groups.push([a,b]);
    if(depth>=3)for(const a of pool)for(const b of pool)for(const c of pool)if(a!==b&&a!==c&&b!==c)groups.push([a,b,c]);
    for(const group of groups){
     const r=group.length?aiBlockAssessment(att,group,attSide,defSide):{value:0,prevented:0};
     const prevented=state.prevented+r.prevented,value=state.value+r.value-Math.max(0,group.length-1)*.18;
     // Les états qui préviennent une défaite immédiate priment sur les échanges.
     const priority=value+(power-protection>=y.hp?prevented*3:0);
     next.push({blocks:group.length?{...state.blocks,[att.uid]:group.map(u=>u.uid)}:state.blocks,used:new Set([...state.used,...group.map(u=>u.uid)]),prevented,value,priority});
    }
   }
   next.sort((a,b)=>b.priority-a.priority);states=next.slice(0,wide?5:2);
  }
  for(const st of states){const lethal=power-st.prevented-protection>=y.hp;const score=st.value-(lethal?10000:0);if(!result||score>result.score)result={...st,score};}
 }
 return result?.blocks||{};
}
function strategicAiBlocks(attIDs,attSide){
 const p=aiDifficultyProfile();return robotCombatPlan(attIDs,attSide,'a',p.blockDepth,aiDifficultyId()==='expert');
}
function autoBlocks(defSide,attIDs,atkSide){
 if(defSide==='a')return strategicAiBlocks(attIDs,atkSide);
 const x=side(defSide),y=side(atkSide),used=new Set(),bs={};
 const attackers=y.units.filter(u=>attIDs.includes(u.uid)).sort((a,b)=>atk(b,y)-atk(a,y)||a.uid-b.uid);
 let incoming=attackers.reduce((n,a)=>n+atk(a,y),0);
 for(const a of attackers){
  const options=x.units.filter(d=>!used.has(d.uid)&&canBlock(d,a));
  let best=null;
  const emergency=incoming>=x.hp+(x.shield||0);
  const consider=group=>{
   const r=aiBlockAssessment(a,group,atkSide,defSide);
   const score=r.value+(emergency?r.prevented*4:0)-(group.length-1)*.18;
   if(!best||(emergency&&r.prevented!==best.r.prevented?r.prevented>best.r.prevented:emergency&&r.killsAtt===best.r.killsAtt&&group.length!==best.group.length?group.length<best.group.length:score>best.score))best={group,r,score};
  };
  // Bounded search: singles, ordered pairs and ordered triples.
  for(const d of options)consider([d]);
  for(const d of options)for(const e of options)if(d!==e){
   consider([d,e]);
   for(const f of options)if(f!==d&&f!==e)consider([d,e,f]);
  }
  if(best&&(best.score>.45||emergency&&best.r.prevented>0)){
   bs[a.uid]=best.group.map(d=>d.uid);
   best.group.forEach(d=>used.add(d.uid));
   incoming-=best.r.prevented;
  }
 }
 return bs;
}
function robotBaselineAttackers(){
 const a=game.a,p=game.p,ready=a.units.filter(u=>canAttack(u,a));
 if(!ready.length)return [];
 const totalPower=ready.reduce((s,u)=>s+atk(u,a),0);
 const canLethal=totalPower>=p.hp&&p.units.filter(u=>!u.exhaust).length===0;
 if(canLethal)return ready.map(u=>u.uid);
 const playerThreat=p.units.reduce((s,u)=>s+atk(u,p),0);
 const profile=aiDifficultyProfile();
 const criticalDefense=a.hp<=playerThreat+(aiDifficultyId()==='expert'?3:2);
 const chosen=[];
 for(const u of ready){
  const power=atk(u,a),possible=p.units.filter(d=>!d.exhaust&&canBlock(d,u));
  if(!possible.length){chosen.push(u.uid);continue}
  // Expert Hélios : préserver les unités lourdes (coût >= 5) lorsque plusieurs
  // bloqueurs légaux existent, en évaluant le trade le plus défavorable.
  // Aucun accès à la main adverse ni changement de statistiques.
  const worst=[...possible].sort((v,w)=>{
   if(aiDifficultyId()!=='expert'||a.fid!=='helios'||C[u.id].cost<5||possible.length<2)
    return aiUnitValue(v,'p')-aiUnitValue(w,'p');
   const net=(b)=>{
    const enemyDamage=Math.max(0,atk(b,p)-(has(u,'armor')?1:0));
    const myDamage=Math.max(0,power-(has(b,'armor')?1:0));
    return (myDamage>=b.hp-b.dmg?aiUnitValue(b,'p')*.8:0)
      -(enemyDamage>=u.hp-u.dmg?aiUnitValue(u,'a')*.8:0);
   };
   return net(v)-net(w);
  })[0];
  const enemyDamage=Math.max(0,atk(worst,p)-(has(u,'armor')?1:0));
  const myDamage=Math.max(0,power-(has(worst,'armor')?1:0));
  const iDie=enemyDamage>=u.hp-u.dmg,enemyDies=myDamage>=worst.hp-worst.dmg;
  let trade=power*.3+(enemyDies?aiUnitValue(worst,'p')*.8:0)-(iDie?aiUnitValue(u,'a')*.8:0);
  const doctrine=aiFactionDoctrine(a.fid);
  // 2B : doctrine d'attaque. Elle ajuste la décision, jamais les caractéristiques de la carte.
  if(a.fid==='nyx'){trade+=(has(u,'haste')?.28:0)+(has(u,'trample')?.42:0)*doctrine.aggression;}
  if(a.fid==='helios'&&has(u,'flying')&&possible.length<=1)trade+=.32*doctrine.airPressure;
  if(a.fid==='biosyn'&&has(u,'regen')&&a.hp<16&&!enemyDies)trade-=.65*doctrine.endurance;
  if(a.fid==='nexus'&&has(u,'sync')&&a.units.length>=3&&!enemyDies)trade-=.45*doctrine.sync;
  if(a.fid==='spectre'&&has(u,'stealth')&&possible.length===1&&!enemyDies)trade-=.2*doctrine.timing;
  // Éviter d'offrir une unité précieuse contre un défenseur peu coûteux.
  if(trade>aiDifficultyProfile().tradeThreshold||enemyDies&&!iDie)chosen.push(u.uid);
 }
 // Si la base risque une défaite au tour suivant, garder au moins un bon intercepteur.
 if(criticalDefense&&chosen.length===ready.length&&ready.length>1&&aiDifficultyId()!=='discovery'){
  const best=[...ready].filter(u=>p.units.some(v=>canBlock(u,v)))
   .sort((u,v)=>aiUnitValue(v,'a')-aiUnitValue(u,'a'))[0];
  if(best)chosen.splice(chosen.indexOf(best.uid),1);
 }
 return chosen;
}
// Comparer plusieurs offensives légales sur le plateau visible, sans muter la partie.
function aiChooseAttackers(){
 const baseline=robotBaselineAttackers(),a=game.a,p=game.p,level=aiDifficultyId();
 if(level==='discovery')return baseline;
 const ready=a.units.filter(u=>canAttack(u,a));if(!ready.length)return [];
 const all=ready.map(u=>u.uid), doctrine=aiFactionDoctrine(a.fid), expert=level==='expert';
 const candidates=[[],baseline,all,ready.filter(u=>!p.units.some(v=>canBlock(v,u))).map(u=>u.uid)];
 const shortlist=[...ready].sort((u,v)=>aiUnitValue(v,'a')-aiUnitValue(u,'a')).slice(0,expert?7:4);
 for(const u of shortlist){candidates.push([u.uid],all.filter(id=>id!==u.uid));if(!baseline.includes(u.uid))candidates.push([...baseline,u.uid]);}
 const seen=new Set();let best=[],bestScore=-Infinity;
 const threat=p.units.reduce((n,u)=>n+atk(u,p),0);
 for(const ids of candidates){const key=[...ids].sort((u,v)=>u-v).join(',');if(seen.has(key))continue;seen.add(key);
  // Modèle de réponse adverse, non lecture de sa main; profondeur bornée.
  const blocks=robotCombatPlan(ids,'a','p',expert?2:1,false);
  let direct=0,net=0;const dead=new Set(),enemyDead=new Set();
  for(const u of ready.filter(q=>ids.includes(q.uid))){let left=atk(u,a),ret=0;const bs=(blocks[u.uid]||[]).map(id=>p.units.find(q=>q.uid===id)).filter(Boolean);
   for(const b of bs){const assigned=Math.min(left,b.hp-b.dmg+(has(b,'armor')?1:0));left-=assigned;if(Math.max(0,assigned-(has(b,'armor')?1:0))>=b.hp-b.dmg){enemyDead.add(b.uid);net+=aiUnitValue(b,'p');}ret+=Math.max(0,atk(b,p)-(has(u,'armor')?1:0));}
   if(!bs.length||has(u,'trample'))direct+=left;
   if(ret>=u.hp-u.dmg){dead.add(u.uid);net-=aiUnitValue(u,'a');}
  }
  direct=Math.max(0,direct-(p.shield||0)-p.mods.filter(id=>id==='m3').length);
  const survivors=p.units.filter(u=>!enemyDead.has(u.uid));
  const guards=a.units.filter(u=>!u.exhaust&&!ids.includes(u.uid)&&!dead.has(u.uid));
  // Estimation conservatrice du prochain tour : un défenseur ne couvre qu'une menace.
  const used=new Set();let incoming=0;
  for(const u of [...survivors].sort((v,w)=>atk(w,p)-atk(v,p))){const g=guards.find(v=>!used.has(v.uid)&&canBlock(v,u));if(g){used.add(g.uid);if(has(u,'trample'))incoming+=Math.max(0,atk(u,p)-(g.hp-g.dmg+(has(g,'armor')?1:0)));}else incoming+=atk(u,p);}
  incoming=Math.max(0,incoming-a.mods.filter(id=>id==='m3').length);
  const pressure=a.fid==='nyx'?.22*doctrine.aggression:a.fid==='helios'?.12*doctrine.airPressure:a.fid==='spectre'?.1*doctrine.timing:0;
  const caution=a.fid==='biosyn'||a.fid==='nexus'?1.15:1;
  const score=direct>=p.hp?10000+net:direct*(1.15+pressure)+net*.85-incoming*(a.hp<=threat+3?1.15:.32)*caution-(incoming>=a.hp?12:0)-ids.length*.035;
  if(score>bestScore){bestScore=score;best=ids;}
 }
 return best;
}
function startTurn(w){window.__turnOwner=w;const __now=performance.now();let __cueDelay=0;if(w==='a'){window.TechnologieAudio?.play?.('tour_adversaire');window.__lastEnemyTurnCueAt=__now;}else if(w==='p'){const __since=__now-(window.__lastEnemyTurnCueAt||-1e9);__cueDelay=__since<420?420-__since:0;window.__lastEnemyTurnCueAt=-1e9;setTimeout(()=>window.TechnologieAudio?.play?.('tour_joueur'),__cueDelay);}let x=side(w);if(w==='p')game.emptyAttackConfirmed=false;const secondSeatCarryV2D=(w==='a'&&x.turns===1&&game.secondSeatBonusV2527===true&&x.gold>0)?1:0;x.turns++;const previousCapacity=refillTurnGold(x);if(w==='a')game.secondSeatCarryActiveV2D=false;if(w==='a'&&x.turns===1&&game.secondSeatBonusV2527===true){x.gold+=1;log('Compensation du second joueur: +1 ⚡ ponctuelle, sans augmenter la capacité permanente.','a')}if(w==='a'&&x.turns===2&&secondSeatCarryV2D){x.gold+=1;game.secondSeatCarryActiveV2D=true;log('Compensation du second joueur: 1 ⚡ inutilisée au premier tour est reportée une seule fois.','a')}for(let u of x.units){u.exhaust=false;u.bonus=0;u.dmg=0}const baseRegen=Math.min(2,x.units.filter(u=>has(u,'regen')).length);x.hp=Math.min(20,x.hp+x.mods.filter(m=>m==='m2').length+baseRegen);if(baseRegen)log('Régénération: +'+baseRegen+'PV potentiels à la base'+FA[x.fid].short+'.',w);if(!(game.turn===1&&w==='p'))draw(x);game.phase=w==='p'?'main1':'ai';log('Tour'+game.turn+''+(w==='p'?'joueur':'Robot')+': capacité'+previousCapacity+'→'+x.goldMax+'⚡. Réserve rechargée à'+x.gold+' / '+x.goldMax+'.',w);endCheck()}

function cleanTurn(){for(const x of [game.p,game.a])for(const u of x.units){if(u.bonus){const before=atk(u,x);u.bonus=0;const after=atk(u,x);log('Fin du tour: bonus temporaire de'+C[u.id].name+'expiré (ATQ'+before+'→'+after+').',x===game.p?'p':'a')}u.dmg=0;u.bonus=0}}

/* Fin de tour volontaire : ne raccourcit pas les combats déjà engagés ni les effets en pile. Cette action est disponible uniquement pendant le tour du joueur. */
let quickEndTurnSnapshot=null;
function canQuickEndPlayerTurn(){
 if(!game||game.phase==='finished'||game.winner)return false;
 if(['main1','select_attack','main2'].includes(game.phase))return true;
 return game.phase==='reaction'&&['player_main','player_attack'].includes(game.reaction?.after);
}
function askQuickEndTurn(){
 if(!canQuickEndPlayerTurn())return toast('La fin du tour n’est disponible que pendant votre tour.');
 const phase=game.phase,react=game.reaction?.after;
 const committed=phase==='reaction'&&react==='player_attack';
 const count=(game.stack||[]).length;
 const selected=phase==='select_attack'?(ui.attackers||[]).length:0;
 let desc;
 if(committed){
  desc='Votre attaque est déjà engagée: les technologies et les effets en attente seront résolus, puis le combat sera calculé normalement avant la fin du tour.';
 }else if(phase==='reaction'){
  desc='Les'+count+'effet(s) en attente seront résolus dans l’ordre de la pile (dernier joué, premier résolu). Vous renoncez aux activations de technologies supplémentaires et aux actions restantes de votre tour.';
 }else if(phase==='select_attack'){
  desc=(selected?'Les'+selected+'attaquant(s) sélectionné(s) seront désélectionnés.':'')+'Vous passerez le combat avec zéro attaquant: aucune attaque ne sera lancée.';
 }else if(phase==='main1'){
  desc='Vous passerez la phase d’attaque avec zéro attaquant et renoncerez à vos autres actions de ce tour.';
 }else{
  desc='Vous renoncez aux actions encore possibles pendant la seconde phase principale.';
 }
 quickEndTurnSnapshot={turn:game.turn,phase:game.phase,playerTurns:game.p.turns,after:react||null};
 openModal(`<div class="attack-dialog" role="dialog" aria-modal="true" aria-labelledby="quickEndTitle" aria-describedby="quickEndDesc"><div class="modal-close-row">${modalCloseButtonHTML('Annuler et fermer','cancelquickend')}</div><div class="kicker">RACCOURCI DE FIN DE TOUR</div><h1 id="quickEndTitle">Terminer mon tour ?</h1><p id="quickEndDesc" class="help">${escape(desc)}</p><p class="help">Après confirmation, le tour du Robot commencera si la partie continue. Les calculs de combat, effets obligatoires et règles d’énergie restent inchangés.</p><div class="row"><button type="button" class="btn" data-act="cancelquickend">Continuer à jouer</button><button type="button" class="btn gold" data-act="confirmquickend">⏭ Confirmer la fin du tour</button></div></div>`);
 $('modal').dataset.kind='quickEndTurn';
 $('modal').querySelector('[data-act="cancelquickend"]')?.focus();
}
function confirmQuickEndTurn(){
 const snap=quickEndTurnSnapshot;
 if($('modal')?.dataset.kind!=='quickEndTurn'||!snap||!canQuickEndPlayerTurn())return;
 if(game.turn!==snap.turn||game.p.turns!==snap.playerTurns||game.phase!==snap.phase||
    (game.phase==='reaction'&&game.reaction?.after!==snap.after)){
   quickEndTurnSnapshot=null;hideModal();toast('La phase a changé: fin du tour annulée.');return;
 }
 quickEndTurnSnapshot=null;hideModal();haptic('confirm');
 // Les effets déjà préparés sont résolus par la procédure normale avant de quitter le tour.
 if(game.phase==='reaction')resolveReaction();
 if(!game||game.phase==='finished'||game.p.turns!==snap.playerTurns)return;
 if(game.phase==='main1'||game.phase==='select_attack'){
  // Un combat non confirmé n’est jamais déclenché automatiquement.
  game.phase='select_attack';game.emptyAttackConfirmed=false;
  ui.attackers=[];ui.pick=null;ui.cardReady=false;ui.unitPick=null;
  playerAttack(); // Flux officiel « zéro attaquant » → principale II.
 }
 if(game.phase==='main2')playerEnd();
}

function playerEnd(){if(!game||game.phase!=='main2')return;cleanTurn();ui.pick=null;game.turn++;game.aiStage='pre';startTurn('a');if(game.phase==='finished'){show();return}suppressOpponentTurnNotice=false;aiContinue();show();if(game.phase!=='finished'&&!suppressOpponentTurnNotice)showTurnNotice('a')}
function aiContinue(){if(!game||game.phase==='finished')return;game.phase='ai';aiMain();if(game.phase==='reaction'||endCheck())return;
 if(game.aiStage==='pre'){
  game.pendingAttack=aiChooseAttackers();ui.blocks={};ui.blockUnit=null;ui.blockHistory=[];
  const readyDefense=game.a.units.filter(u=>canAttack(u,game.a)&&!game.pendingAttack.includes(u.uid)).length;
  log('Le Robot engage '+game.pendingAttack.length+' unité(s) et conserve '+readyDefense+' unité(s) prêtes en défense.','a');
  if(game.pendingAttack.length===0){
   log('Aucune attaque adverse: la phase de défense est passée automatiquement.','a');
   game.pendingAttack=[];game.aiStage='post';game.phase='ai';suppressOpponentTurnNotice=true;aiContinue();showAiPassNotice();return;
  }
  game.aiStage='defense';game.phase='block';
 }
 else if(game.aiStage==='post'){game.aiStage=null;cleanTurn();startTurn('p');if(game.phase!=='finished'&&!suppressOpponentTurnNotice)showTurnNotice('p')}
}
function aiTurn(){if(!game)return;game.aiStage='pre';startTurn('a');aiContinue()}
// Sélection des cartes : évaluer les cibles et les synergies, plutôt que jouer
// systématiquement la carte la plus chère. L'IA n'utilise que les informations visibles.
function aiCardOption(index){
 const a=game.a,p=game.p,c=C[a.hand[index]];
 if(!c||c.cost>avail(a)||['counter','shield'].includes(c.effect))return null;
 let target=null,score=0;
 const board=a.units.length,enemy=p.units.length,energy=avail(a),pre=game.aiStage==='pre',fid=a.fid,d=aiFactionDoctrine(fid);
 if(c.kind==='unit'){
  score=4.3+c.atk*.42+c.hp*.22+c.cost*.16;
  if(c.ability?.includes('flying'))score+=p.units.some(u=>has(u,'flying')||has(u,'reach'))?.4:1.3;
  if(c.ability?.includes('armor'))score+=enemy?1.15:.45;
  if(c.ability?.includes('haste'))score+=pre?1.65:.35;
  if(c.ability?.includes('reach')&&p.units.some(u=>has(u,'flying')))score+=1.65;
  if(c.ability?.includes('detect')&&p.units.some(u=>has(u,'stealth')))score+=2;
  if(c.ability?.includes('stealth'))score+=p.units.some(u=>u.atk>=3||has(u,'detect'))?.4:1.8;
  if(c.ability?.includes('command'))score+=Math.min(5,board)*.72;
  if(c.ability?.includes('medic'))score+=Math.min(2,20-a.hp)*.75;
  if(c.ability?.includes('jammer'))score+=p.units.filter(u=>!u.exhaust).length>0?1.5:0;
  if(c.ability?.includes('replicate'))score+=1.5;
  if(c.ability?.includes('sync')){
   score+=Math.min(2,board)*.35;
   // NEXUS : le troisième corps est un vrai seuil stratégique, pas un simple bonus linéaire.
   if(fid==='nexus'&&board===2)score+=2.15*d.sync;
   else if(fid==='nexus'&&board>=3)score+=.65*d.sync;
  }
  if(c.ability?.includes('regen')){
   score+=a.hp<17?1.0:.2;
   // BIOSYN : valoriser la récupération future tant que le plafond de deux régénérants n'est pas atteint.
   if(fid==='biosyn'){const active=a.units.filter(u=>has(u,'regen')).length;if(active<2)score+=(a.hp<20?1.35:.65)*d.regen;}
  }
  // HÉLIOS : convertir sa mobilité en pression seulement quand l'adversaire intercepte mal les airs.
  if(fid==='helios'&&c.ability?.includes('flying')){const aa=p.units.filter(u=>has(u,'flying')||has(u,'reach')).length;score+=(aa===0?1.15:aa===1?.55:0)*d.airPressure;}
  // FERRIQUE : ses cartes de tempo doivent être jouées avant l'attaque, sans rendre l'IA suicidaire.
  if(fid==='nyx'&&pre&&c.ability?.includes('haste'))score+=.75*d.aggression;
  if(fid==='nyx'&&c.ability?.includes('trample')&&enemy)score+=.65*d.trample;
  // SPECTRE : Sabotage vaut surtout avant le combat et contre une vraie cible prête.
  if(fid==='spectre'&&c.ability?.includes('jammer')){const threats=p.units.filter(u=>!u.exhaust&&atk(u,p)>=3).length;score+=pre&&threats?Math.min(1.4,threats*.55)*d.timing:-.35;}
  // ASTRA : ne pas payer une réponse spécialisée en l'absence de la menace correspondante.
  if(fid==='synode'&&c.ability?.includes('detect')&&!p.units.some(u=>has(u,'stealth')))score-=.55*d.control;
  if(board===0)score+=1.7;
  if(a.hp<=p.units.reduce((sum,u)=>sum+atk(u,p),0)+2)score+=1.3;
 }
 else if(c.kind==='module'){
  const count=a.mods.filter(id=>id===c.id).length;
  if(c.id==='m1')score=3.3+Math.min(board,5)*.85-count*.6;
  else if(c.id==='m2')score=2.1+Math.min(5,20-a.hp)*.55-count*.8;
  else score=2.7+Math.min(enemy,5)*.6+(p.units.some(u=>has(u,'flying'))?1:0)-count*.9;
  if(count>=3)score-=3;
 }
 else if(c.effect==='draw'){
  if(a.deck.length<2)return null;
  score=a.hand.length<=2?8:a.hand.length<=4?5.8:a.hand.length>=7?1.8:3.3;
 }
 else if(c.effect==='heal'){
  const wounded=[...a.units].filter(u=>u.dmg>0).sort((u,v)=>aiUnitValue(v,'a')-aiUnitValue(u,'a'));
  if(a.hp<=15){target={team:'a',base:true};score=4.3+Math.min(4,20-a.hp)*.75+(a.hp<=6?4:0)}
  else if(wounded.length){target={team:'a',uid:wounded[0].uid};score=3+Math.min(4,wounded[0].dmg)*.85}
  else if(a.hp<20&&a.hp<=18){target={team:'a',base:true};score=3.2}
  else return null;
 }
 else if(['strike','ping'].includes(c.effect)){
  if(!enemy)return null;
  const damage=directTechDamage(c);
  const best=[...p.units].map(u=>{
    const dealt=damage;
    return{u,value:(dealt>=u.hp-u.dmg?aiUnitValue(u,'p')*.85+4:dealt*.6+atk(u,p)*.22)};
  }).sort((v,w)=>w.value-v.value)[0];
  target={team:'p',uid:best.u.uid};score=2.5+best.value;
 }
 else if(c.effect==='boost'){
  const candidates=a.units.filter(u=>pre?canAttack(u,a):false);
  if(!candidates.length)return null;
  const best=[...candidates].sort((u,v)=>atk(v,a)-atk(u,a))[0];
  target={team:'a',uid:best.uid};score=3.2+(p.units.length===0?2:.5);
 }
 else if(c.effect==='jam'){
  const available=p.units.filter(u=>!u.exhaust).length;
  if(!pre||available===0||available===1&&(aiDifficultyId()==='discovery'||a.units.filter(u=>canAttack(u,a)).reduce((n,u)=>n+atk(u,a),0)<p.hp+(p.shield||0)+p.mods.filter(id=>id==='m3').length))return null;
  score=2.6+available*.95;
 }
 else return null;
 // Réponse au plateau visible : différencier les doctrines sans modifier les cartes.
 if(aiDifficultyId()!=='discovery'){
  const air=p.units.filter(u=>has(u,'flying')).length, stealth=p.units.filter(u=>has(u,'stealth')).length;
  const airGuards=a.units.filter(u=>has(u,'flying')||has(u,'reach')).length;
  const detectGuards=a.units.filter(u=>has(u,'detect')||has(u,'stealth')||u.atk>=3).length;
  const danger=p.units.reduce((n,u)=>n+atk(u,p),0)>=a.hp;
  if(c.kind==='unit'){
   if(air>airGuards&&(c.ability?.includes('reach')||c.ability?.includes('flying')))score+=fid==='synode'?1.45:.8;
   if(stealth>detectGuards&&(c.ability?.includes('detect')||c.ability?.includes('stealth')||c.atk>=3))score+=fid==='synode'?1.3:.65;
   if(fid==='nexus'){
    const syncCount=a.units.filter(u=>has(u,'sync')).length;
    const bodies=c.ability?.includes('replicate')?2:1;
    if(board<3){score+=(1.2+Math.min(3-board,bodies)*.9+syncCount*.7)*d.sync;
     if(board+bodies>=3)score+=syncCount*.8*d.sync;
     if(c.cost<=2)score+=.6*d.sync;
    }
    if(c.ability?.includes('command')&&!a.units.some(u=>has(u,'command')))score+=Math.min(5,board)*.55*d.sync;
    if(c.ability?.includes('replicate')&&board>=3)score+=.55*d.sync;
   }
   if(fid==='spectre'){
    const ready=a.units.filter(u=>canAttack(u,a));
    const defenders=p.units.filter(u=>!u.exhaust);
    if(c.ability?.includes('stealth')){
     const blockers=defenders.filter(u=>canBlock(u,{id:c.id,atk:c.atk}));
     score+=(blockers.length===0?1.35:blockers.length===1?.4:0)*d.timing;
     if(board<2&&c.cost<=2)score+=.55*d.timing;
    }
    if(c.ability?.includes('jammer')){
     const target=[...defenders].sort((u,v)=>atk(v,p)-atk(u,p))[0];
     const opens=target?ready.filter(u=>canBlock(target,u)&&!defenders.some(v=>v!==target&&canBlock(v,u))).reduce((n,u)=>n+atk(u,a),0):0;
     score+=pre?Math.min(3,opens*.65)*d.timing:-.7*d.timing;
    }
   }
   if(fid==='biosyn'&&danger&&c.ability?.includes('medic'))score+=Math.min(2,20-a.hp)*.8*d.endurance;
  }
  if(c.effect==='jam'&&pre&&p.units.some(u=>!u.exhaust)){
   const readyPower=a.units.filter(u=>canAttack(u,a)).reduce((n,u)=>n+atk(u,a),0);
   score+=readyPower>=p.hp+(p.shield||0)+p.mods.filter(id=>id==='m3').length?5:readyPower*.18;
  }
  if(c.effect==='boost'&&target){const u=a.units.find(q=>q.uid===target.uid);if(u&&!p.units.some(v=>canBlock(v,u)))score+=atk(u,a)+3>=p.hp+(p.shield||0)+p.mods.filter(id=>id==='m3').length?6:1;}
  if(c.effect==='heal'&&target?.base&&danger)score+=2;
 }
 // Une petite préférence pour les cartes économes et la défense d'urgence.
 score+=Math.min(1.5,c.cost?1/c.cost:1)*.12;
 // Garder un contre en main si la situation ne réclame pas une action immédiate.
 if((a.hand.includes('t7')||aiDifficultyId()!=='discovery'&&a.hand.includes('t6'))&&c.cost>0&&energy-c.cost<2&&enemy>0&&a.hp>8&&board>0&&score<6.4)score-=2.8*((aiDifficultyId()==='expert'&&a.fid==='spectre')?.5:aiDifficultyProfile().reserveScale);
 return {i:index,score,target};
}
function aiMain(){
 const a=game.a,profile=aiDifficultyProfile();
 for(let n=0;n<profile.maxPlays;n++){
  const options=a.hand.map((_,i)=>aiCardOption(i)).filter(Boolean).sort((u,v)=>v.score-u.score||u.i-v.i);
  if(!options.length||options[0].score<profile.playThreshold)break;
  let played=false;
  for(const option of options){if(useCard('a',option.i,option.target)){played=true;break}}
  if(game.phase==='reaction'||endCheck())return;
  if(!played)break;
 }
}
function concludeBlock(){if(!game||game.phase!=='block')return;const legal=validatedDefenseBlocks(ui.blocks)
 const attacks=[...(game.pendingAttack||[])];ui.blockUnit=null;
 if(attacks.length){beginReaction('ai_combat',{attackers:attacks,blocks:legal});return}
 game.pendingAttack=[];ui.blocks={};game.aiStage='post';aiContinue();show();
}

function autoBlockPlayer(){
 if(!game||game.phase!=='block')return;
 const automatic=copyDefenseBlocks(autoBlocks('p',game.pendingAttack,'a'));
 ui.blocks={};ui.blockUnit=null;ui.blockHistory=[];
 // Construire le résultat de la défense automatique progressivement :
 // Annuler revient sur une attribution à chaque clic, jamais sur une phase résolue.
 for(const [attacker,defenders] of Object.entries(automatic)){
  for(const uid of defenders){
   const next=copyDefenseBlocks(ui.blocks);
   (next[attacker]??=[]).push(uid);
   commitDefenseAttribution(next);
  }
 }
 showPreserveCombatView();
 if(!Object.keys(automatic).length){
  const attackers=game.a.units.filter(u=>game.pendingAttack.includes(u.uid));
  const legal=game.p.units.some(d=>attackers.some(a=>canBlock(d,a)));
  toast(legal?'Aucun blocage automatique conseillé: vous pouvez choisir manuellement.':'Aucun blocage légal disponible pour cette attaque.');
 }
}
function mulligan(){if(!game||game.turn!==1||game.phase!=='main1'||game.p.units.length||game.p.mods.length||game.p.gold!==1)return toast('Le changement de main n’est possible qu’au début de la partie.');const x=game.p;x.deck=shuffle([...x.deck,...x.hand]);x.hand=[];draw(x,7);const cardsLost=(game.mulligans||0)+1;game.mulligans=cardsLost;for(let i=0;i<Math.min(cardsLost,6);i++){const expensive=x.hand.findIndex(q=>C[q].cost>=5);x.deck.push(x.hand.splice(expensive>=0?expensive:x.hand.length-1,1)[0])}x.deck=shuffle(x.deck);log('Nouvelle main:'+x.hand.length+'cartes.');show()}
/* : différer la construction des data URI des illustrations non visibles. */
function embeddedMediaNode(prefix,id){
 if(!prefix||!id)return null;
 return document.getElementById(`${prefix}-${id}`)||document.getElementById(prefix+id);
}
function artwork(c,detail=false){
 const id=c?.id;if(!id)return null;
 const full=embeddedMediaNode(detail?'full':'thumb',id);
 const fallback=detail?embeddedMediaNode('thumb',id):null;
 if(!full&&!fallback)return null;
 return `<img class="${detail?'photo-game-full':'photo-game'}" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" data-art-id="${escape(id)}" data-art-detail="${detail?'1':'0'}" alt="Illustration de ${escape(c.name)}" loading="lazy" decoding="async">`;
}
function decodeVisibleArt(el){
 if(!el||!el.isConnected||!el.hasAttribute('data-art-id'))return;
 const id=el.dataset.artId,detail=el.dataset.artDetail==='1';
 const preferred=embeddedMediaNode(detail?'full':'thumb',id);
 const fallback=!detail?embeddedMediaNode('full',id):null;
 const source=preferred||fallback;
 if(!source)return;
 const url=source.dataset.src||('data:image/webp;base64,'+(source.textContent||'').trim());if(!url)return;
 el.onerror=()=>{
  el.onerror=null;
  if(!fallback||fallback===source)return;
  const backup=fallback.dataset.src||('data:image/webp;base64,'+(fallback.textContent||'').trim());
  if(backup)el.setAttribute('src',backup);
 };
 el.setAttribute('src',url);
 el.removeAttribute('data-art-id');el.removeAttribute('data-art-detail');
}
const visibleArtObserver=typeof IntersectionObserver==='function'?new IntersectionObserver((entries,observer)=>{
 for(const item of entries){if(item.isIntersecting){observer.unobserve(item.target);decodeVisibleArt(item.target)}}
},{rootMargin:'300px 120px 300px 120px'}):null;
const ART_FALLBACK_DELAY_MS=600;
function scheduleArtFallback(img){
 setTimeout(()=>{
  if(!img?.isConnected||!img.hasAttribute('data-art-id'))return;
  visibleArtObserver?.unobserve(img);
  decodeVisibleArt(img);
 },ART_FALLBACK_DELAY_MS);
}
function observeCardArt(node){
 if(!node||node.nodeType!==1)return;
 const imgs=[];if(node.matches?.('img[data-art-id]'))imgs.push(node);
 if(node.querySelectorAll)imgs.push(...node.querySelectorAll('img[data-art-id]'));
 for(const img of imgs){
  if(img.dataset.artQueued)continue;
  img.dataset.artQueued='1';
  if(visibleArtObserver){
   visibleArtObserver.observe(img);
   scheduleArtFallback(img);
  }else{
   decodeVisibleArt(img);
  }
 }
}
const artworkMutation=new MutationObserver(records=>{
 for(const record of records)for(const added of record.addedNodes)observeCardArt(added);
});
for(const id of ['game','modal']){const area=document.getElementById(id);if(area)artworkMutation.observe(area,{childList:true,subtree:true})}
function art(c){const illustration=artwork(c);if(illustration)return illustration;const f=FA[c.f]||{color:'#e9ba6d',dark:'#503919'};const color=f.color, bg=f.dark,s=c.shape;let drawing='';if(s==='ship'){drawing=`<path d="M10 89 74 75 96 30 110 17 125 30 146 75 211 89 146 104 125 97 109 122 95 97 75 105Z" fill="#243345" stroke="${color}" stroke-width="3"/><path d="M97 34H124L128 92 110 111 92 92Z" fill="${color}" opacity=".55"/><path d="M22 89H83M137 89H199M109 28V108" stroke="#daf8ff" stroke-width="2"/><circle cx="110" cy="64" r="9" fill="#dfffff"/>`}
else if(s==='dragon'){drawing=`<path d="M108 39 89 23 77 45 31 34 49 72 10 90 68 84 87 116 109 95 135 118 153 83 210 90 171 71 190 33 144 48 131 23Z" fill="#273546" stroke="${color}" stroke-width="3"/><path d="M92 51 102 38 123 47 135 75 120 95 100 90 87 70Z" fill="${color}" opacity=".65"/><path d="M105 49 109 57 122 54" stroke="#edffff" stroke-width="4"/><path d="M53 54 78 72 96 78M167 54 145 73 125 80" stroke="${color}" stroke-width="3"/>`}
else if(s==='beast'){drawing=`<path d="M34 106 60 62 81 73 94 31 111 46 136 29 147 71 170 60 192 107 159 104 144 125 117 102 94 126 76 104Z" fill="#243547" stroke="${color}" stroke-width="4"/><path d="M91 72 132 72 118 90 103 91Z" fill="${color}"/><circle cx="100" cy="77" r="4" fill="white"/><circle cx="123" cy="77" r="4" fill="white"/>`}
else if(s==='submarine'){drawing=`<path d="M16 98Q66 133 155 110L201 97 169 90 151 62 132 62 123 76 83 76 75 88Z" fill="#1c3343" stroke="${color}" stroke-width="4"/><path d="M104 78V47H135V77M115 48V32" stroke="${color}" stroke-width="5"/><circle cx="61" cy="101" r="6" fill="${color}"/><path d="M15 115H205" stroke="${color}" opacity=".3" stroke-width="2"/>`}
else if(s==='naval'){drawing=`<path d="M15 99H201L177 122H47Z" fill="#213949" stroke="${color}" stroke-width="4"/><path d="M67 98V56H145V98M88 56V30H123V56" fill="#273b4c" stroke="${color}" stroke-width="3"/><path d="M110 30V14M137 69H190" stroke="${color}" stroke-width="4"/><path d="M12 127Q44 120 75 127T138 127T213 127" fill="none" stroke="${color}" stroke-width="3" opacity=".6"/>`}
else if(s==='commander'){drawing=`<path d="M61 123L67 67 91 55 90 26 128 26 132 55 155 67 162 123Z" fill="#233848" stroke="${color}" stroke-width="4"/><path d="M94 45H125M54 109H165" stroke="${color}" stroke-width="6"/><path d="M110 13 116 27 131 29 120 39 122 53 110 46 98 53 100 39 89 29 104 27Z" fill="${color}"/>`}
else if(s==='tank'){drawing=`<path d="M29 97 55 79 157 79 184 97 175 118H43Z" fill="#263847" stroke="${color}" stroke-width="3"/><path d="M65 79 79 49 137 49 151 79Z" fill="${color}" opacity=".55" stroke="${color}"/><path d="M120 62 207 60 209 67 121 71" fill="#1d293c" stroke="${color}" stroke-width="3"/><circle cx="64" cy="112" r="11" fill="#111e2d" stroke="${color}" stroke-width="3"/><circle cx="146" cy="112" r="11" fill="#111e2d" stroke="${color}" stroke-width="3"/>`}
else if(s==='jet'){drawing=`<path d="M110 11 124 59 205 90 138 90 124 113 112 120 96 113 81 90 15 90 97 60Z" fill="#273547" stroke="${color}" stroke-width="4"/><path d="M108 35V113M65 82H156" stroke="#e8fcff" stroke-width="2"/><path d="M91 84H129L119 107H102Z" fill="${color}" opacity=".55"/>`}
else if(s==='robot'||s==='soldier'||s==='titan'||s==='turret'){let tall=s==='titan';drawing=`<path d="M73 120 67 81 78 53 98 48 96 24 125 24 125 48 148 54 160 80 153 122Z" fill="#202e40" stroke="${color}" stroke-width="4"/><rect x="92" y="34" width="37" height="25" rx="5" fill="${color}" opacity=".65"/><path d="M99 45H122" stroke="white" stroke-width="5"/><path d="M61 70 35 113M160 70 187 114" stroke="${color}" stroke-width="10"/>${tall?`<path d="M58 60 32 30 78 42M161 59 191 27 141 41" fill="none" stroke="${color}" stroke-width="8"/>`:''}`}
else if(s==='coin'){drawing=`<circle cx="110" cy="69" r="51" fill="#9d6825" stroke="#ffe4a6" stroke-width="8"/><circle cx="110" cy="69" r="39" fill="#e5b353" stroke="#fff1ba" stroke-width="3"/><text x="110" y="88" text-anchor="middle" font-size="61" font-weight="900" fill="#87551e">◈</text>`}
else if(s==='bolt'){drawing=`<path d="M119 9 60 84H103L91 133 167 53H125Z" fill="${color}" stroke="#f7fdff" stroke-width="3"/>`}
else if(s==='blast'){drawing=`<circle cx="110" cy="69" r="49" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="11 7"/><path d="M110 7V133M48 69H173M66 27 155 111M155 27 66 111" stroke="${color}" stroke-width="5"/><circle cx="110" cy="69" r="15" fill="#e3ffff"/>`}
else drawing=`<path d="M110 15 131 39 165 35 163 68 191 87 158 104 144 127 109 115 76 127 67 100 38 86 62 65 58 35 91 40Z" fill="#243548" stroke="${color}" stroke-width="4"/><circle cx="110" cy="78" r="28" fill="${color}" opacity=".65"/><path d="M110 59V97M90 78H130" stroke="white" stroke-width="6"/>`;
const branch=(c.branch||'SYSTÈME').toUpperCase();
 const extra=s==='ship'?`<path d="M84 112 71 134M137 112 151 134" stroke="#b4f5ff" stroke-width="5" opacity=".7"/>`:
 s==='tank'?`<path d="M52 99H160M82 83H139" stroke="#e4f7ff" opacity=".45" stroke-dasharray="5 5" stroke-width="2"/>`:
 s==='soldier'?`<path d="M83 31 88 25H138L143 35 131 55H90Z" fill="${bg}" stroke="${color}" stroke-width="3"/><path d="M94 41H133" stroke="#d4fbff" stroke-width="4"/><path d="M74 120 63 135M153 120 165 135" stroke="${color}" stroke-width="8"/>`:
 s==='jet'?`<path d="M105 125 100 138M119 125 124 138" stroke="#d8fbff" opacity=".8" stroke-width="4"/>`:
 s==='naval'||s==='submarine'?`<path d="M4 128Q35 122 67 128T140 128T217 128" fill="none" stroke="${color}" opacity=".5" stroke-width="2"/>`:'';
 return `<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><radialGradient id="bg-${c.id}"><stop stop-color="${color}" stop-opacity=".50"/><stop offset="1" stop-color="${bg}" stop-opacity="0"/></radialGradient><linearGradient id="surface-${c.id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color}" stop-opacity=".15"/><stop offset="1" stop-color="#030a13" stop-opacity=".24"/></linearGradient></defs><rect width="220" height="140" fill="${bg}"/><rect width="220" height="140" fill="url(#surface-${c.id})"/><circle cx="110" cy="68" r="99" fill="url(#bg-${c.id})"/><g stroke="${color}" stroke-width=".7" opacity=".18"><path d="M0 25H220M0 70H220M0 110H220M30 0V140M100 0V140M170 0V140"/></g><g opacity=".3" fill="${color}"><circle cx="20" cy="24" r="2"/><circle cx="203" cy="47" r="1.7"/><circle cx="187" cy="125" r="2.1"/></g><path d="M3 17V3H31M189 3H217V17M3 123V137H31M189 137H217V123" fill="none" stroke="${color}" stroke-width="2" opacity=".6"/>${drawing}${extra}<rect x="0" y="130" width="220" height="10" fill="${bg}" opacity=".78"/><text x="8" y="138" font-size="7" font-family="system-ui" font-weight="700" fill="${color}" letter-spacing="1">${escape(branch)}</text><text x="213" y="138" font-size="7" text-anchor="end" font-family="system-ui" fill="#c1ecfa">${escape(c.id.toUpperCase())}</text></svg>`}
function cardPaletteLegend(){
 return `<details class="card-color-guide"><summary>◈ Code couleur des cartes</summary>
 <div class="card-color-section"><strong class="card-color-section-title">Unités · une couleur par faction</strong>
 <div class="card-color-key" aria-label="Couleurs des six factions">
 <span data-card-kind="unit" data-faction="helios">HÉLIOS · cyan</span>
 <span data-card-kind="unit" data-faction="nyx">FAUNE FERRIQUE · violet</span>
 <span data-card-kind="unit" data-faction="synode">ASTRA · or</span>
 <span data-card-kind="unit" data-faction="spectre">SPECTRE · rose</span>
 <span data-card-kind="unit" data-faction="biosyn">BIOSYN · vert</span>
 <span data-card-kind="unit" data-faction="nexus">NEXUS · bleu électrique</span>
 </div></div>
 <div class="card-color-section"><strong class="card-color-section-title">Autres cartes · une couleur par catégorie</strong>
 <div class="card-color-key" aria-label="Couleurs des technologies et installations">
 <span data-card-kind="tech">TECHNOLOGIE · orange ambré</span>
 <span data-card-kind="module">INSTALLATION · gris acier argenté</span>
 </div></div>
 <p>Le liseré coloré indique la faction d’une unité ou la catégorie d’une carte commune. Les intitulés restent lisibles sans distinguer les couleurs.</p>
 </details>`;
}
const CARD_ABILITY_LABELS={flying:'Vol',armor:'Blindage',haste:'Rapidité',reach:'Anti-aérien',trample:'Percée',stealth:'Furtivité',detect:'Détection',command:'Commandement',jammer:'Sabotage',replicate:'Réplication',regen:'Régénération',medic:'Soins de campagne',sync:'Synchronisation'};
const CARD_ABILITY_ICONS={flying:'✈',armor:'🛡',haste:'⚡',reach:'🎯',trample:'💥',stealth:'◐',detect:'⌁',command:'★',jammer:'⛔',replicate:'◇',regen:'✚',medic:'✚',sync:'⇄'};
const CARD_ABILITY_DESCRIPTIONS={flying:'Cette unité est volante. Elle ne peut être bloquée que par une unité avec Vol ou Anti-aérien.',armor:'Blindage réduit de 1 les dégâts subis par échange.',haste:'Rapidité permet à cette unité d’attaquer dès le tour de son déploiement.',reach:'Anti-aérien permet à cette unité de bloquer les unités avec Vol.',trample:'Percée transmet à la base adverse les dégâts excédentaires infligés au bloqueur.',stealth:'Furtivité: cette unité ne peut être bloquée que par une unité avec une ATQ de base d’au moins 3, Détection ou Furtivité. Les restrictions de Vol continuent de s’appliquer.',detect:'Détection permet de bloquer les unités avec Furtivité, sous réserve des autres restrictions de blocage comme Vol.',command:'Commandement donne +1 ATQ aux autres unités alliées éligibles. Le bonus ne se cumule pas.',jammer:'Sabotage engage à son arrivée l’unité ennemie prête ayant l’ATQ la plus élevée.',replicate:'Réplication crée gratuitement une unité 1/1 sur le terrain.',regen:'Régénération restaure 1 PV à la base au début du tour, dans la limite globale prévue par les règles.',medic:'Soins de campagne restaure 2 PV à la base lors de l’arrivée de cette unité.',sync:'Synchronisation donne +1 ATQ à cette unité si au moins deux autres unités NEXUS alliées sont présentes. Le bonus ne se cumule pas.'};
// : centralized, escaped, read-only explanatory section for detailed card views.
function cardAbilityExplanations(c){
 const keys=[...new Set(String(c?.ability||'').split(',').map(k=>k.trim()).filter(Boolean))];
 if(!keys.length)return '';
 const items=keys.map(k=>{
  const label=CARD_ABILITY_LABELS[k]||k;
  const detail=CARD_ABILITY_DESCRIPTIONS[k]||'Description détaillée indisponible.';
  return `<div class="card-ability-explanation" role="listitem"><div class="card-ability-explanation-heading"><span class="card-ability-explanation-icon" aria-hidden="true">${escape(CARD_ABILITY_ICONS[k]||'◆')}</span><strong>${escape(label)}</strong></div><p>${escape(detail)}</p></div>`;
 }).join('');
 return `<section class="card-ability-explanations" aria-label="Explication des capacités"><h2>Capacités</h2><div class="card-ability-explanation-list" role="list">${items}</div></section>`;
}
function cardSpecificDetail(c){
 const text=String(c?.text||'').replace(/\s+/g,' ').trim();
 if(!text)return '';
 return `<section class="card-specific-detail" aria-label="Description de la carte"><h2>Description de la carte</h2><p>${escape(text)}</p></section>`;
}
function abilityBadges(c){const keys=(c?.ability||'').split(',').map(v=>v.trim()).filter(Boolean);return keys.length?`<div class="ability-badges" aria-label="Capacités: ${escape(keys.map(k=>CARD_ABILITY_LABELS[k]||k).join(','))}">${keys.map(k=>`<span class="ability-badge" data-ability-marker="${escape(k)}" aria-hidden="true"><span aria-hidden="true">${CARD_ABILITY_ICONS[k]||'◆'}</span>${escape(CARD_ABILITY_LABELS[k]||k)}</span>`).join('')}</div>`:'';}
function cardAbilityControls(c){
 return (c?.ability||'').split(',').map(k=>k.trim()).filter(Boolean).map(k=>
  `<button type="button" class="card-ability-control" data-act="abilityinfo" data-ability="${escape(k)}" aria-label="Voir la capacité ${escape(CARD_ABILITY_LABELS[k]||k)}" title="Voir la capacité ${escape(CARD_ABILITY_LABELS[k]||k)}"></button>`
 ).join('');
}
function alignCardOverlayControls(){
 if(document.body.classList.contains('ux1-immersive')&&!document.body.classList.contains('ux1-real-cards')){document.querySelectorAll('#game .hand-slot').forEach(ux1cAbilities);document.querySelectorAll('.hand-slot > .card-info-control').forEach(e=>{e.style.removeProperty('display');e.style.removeProperty('left');e.style.removeProperty('top');e.style.removeProperty('width');e.style.removeProperty('height')});return}
 document.querySelectorAll('.hand-slot').forEach(slot=>{
  const separate=slot.closest('#game')&&ux1cAbilities(slot);
  const box=slot.getBoundingClientRect();
  const scaled=slot.closest('#game')&&document.body.classList.contains('ux1-scale-cards');
  const scale=scaled?(Number(slot.style.getPropertyValue('--ux1-card-scale'))||1):1;
  const align=(control,marker)=>{
   if(!control||!marker)return;
   const m=marker.getBoundingClientRect();
   if(m.width===0||m.height===0){control.style.display='none';return}
   const info=control.classList.contains('card-info-control');
   const w=info?Math.max(44*scale,m.width):m.width,h=info?Math.max(44*scale,m.height):m.height;
   control.style.display='block';control.style.left=(m.left-box.left-(w-m.width)/2)+'px';
   control.style.top=(m.top-box.top-(h-m.height)/2)+'px';control.style.width=(w/scale)+'px';control.style.height=(h/scale)+'px';
  };
  align(slot.querySelector(':scope >.card-info-control'),slot.querySelector('.card-info-placeholder'));
  if(!separate)slot.querySelectorAll(':scope >.card-ability-control').forEach(control=>{
   const marker=[...slot.querySelectorAll('[data-ability-marker]')].find(x=>x.dataset.abilityMarker===control.dataset.ability);
   align(control,marker);
  });
 });
}
window.addEventListener('resize',()=>{if(!deferredGameRender)alignCardOverlayControls()},{passive:true});
function showAbilityInfo(key){const label=CARD_ABILITY_LABELS[key]||key,icon=CARD_ABILITY_ICONS[key]||'◆',desc=CARD_ABILITY_DESCRIPTIONS[key]||'Description non disponible.';openModal(`<div class="ability-info-dialog" role="dialog" aria-modal="true" aria-labelledby="abilityInfoTitle"><div class="secondary-page-title-row ability-info-title-row"><div class="ability-info-heading"><div class="kicker">CAPACITÉ</div><h1 id="abilityInfoTitle">${icon} ${escape(label)}</h1></div>${modalCloseButtonHTML('Fermer la fenêtre de capacité')}</div><p class="help">${escape(desc)}</p><p class="tiny">Consultation uniquement : la partie, l’énergie et les actions en cours ne sont pas modifiées.</p><button type="button" class="btn gold" data-act="close">Reprendre le combat</button></div>`);$('modal').dataset.kind='abilityInfo';}
function abilityPhrasePattern(c){
 const names=(c?.ability||'').split(',').map(v=>CARD_ABILITY_LABELS[v.trim()]||v.trim()).filter(Boolean);
 if(!names.length)return [];
 const combos=[];
 if(names.length===1)combos.push(names[0]);
 if(names.length===2){
  combos.push(names[0]+' et '+names[1]);
  combos.push(names.join(', '));
 }
 for(const name of names)combos.push(name);
 return [...new Set(combos)].sort((a,b)=>b.length-a.length);
}
function cardEffectText(c){
 let txt=String(c?.text||'').replace(/\s+/g,' ').trim();
 const patterns=abilityPhrasePattern(c);
 if(!txt||!patterns.length)return txt;
 const original=txt;
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const tidy=value=>{
  let out=String(value||'')
   .replace(/\s+/g,' ')
   .replace(/\s+([.,;!?])/g,'$1')
   .replace(/([:;,.!?])(?=[^\s])/g,'$1 ')
   .trim();
  out=out.replace(/^[·:;,\s]+|[·:;,\s]+$/g,'').trim();
  if(out && /^[a-zàâçéèêëîïôûùüÿœæ]/.test(out))out=out.charAt(0).toUpperCase()+out.slice(1);
  return out;
 };
 for(const phrase of patterns){
  const pat=esc(phrase);
  let m=txt.match(new RegExp(`^.*?(?:[·•]\\s*)?${pat}\\s*:\\s*(.+)$`,'i'));
  if(m&&m[1])return tidy(m[1]);
  m=txt.match(new RegExp(`^(.+?)\\s*:\\s*${pat}\\.?$`,'i'));
  if(m&&m[1])return tidy(m[1]);
 }
 for(const phrase of patterns){
  const pat=esc(phrase);
  txt=txt.replace(new RegExp(`^${pat}\\s*:\\s*`,'i'),'');
  txt=txt.replace(new RegExp(`\\s*[·•]\\s*${pat}\\s*:\\s*`,'i'),' · ');
  txt=txt.replace(new RegExp(`:\\s*${pat}\\.?$`,'i'),'');
  txt=txt.replace(new RegExp(`\\s*[·•]\\s*${pat}\\.?$`,'i'),'');
 }
 txt=tidy(txt);
 return txt || original;
}

function handDisplayEntries(){if(!game)return [];const entries=game.p.hand.map((id,index)=>({id,index,c:C[id]}));const mode=uiPrefs.handSort||'arrival';if(mode==='cost')entries.sort((a,b)=>a.c.cost-b.c.cost||a.c.name.localeCompare(b.c.name,'fr'));else if(mode==='type')entries.sort((a,b)=>a.c.kind.localeCompare(b.c.kind)||a.c.cost-b.c.cost||a.c.name.localeCompare(b.c.name,'fr'));else if(mode==='name')entries.sort((a,b)=>a.c.name.localeCompare(b.c.name,'fr'));return entries}
function handSortControls(){const mode=uiPrefs.handSort||'arrival';return `<div class="hand-controls" role="group" aria-label="Trier temporairement la main"><span class="tiny">Trier :</span><button class="btn sm ${mode==='arrival'?'active':''}" data-act="handsort" aria-pressed="${mode==='arrival'}" data-value="arrival">Arrivée</button><button class="btn sm ${mode==='cost'?'active':''}" data-act="handsort" aria-pressed="${mode==='cost'}" data-value="cost">Coût</button><button class="btn sm ${mode==='type'?'active':''}" data-act="handsort" aria-pressed="${mode==='type'}" data-value="type">Type</button><button class="btn sm ${mode==='name'?'active':''}" data-act="handsort" aria-pressed="${mode==='name'}" data-value="name">Nom</button></div>`}

/* Lot 2A — presentation helpers, no game state mutation. */
function cardIsUnit(c){return c.kind==='unit'||c.kind==='token'}
function cardKindLabel(c){return c.kind==='token'?'Unité auxiliaire':c.kind==='unit'?'Unité':c.kind==='module'?'Installation':'Technologie'}
function cardTypeLine(c){return cardIsUnit(c)?cardKindLabel(c).toUpperCase()+' · '+(c.branch||'Militaire'):c.kind==='module'?'INSTALLATION':isInstant(c)?'⚡ TECHNOLOGIE INSTANTANÉE':'TECHNOLOGIE'}
function cardReadSummary(c){return c.id==='t8'?'Résumé : Défense seulement · jusqu’à 3 dégâts directs prévenus':cardIsUnit(c)?cardEffectText(c):c.text}
function cardAvailabilityLabel(isExp,isInert){return isExp?'Énergie insuffisante':isInert?'Indisponible pendant cette fenêtre Technologie':'Sélection possible'}
function cardHand(id,i){const c=C[id],isOn=(game?.phase==='reaction'?i===ui.pick:multiSelection().includes(i)),isExp=game&&avail(game.p)<c.cost,isInert=game?.phase==='reaction'&&(!isInstant(c)||(c.effect==='shield'&&!legalTech('p',c,null))),isDisabled=isExp||isInert;return `<div class="hand-slot"><button data-card-kind="${c.kind}" data-faction="${c.f}" class="card ${isOn?'selected':''} ${isDisabled?'art-muted':''}${isExp?' card-energy-unavailable':''}" data-act="hand" data-i="${i}" aria-pressed="${isOn}" ${isDisabled?'disabled aria-disabled="true"':''} title="${escape(c.text)}" aria-label="${escape(c.name+', '+cardTypeLine(c)+', coût '+c.cost+' énergie'+(cardIsUnit(c)?', '+c.atk+' attaque, '+c.hp+' points de vie':'')+', '+cardAvailabilityLabel(isExp,isInert))}"><div class="art">${artwork(c)||art(c)}</div><div class="cost" title="Coût en énergie électrique">⚡ ${c.cost}</div><div class="ct"><div class="title-row"><strong>${escape(c.name)}</strong><span class="card-info-placeholder" aria-hidden="true"></span></div><em>${escape(cardTypeLine(c))}</em><p>${escape(cardReadSummary(c))}</p>${cardIsUnit(c)?abilityBadges(c):''}<div class="foot"><span>${cardIsUnit(c)?`⚔ ${c.atk} · ♥ ${c.hp}`:'⚡'+c.cost}</span><span>${cardIsUnit(c)?'◈'+(c.ability?c.ability.split(',').length:''):c.kind==='module'?'⬡':'⚡'}</span></div></div></button><button type="button" class="card-info-control" data-faction="${c.f}" data-act="inspecthand" data-i="${i}" aria-label="Informations sur ${escape(c.name)}" title="Informations">ⓘ</button>${cardAbilityControls(c)}</div>`}

function activeTargetCard(){if(!game||ui.pick===null||ui.cardReady!==true||!['main1','main2','reaction'].includes(game.phase))return null;const c=C[game.p.hand[ui.pick]];return c?.kind==='tech'?c:null}
function targetingMode(){const c=activeTargetCard();return !!(c&&['strike','ping','boost','heal'].includes(c.effect))}
function isTechTargetValid(c,w,u){if(!c||!u)return false;return legalTech('p',c,{team:w,uid:u.uid})}
function targetPrompt(){const c=activeTargetCard();if(!c)return '';if(['strike','ping'].includes(c.effect))return '🎯 Choisissez une unité ennemie';if(c.effect==='boost')return '🎯 Choisissez une unité alliée à renforcer';if(c.effect==='heal'){if(c.cost>avail(game.p))return 'Énergie insuffisante pour Nano-réparation';if(game.phase==='reaction'&&!isInstant(c))return 'Nano-réparation indisponible pendant cette fenêtre Technologie';return ux2bHealLegal()?'🔧 Choisissez votre base ou une unité alliée endommagée':'🔧 Choisissez une unité alliée endommagée';}return ''}
function phaseProgress(){if(!game)return '';const [camp,phase,actor]=ux2bPhase();if(camp!=='Vous'||game.phase==='reaction')return `<div class="phase-progress" id="phaseProgress"${phaseCollapsed()?' hidden':''} aria-label="Contexte du tour">${escape(phase)}${actor?' · '+escape(actor):''}</div>`;const steps=[['main1','PRINCIPALE I'],['attack','ATTAQUE'],['main2','PRINCIPALE II']];const active=game.phase==='select_attack'?'attack':game.phase;const order={main1:0,attack:1,main2:2};return `<div class="phase-progress" id="phaseProgress"${phaseCollapsed()?' hidden':''} aria-label="Progression du tour du joueur">${steps.map(([id,label],i)=>`${i?'<span class="phase-arrow">›</span>':''}<span class="phase-step ${id===active?'active':order[id]<order[active]?'done':''}">${label}</span>`).join('')}</div>`;}

function uCard(u,w){
 const c=C[u.id],attack=ui.attackers.includes(u.uid),selected=ui.blockUnit===u.uid,
 att=game?.pendingAttack?.includes(u.uid),assigned=Object.values(ui.blocks).flat().includes(u.uid);
 const legalAttack=game.phase==='select_attack'&&w==='p'&&canAttack(u,game.p);
 const legalDef=game.phase==='block'&&w==='p'&&!u.exhaust;
 const legalAtt=game.phase==='block'&&w==='a'&&att;
 const tc=activeTargetCard(),techTarget=!!(tc&&isTechTargetValid(tc,w,u));
 const arrivalLocked=u.entered===side(w).turns&&!has(u,'haste');
 const status=attack?'⚔ ATQ':assigned?'◆ BLOC':att?'⚠ ATQ':u.exhaust?'⌛ ENG.':arrivalLocked?'⌛ ARR.':'';
 const hp=Math.max(0,u.hp-u.dmg),power=atk(u,side(w));
 return `<div class="hand-slot terrain-slot"><button type="button" data-act="unit" data-team="${w}" data-uid="${u.uid}" data-card-kind="${c.kind}" data-faction="${c.f}" class="card smallcard terrain-card ${attack||selected||assigned||(ui.unitPick&&ui.unitPick.team===w&&ui.unitPick.uid===u.uid)?'marked':''} ${legalAttack?'attack-ready':(legalDef||legalAtt?'target':'')} ${techTarget?'tech-target-valid':''} ${u.exhaust?'tapped':''} ${arrivalLocked?'arrival-locked':''}" title="${escape(c.name+'·'+c.text)}" aria-label="${escape(c.name+', '+cardTypeLine(c)+', '+(w==='p'?'alliée':'adverse')+', coût '+c.cost+' énergie, '+power+' attaque, '+hp+' points de vie sur '+u.hp+(status?', '+(attack?'Attaquant sélectionné':assigned?'Bloqueur attribué':att?'Attaquant déclaré':u.exhaust?'Engagée':'Arrivée ce tour, attaque indisponible'):legalAttack?', Prête à attaquer':''))}">
 <div class="art">${artwork(c)||art(c)}</div>
 <span class="cost" title="Coût de la carte en énergie">⚡ ${c.cost}</span>
 ${status?`<span class="unit-status" aria-hidden="true">${status}</span>`:''}
 <div class="ct"><div class="title-row"><strong>${escape(c.name)}</strong><span class="card-info-placeholder" aria-hidden="true"></span></div><em>${escape(cardTypeLine(c))}</em>
 <p>${escape(cardEffectText(c))}</p>
 ${abilityBadges(c)}
 <div class="foot"><span>⚔ ${power} · ♥ ${hp}/${u.hp}</span><span>◈ ${c.ability?c.ability.split(',').length:''}</span></div>
 </div></button><button type="button" class="card-info-control" data-faction="${c.f}" data-act="inspectterrain" data-team="${w}" data-uid="${u.uid}" aria-label="Informations sur ${escape(c.name)}" title="Informations">ⓘ</button>${cardAbilityControls(c)}</div>`;
}
function stationArt(fid){const media=embeddedMediaNode('base',fid);if(media){const url=media.dataset.src||('data:image/webp;base64,'+media.textContent.trim());return '<img class="base-photo" alt="Base futuriste'+escape(FA[fid].short)+'" src="'+url+'" loading="lazy" decoding="async">'}const f=FA[fid];const c=f.color;const main=fid==='helios'
 ? `<path d="M20 84 27 50 63 32 83 17 101 32 137 50 143 84Z" fill="#193648" stroke="${c}" stroke-width="3"/><path d="M36 84V61L62 46H102L128 61V84" fill="#324b60" stroke="${c}" stroke-width="2"/><path d="M74 17V2M83 19 101 6" stroke="${c}" stroke-width="4"/><rect x="67" y="58" width="28" height="26" fill="#7dcedb" opacity=".65"/>`
 :fid==='nyx'
 ? `<path d="M16 84 42 51 33 26 57 39 80 14 105 39 128 26 117 52 143 84Z" fill="#342d52" stroke="${c}" stroke-width="3"/><path d="M60 84 66 53 83 43 100 53 108 84" fill="#8c65ac" opacity=".48"/><path d="M83 14V5M44 51 28 41M120 51 136 41" stroke="${c}" stroke-width="3"/>`
 :fid==='spectre' ? `<path d="M16 85 34 63 45 30 78 47 91 19 117 45 132 37 151 85Z" fill="#402c40" stroke="${c}" stroke-width="3"/><path d="M67 83 80 58 100 58 115 83" fill="#171d33" stroke="${c}" stroke-width="3"/>`
 :fid==='biosyn' ? `<path d="M11 85Q21 41 66 31Q87 7 117 31Q143 44 153 85Z" fill="#1c4939" stroke="${c}" stroke-width="4"/><path d="M83 13V83M48 52 83 66 122 41" stroke="${c}" stroke-width="4"/><circle cx="83" cy="35" r="9" fill="${c}"/>`
 : `<path d="M15 84 32 48 83 23 134 48 151 84Z" fill="#3d3b39" stroke="${c}" stroke-width="3"/><ellipse cx="83" cy="42" rx="37" ry="19" fill="none" stroke="${c}" stroke-width="5"/><path d="M83 5V66M41 84V63H125V84" stroke="${c}" stroke-width="3"/><circle cx="83" cy="42" r="9" fill="#dcecff"/>`;
 return `<svg viewBox="0 0 166 98" role="img" aria-label="Forteresse futuriste ${escape(f.short)}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="floor-${fid}" x2="0" y2="1"><stop stop-color="${f.dark}"/><stop offset="1" stop-color="#07121f"/></linearGradient></defs><rect width="166" height="98" fill="url(#floor-${fid})"/><g opacity=".3" stroke="${c}" stroke-width=".6"><path d="M0 75H166M0 89H166M24 0V98M83 0V98M144 0V98"/></g><circle cx="83" cy="46" r="42" fill="${c}" opacity=".1"/>${main}<path d="M2 85H164" stroke="${c}" stroke-width="2"/></svg>`}
/* V6-UX1 2B — projection UI en lecture seule ; aucun état métier ni préférence sauvegardée. */
let ux2bEnergyOpen=false;
function ux2bHealLegal(){const c=ui.pick!==null?C[game.p.hand[ui.pick]]:null;return !!(ui.cardReady===true&&['main1','main2','reaction'].includes(game.phase)&&c?.effect==='heal'&&c.cost<=avail(game.p)&&legalTech('p',c,{team:'p',base:true}));}
function ux2bBaseMetrics(x,w){const who=w==='p'?'du joueur':'du Robot',n=avail(x),m=goldCapacity(x),s=x.shield||0;const pips=`<span class="energy-segments base-energy-pips" aria-hidden="true">${energyPipsHTML(x,w,Number.POSITIVE_INFINITY)}</span>`;return `<span class="ux2b-metrics">${s>0?`<span class="ux2b-shield" aria-label="Bouclier actif ${who} : ${s}">🛡 +${s}</span>`:''}<span class="ux2b-energy" aria-label="Énergie ${who} : ${n} disponibles, capacité permanente ${m}">⚡ ${n}/${m}</span>${pips}</span>`;}
function ux2bPhase(){const p=game.phase,r=game.reaction||{};if(p==='main1')return ['Vous','Phase principale I',''];if(p==='main2')return ['Vous','Phase principale II',''];if(p==='select_attack')return ['Vous','Déclaration des attaquants',''];if(p==='block')return ['Robot','Déclaration des bloqueurs','Vous défendez'];if(p==='ai')return ['Robot',game.aiStage==='pre'?'Avant combat':game.aiStage==='post'?'Après combat':'Robot en cours',''];if(p==='reaction'){const suffix=r.after==='player_main'?(r.phase==='main2'?'principale II':r.phase==='main1'?'principale I':''):r.after==='player_attack'?'votre assaut':r.after==='ai_spell'?'technologie adverse':r.after==='ai_combat'?'assaut adverse':'';const camp=['player_main','player_attack'].includes(r.after)?'Vous':['ai_spell','ai_combat'].includes(r.after)?'Robot':'';return [camp,'Fenêtre Technologie'+(suffix?' · '+suffix:''),game.stack?.length?'À vous de valider les effets ou d’activer une technologie si possible':'À vous d’activer une technologie ou de passer'];}return ['',p==='finished'?'Fin de partie':'Phase en cours',''];}
function ux2bPhaseTitle(){const [camp,phase,actor]=ux2bPhase();const prefix=`TOUR ${game.turn}${camp?' · '+camp.toUpperCase():''}`;const short=game.phase==='reaction'?'Technologie · À vous':game.phase==='block'?'Bloqueurs · Vous défendez':game.phase==='select_attack'?'Choix des attaquants':phase;return `<span class="ux2b-phase-full">${prefix} · ${escape(phase)}${actor?` <span class="ux2b-actor">— ${escape(actor)}</span>`:''}</span><span class="ux2b-phase-short" title="${escape(prefix+' · '+phase+(actor?' — '+actor:''))}"><span>${prefix}</span><span>${escape(short)}</span></span>`;}
function ux2bReadyContext(w){return w==='p'?['main1','select_attack'].includes(game.phase):game.phase==='ai'&&game.aiStage==='pre';}
function ux2bCounts(x,w){const n=x.units.filter(u=>!u.exhaust).length;return `<span class="ux2b-count" aria-label="${w==='p'?'Joueur':'Robot'} : ${n} non engagées${ux2bReadyContext(w)?`, ${x.units.filter(u=>canAttack(u,x)).length} prêtes à attaquer`:''}">${n} non engagées${ux2bReadyContext(w)?` · ${x.units.filter(u=>canAttack(u,x)).length} prêtes à attaquer`:''}</span>`;}
function ux2bModules(x){const groups=new Map();for(const id of x.mods)groups.set(id,(groups.get(id)||0)+1);return [...groups];}
function ux2bModuleEffect(id,n){if(id==='m1')return `+1 ATQ par exemplaire aux unités ; +${n} ATQ au total.`;if(id==='m2')return `+1 PV par exemplaire au début du tour ; jusqu’à +${n} PV, limite 20 PV.`;if(id==='m3')return `-1 dégât direct par exemplaire après le bouclier ; jusqu’à ${n} dégâts prévenus, dans la limite des dégâts restants.`;return C[id]?.text||'';}
function ux2bModulePills(x){return ux2bModules(x).map(([id,n])=>`<span class="pill" title="${escape(ux2bModuleEffect(id,n))}">⬡ ${escape(C[id]?.name||id)} ×${n}</span>`).join('');}
function ux2bModuleDetails(){return `<section class="glass ux2b-module-details"><b class="tiny">INSTALLATIONS · EFFETS</b>${[['Vous',game.p],['Robot',game.a]].map(([who,x])=>`<div><b>${who}</b>${ux2bModules(x).length?`<ul>${ux2bModules(x).map(([id,n])=>`<li>${escape(C[id]?.name||id)} ×${n} — ${escape(ux2bModuleEffect(id,n))}</li>`).join('')}</ul>`:' · Aucune installation'}</div>`).join('')}</section>`;}
function ux2bForceEnergy(){return !!(fieldTraining||fieldTechnologyTraining);}
function ux2bSyncEnergy(){const b=$('ux2bEnergyToggle'),panel=$('energySection');if(!b||!panel)return;const forced=ux2bForceEnergy(),open=forced||ux2bEnergyOpen;b.disabled=forced;b.setAttribute('aria-expanded',String(open));b.textContent='Détails de l’énergie'+(forced?' · tutoriel':'');if(!open&&panel.contains(document.activeElement))b.focus({preventScroll:true});panel.hidden=!open;}
function ux2bBindEnergy(restoreFocus,helpOpen){const b=$('ux2bEnergyToggle');if(!b)return;ux2bSyncEnergy();b.addEventListener('click',()=>{if(ux2bForceEnergy())return;ux2bEnergyOpen=!ux2bEnergyOpen;ux2bSyncEnergy();});const help=$('energySection')?.querySelector('.energy-help');if(help)help.open=helpOpen;if(restoreFocus&&$('modal').classList.contains('hidden')){const dest=restoreFocus==='help'&&!$('energySection').hidden?help?.querySelector('summary'):b;if(ux1cUsable(dest))dest.focus({preventScroll:true});}}
function baseStation(x,w){const friendly=w==='p',f=FA[x.fid];const selected=!!(friendly&&ui.pick!==null&&ui.cardReady===true&&['main1','main2','reaction'].includes(game.phase)&&C[game.p.hand[ui.pick]]?.effect==='heal');const heal=friendly&&ux2bHealLegal();const health=Math.max(0,Math.min(20,x.hp));const hint=selected?(heal?'Touchez pour réparer jusqu’à +4 PV':health===20?'Base intacte — 20/20 PV':'Soin indisponible'):(friendly?'Cible de Nano-réparation':'Objectif: réduire à 0 PV');const tag=friendly?'button':'div';const metrics=ux2bBaseMetrics(x,w);const label=`Base alliée ${f.short}, ${health} points de vie sur 20. Énergie ${avail(x)} disponibles, capacité permanente ${goldCapacity(x)}.${x.shield>0?' Bouclier actif : '+x.shield+'.':''} ${heal?'Touchez pour la réparer avec Nano-réparation.':selected?'Soin indisponible.':'Nano-réparation : base alliée.'}`;return `<${tag} ${friendly?'type="button" data-act="base"':''} class="base-station ${friendly?'friendly':''} ${heal?'healing-target':''}" style="-base-accent:${f.color};-base-bg:${f.dark};--base-faction-accent:${f.color};--base-hp:${health*5}%" ${friendly?'aria-label="'+escape(label)+'"':''}><span class="base-art">${stationArt(x.fid)}</span><span class="base-info"><span class="base-label">${friendly?'VOTRE BASE':'BASE ADVERSE'}</span><strong>${escape(f.short)}</strong><span class="base-life">♥ ${health} / 20 PV</span><span class="ux2b-compact-metrics">${metrics}</span></span><span class="base-instruction"><span class="ux2b-hint">${hint}</span>${metrics}</span></${tag}>` }
function unitField(x,w){return `<section class="belt"><div class="belt-title"><span title="Terrain sans emplacements fixes">${w==='a'?'UNITÉS ENNEMIES':'VOS UNITÉS'} · ${x.units.length}</span>${ux2bCounts(x,w)}</div><div class="scroll-shell"><span class="scroll-indicator left hidden" data-scroll-indicator="left" aria-hidden="true">‹</span><div class="creatures" data-scrollbelt="${w}">${x.units.length?x.units.map(u=>uCard(u,w)).join(''):`<div class="empty">Aucune unité déployée · la zone grandit avec votre armée</div>`}</div><span class="scroll-indicator right hidden" data-scroll-indicator="right" aria-hidden="true">›</span></div><div class="board-icons">${ux2bModulePills(x)}</div></section>`}
let battleLogSpacingPatterns=null;
function formatBattleLog(message){
 let t=String(message??'');
 if(!battleLogSpacingPatterns){
  const names=[...new Set([...Object.values(C).map(c=>c.name),...Object.values(FA).flatMap(f=>[f.name,f.short])].filter(Boolean))].sort((a,b)=>b.length-a.length);
  const reNames=names.map(n=>n.replace(/[.*+?^$(){}|[\]\\]/g,(m)=>'\\'+m)).join('|');
  battleLogSpacingPatterns={
   after:new RegExp('('+reNames+')(?=détruit\\.|neutralise|crée|touche|passe de|restaure|répare|a été contrée|expiré|reçoit|contre|de[0-9])','gu'),
   before:new RegExp('(contre|temporairement|crée|neutralise|touche|répare|base|de|déployez|déploie|installez|installe|préparez|prépare|⛔|🛡️?)('+reNames+')','gu')
  };
 }
 t=t.replace(battleLogSpacingPatterns.after,'$1 ').replace(battleLogSpacingPatterns.before,'$1 $2');
 return t
  .replace(/^Tour\s*(\d+)\s*(joueur|Robot)\s*:\s*capacité\s*(\d+)\s*→\s*(\d+)\s*⚡\uFE0F?\.\s*Réserve rechargée à\s*(\d+)\s*\/\s*(\d+)\.$/u,'Tour $1 — $2 : capacité $3 → $4 ⚡. Réserve rechargée à $5 / $6.')
  .replace(/Vousne peut plus piocher/g,'Vous ne pouvez plus piocher')
  .replace(/L[’']\s+assaut/g,'L’assaut')
  .replace(/([\p{L}])\s*:\s*(?=[^\s/])/gu,'$1 : ')
  .replace(/(\S)(\(pile #)/g,'$1 $2')
  .replace(/\)cible\s*:/g,') · cible :')
  .replace(/(\d)à(?=\d)/gu,'$1 à ')
  .replace(/(capacité|restaure|ATQ|de|à)(?=\d)/gu,'$1 ')
  .replace(/(\d)(?=(?:PV|ATQ|unité\(s\)|dégât\(s\)|cartes|⚡))/gu,'$1 ')
  .replace(/\s*→\s*/gu,' → ')
  .replace(/(⚡|⛔|🛡️?)(?=[\p{L}\d])/gu,'$1 ');
}
function energyHistoryText(message){return formatBattleLog(energyHistoryTextLegacy(message));}
function battleJournalActor(entry){if(entry.who==='p')return 'Vous ('+(FA[game.p.fid]?.short||'Joueur')+')';if(entry.who==='a')return 'Robot ('+(FA[game.a.fid]?.short||'Adversaire')+')';return 'Système';}
function journalActorText(message,who){
 const text=String(message??'');
 if(!['p','a','you','opp'].includes(who))return text;
 return text
  .replace(/^Tour (\d+)\s*—\s*(?:joueur|Robot)\s*:/iu,'Tour $1 :')
  .replace(/^Difficulté du Robot\s*:/u,'Difficulté :')
  .replace(/^(?:Vous préparez|Le Robot prépare)\s+/u,'Préparation : ')
  .replace(/^(?:Vous déployez|Le Robot déploie)\s+/u,'Déploiement : ')
  .replace(/^(?:Vous installez|Le Robot installe)\s+/u,'Installation : ')
  .replace(/^Le Robot engage\s+/u,'Engage ')
  .replace(/^(?:Votre assaut|L’assaut|L' assaut)\s*:/u,'Assaut :')
  .replace(/^Vous passez le combat sans attaquant\s*:/u,'Combat passé sans attaquant :')
  .replace(/^(?:Vous ne pouvez|Le Robot ne peut) plus piocher\s*:\s*paquet épuisé\.$/u,'Impossible de piocher : paquet épuisé.');
}
function battleJournalText(entry){return journalActorText(energyHistoryText(entry.t),entry.who);}
function battleJournalLine(entry){return battleJournalActor(entry)+' : '+battleJournalText(entry);}
function energyHistoryTextLegacy(message){return String(message).replace('Fenêtre de réaction: jouez une technologie ⚡ instantanée ou passez.','Fenêtre Technologie : activez une technologie ⚡ instantanée ou passez sans technologie.').replace('Le Robot a répondu: vous pouvez réagir à son tour.','Le Robot a activé une technologie : vous pouvez en activer une à votre tour.').replace(/🪙/g,'⚡').replace(/pièces d[’']or/gi,'unités d’énergie').replace(/\bor\b/gi,'énergie').replace(/\bpièces?\b/gi,match=>match.toLowerCase()==='pièce'?'unité':'unités')}
function energyPipBonus(x,w){return (w==='a'&&((x.turns===1&&game?.secondSeatBonusV2527===true)||game?.secondSeatCarryActiveV2D===true))?1:0;}
function energyPipsHTML(x,w,max=18){const balance=avail(x),cap=goldCapacity(x),bonus=energyPipBonus(x,w);const visibleCap=Math.max(0,Math.min(cap,max));return Array.from({length:visibleCap},(_,i)=>`<span class="energy-segment ${i<Math.min(balance,cap)?'on':''}" aria-hidden="true"></span>`).join('')+(bonus&&balance>cap?'<span class="energy-segment temp" aria-hidden="true"></span>':'');}
function resource(x,w){const balance=avail(x),cap=goldCapacity(x),bonus=energyPipBonus(x,w);const who=w==='p'?'VOUS':'ROBOT';const segments=energyPipsHTML(x,w,18);return `<div class="glass treasury" role="group" aria-label="Énergie ${w==='p'?'du joueur':'du Robot'}: ${balance} disponibles sur ${cap} de capacité maximale"><div class="treasury-top"><b>${who}</b><span class="treasury-growth" title="Capacité maximale augmentée de 1 à chaque nouveau tour">+1 ⚡ / tour</span></div><div class="treasury-value"><span class="goldvalue">⚡ ${balance} / ${cap}</span></div><div class="energy-segments" aria-label="${balance} énergie disponible sur ${cap}">${segments}</div>${cap>18?`<span class="tiny">+ ${cap-18} segment(s) non affiché(s)</span>`:''}${bonus?'<span class="treasury-bonus">Bonus temporaire : +1 ⚡</span>':''}<span class="treasury-unit">disponible / maximum</span></div>`}
function guidance(){if(game.phase==='reaction')return (canReturnToAttackersFromReaction()?'Vous pouvez revenir au choix des attaquants avant d’activer une technologie.':canReturnToDefenseFromReaction()?'Vous pouvez revenir aux bloqueurs avant d’activer une technologie.':'')+'Consultez les effets et cibles des technologies en attente (bouton « Voir la fiche »), puis activez une technologie ⚡ ou choisissez « '+ux1ReactionLabel()+' » pour poursuivre. Les effets se résolvent du plus récent au plus ancien.';
 if(['main1','main2'].includes(game.phase))return `Posez une unité ou une installation, ou activez une technologie selon votre énergie disponible. Au début du prochain tour, la réserve se recharge et sa capacité augmente de +1. ${game.phase==='main2'&&game.emptyAttackConfirmed?'Aucun attaquant: retour possible vers la déclaration des attaquants.':''}${ui.pick!==null?'Choisissez une cible ou annulez.':''}`;
 if(game.phase==='select_attack')return 'Cliquez sur les unités prêtes à attaquer. Vous pouvez revenir à la phase principale I lorsque zéro attaquant est sélectionné.';
 if(game.phase==='block')return `Le Robot attaque avec ${game.pendingAttack.length} unité(s). Sélectionnez un défenseur puis un attaquant. Vous pouvez annuler la dernière attribution avant la validation. Une fenêtre Technologie suivra la validation de la défense.`;
 return ''}
/* Bouton d'action harmonisé: même composant visuel que l'action principale de phase. */
function quickEndActionButton(){
 return canQuickEndPlayerTurn()?'<button type="button" class="btn gold" data-act="quickend" aria-label="Terminer mon tour (confirmation requise)">⏭ Terminer mon tour</button>':'';
}
function ux1ReactionLabel(){const stack=game?.stack||[],n=stack.length;return n===0?'Passer sans technologie':n===1?(stack[0].owner==='a'&&!stack[0].countered?'Laisser la technologie adversaire s’activer':'Valider l’effet'):`Valider les effets (${n})`}
function actions(){if(game.phase==='main1')return `<button class="btn gold" data-act="combat">⚔ Passer au combat</button>${quickEndActionButton()}${ui.pick!==null?'<button class="btn" data-act="cancel">Annuler cible</button>':''}${game.turn===1&&game.p.gold===1&&!game.p.units.length&&!game.p.mods.length?'<button class="btn sm" data-act="mulligan">Nouvelle main</button>':''}`;
 if(game.phase==='select_attack')return `<button class="btn gold" data-act="attack">⚔ ${ui.attackers.length?`Attaquer (${ui.attackers.length})`:'Passer le combat'}</button>${quickEndActionButton()}<button class="btn" data-act="allattack">Tous les attaquants</button><button type="button" class="btn" data-act="clearattack" ${ui.attackers.length?'':'disabled'}>Désélectionner les attaquants</button><button class="btn" data-act="backattack" ${ui.attackers.length?'disabled title="Désélectionnez toutes les unités pour revenir"':''}>↶ Retour à la phase principale I</button>`;
 if(game.phase==='main2')return `<button class="btn gold" data-act="end">Terminer mon tour</button>${game.emptyAttackConfirmed?'<button class="btn" data-act="backmain2">↶ Retour à la déclaration des attaquants</button>':''}${ui.pick!==null?'<button class="btn" data-act="cancel">Annuler cible</button>':''}`;
 if(game.phase==='block')return `<button class="btn gold" data-act="resolve">🛡 Valider votre défense</button><button class="btn" data-act="autoblock">Proposer une défense</button><button type="button" class="btn" data-act="undoblock" aria-label="Annuler la dernière attribution de défense" ${ui.blockHistory?.length?'':'disabled title="Aucune attribution à annuler"'}>↶ Annuler la dernière attribution</button><button class="btn" data-act="clearblocks">Effacer les blocages</button>`;
 if(game.phase==='reaction')return `<button class="btn gold" data-act="resolveReact">⚡ ${ux1ReactionLabel()}</button>${game.reaction?.after==='player_attack'?`<button type="button" class="btn" data-act="backattackreaction" ${canReturnToAttackersFromReaction()?'':'disabled title="Une technologie a déjà été activée ou résolue"'}>↶ Retour au choix des attaquants</button>`:''}${game.reaction?.after==='ai_combat'?`<button type="button" class="btn" data-act="backdefensereaction" ${canReturnToDefenseFromReaction()?'':'disabled title="Une technologie a déjà été activée ou résolue"'}>↶ Retour à la défense</button>`:''}${quickEndActionButton()}${ui.pick!==null?'<button class="btn" data-act="cancel">Annuler cible</button>':''}`;
 return `<button class="btn gold" data-act="new">Nouvelle partie</button>`}
// Les cibles et effets sont toujours publics dans la pile ; cela n'affiche pas la main adverse.
function reactionTargetLabel(entry){
 const t=entry.target||{},c=C[entry.id];if(!c)return 'Effet indisponible.';
 if(Number.isSafeInteger(t.stackId)){
  const victim=(game.stack||[]).find(x=>x.sid===t.stackId),name=C[victim?.id]?.name;
  return name?'Cible: technologie «'+name+'» en attente.':'Cible: technologie de la pile (déjà résolue ou indisponible).';
 }
 if(t.base)return 'Cible:'+(entry.owner==='p'?'votre base':'la base adverse')+'('+FA[side(entry.owner).fid].short+').';
 if(Number.isSafeInteger(t.uid)){
  const w=t.team==='p'||t.team==='a'?t.team:foe(entry.owner);
  const unit=side(w).units.find(x=>x.uid===t.uid);
  return 'Cible:'+(w==='p'?'votre unité':'l’unité adverse')+'«'+(unit?C[unit.id].name:'unité retirée du terrain')+'».';
 }
 if(c.effect==='shield')return 'Cible:'+(entry.owner==='p'?'votre base':'la base adverse')+'(protection contre les dégâts directs).';
 if(c.effect==='draw')return 'Effet appliqué au joueur qui a joué cette carte.';
 if(c.effect==='jam')return 'Cible: toutes les unités du joueur opposé.';
 return 'Aucune cible individuelle.';
}
function reactionEffectItem(e,i){
 const c=C[e.id];if(!c)return '';
 const mine=e.owner==='p';
 return `<li class="${mine?'':'enemy-effect'} ${e.countered?'react-effect-muted':''}"><div class="react-effect-top"><span class="react-effect-order">${i===0?'↳ PROCHAIN':'EN ATTENTE'}</span><strong>${escape(c.name)}</strong><span class="react-effect-owner">${mine?'Vous':'Adversaire'} · ⚡ ${c.cost} · ${e.countered?'Neutralisée':'En attente'}</span></div><p class="react-effect-description">${escape(c.text)}</p><div class="react-effect-target">🎯 ${escape(reactionTargetLabel(e))}</div><button type="button" class="react-effect-detail" data-act="inspectstack" data-sid="${e.sid}" aria-label="Voir la fiche de ${escape(c.name)}">ⓘ Voir la fiche</button></li>`;
}
function inspectStackEffect(sid){
 if(!game||game.phase!=='reaction')return;
 const e=(game.stack||[]).find(x=>x.sid===sid),c=C[e?.id];if(!c)return;
 openModal(`<div class="modal-close-row">${modalCloseButtonHTML('Fermer l’aperçu de technologie')}</div><div class="kicker">TECHNOLOGIE ${e.owner==='p'?'ALLIÉE':'ADVERSE'} · INSTANTANÉE</div><h1>${escape(c.name)}</h1><p class="muted">${e.owner==='p'?'Jouée par vous':'Jouée par le Robot'} · ⚡ ${c.cost} d’énergie · ${e.countered?'Neutralisée':'En attente de résolution'}</p><div class="inspect-preview ${c.kind==='unit'?'':'tactical-wideart'}">${directArtwork(c)}</div><p class="help"><b>Effet :</b> ${escape(c.text)}</p><p class="help"><b>🎯 ${escape(reactionTargetLabel(e))}</b></p><p class="tiny">Cette consultation ne joue aucune carte et ne dépense aucune énergie.</p><button type="button" class="btn gold" data-act="close">Revenir aux technologies</button>`);
}

function selectedEnergyPreview(c){if(!game||!c)return '';const before=avail(game.p),after=Math.max(0,before-c.cost);return `<span class="energy-preview" aria-label="Coût ${c.cost} énergie, reste ${after} énergie"><span>Coût <strong>${c.cost} ⚡</strong></span><span class="energy-preview-sep">·</span><span>reste <strong>${after} ⚡</strong></span></span>`}
function selectedCardActionBar(){
 if(!game||ui.pick===null||!['main1','main2','reaction'].includes(game.phase))return '';
 const picks=multiSelection();
 if(picks.length>1){
  const cards=picks.map(i=>C[game.p.hand[i]]);const total=cards.reduce((n,c)=>n+c.cost,0);
  const sameKind=cards.length>0&&cards.every(c=>c&&c.kind===cards[0].kind);
  const compatible=sameKind&&cards.every(c=>c&&c.kind==='unit');
  const affordable=total<=avail(game.p);const valid=compatible&&affordable;
  const reason=!sameKind?'Types différents: sélection groupée interdite':!compatible?'Cartes unité uniquement: sélection groupée':!affordable?'Énergie insuffisante':'Ordre de sélection respecté';
  return `<div class="card-action-bar" role="region" aria-label="Sélection multiple de ${picks.length} cartes"><div class="card-action-main"><div class="card-action-info"><strong>${picks.length} cartes sélectionnées</strong><span>${escape(reason)}</span><span class="energy-preview">Coût total <strong>${total} ⚡</strong> · disponible <strong>${avail(game.p)} ⚡</strong></span><span class="tiny">${cards.map((c,i)=>`${i+1}. ${escape(c.name)}`).join('·')}</span></div></div><div class="card-action-buttons"><button type="button" class="btn gold" data-act="playgroup" ${valid?'':'disabled'}>▣ Jouer les ${picks.length} cartes</button><button type="button" class="btn" data-act="cancelselected">Annuler</button></div></div>`;
 }
if(!game||ui.pick===null||!['main1','main2','reaction'].includes(game.phase))return '';const c=C[game.p.hand[ui.pick]];if(!c)return '';const enough=c.cost<=avail(game.p);const reactionOnly=game.phase!=='reaction'&&['counter','shield'].includes(c.effect);const validReaction=game.phase!=='reaction'||(isInstant(c)&&(c.effect!=='shield'||legalTech('p',c,null)));const disabled=!enough||reactionOnly||!validReaction;const action=c.kind==='unit'||c.kind==='module'?'Poser':'Utiliser';const icon=c.kind==='unit'?'▣':c.kind==='module'?'⬡':'⚡';const state=ui.cardReady===true?'Cible activée · touchez la cible':reactionOnly?'Fenêtre Technologie uniquement':!validReaction?'Activation indisponible':!enough?'Énergie insuffisante':`${c.cost} ⚡ · prête à jouer`;return`<div class="card-action-bar" role="region" aria-label="Actions pour ${escape(c.name)}"><div class="card-action-main"><div class="card-action-preview" aria-hidden="true">${artwork(c)||art(c)}</div><div class="card-action-info"><strong>${escape(c.name)}</strong><span>${escape(state)}</span>${enough&&!reactionOnly?selectedEnergyPreview(c):''}</div></div><div class="card-action-extra"><button type="button" class="btn card-action-mini" data-act="inspecthand" data-i="${ui.pick}">ⓘ Fiche</button></div><div class="card-action-buttons">${ui.cardReady===true?`<button type="button" class="btn gold" disabled>◎ Cible activée</button>`:`<button type="button" class="btn gold" data-act="playselected" ${disabled?'disabled':''}>${icon} ${action}</button>`}<button type="button" class="btn" data-act="cancelselected">Annuler</button></div></div>`}
function stackUI(){if(game.phase!=='reaction')return '';const items=[...(game.stack||[])].reverse();const boostWaiting=items.some(e=>C[e.id]?.effect==='boost'&&!e.countered);const source={ai_spell:'Technologie adverse',player_main:'Votre technologie',player_attack:'Avant votre assaut',ai_combat:'Avant le combat défensif'}[game.reaction?.after]||'Combat';const options=game.p.hand.map((id,i)=>({c:C[id],i})).filter(x=>isInstant(x.c));return `<div class="reaction-panel" aria-label="Pile de technologies"><div class="reaction-head"><strong>⚡ TECHNOLOGIES EN COURS</strong><span>${escape(source)} · dernier effet résolu en premier</span></div>${items.length?`<ol class="reaction-stack">${items.map(reactionEffectItem).join('')}</ol>`:'<p class="tiny">Aucun effet en attente : vous pouvez encore activer une technologie avant le combat.</p>'}<div class="react-quick"><strong>Vos technologies disponibles</strong><div class="row">${options.length?options.map(({c,i})=>`<button class="btn sm" data-act="hand" data-i="${i}" ${c.cost>avail(game.p)||(c.effect==='shield'&&!legalTech('p',c,null))?'disabled':''}>⚡ ${escape(c.name)} · ${c.cost}</button>`).join(''):'<span class="tiny">Aucune technologie instantanée en main</span>'}</div></div><p class="tiny">⚡ Énergie non rechargée pendant la fenêtre Technologie. Les technologies ordinaires et les unités restent indisponibles.</p>${boostWaiting?'<p class="tiny" role="status">🎯 Surcadence en attente : l’ATQ ne change qu’après validation des effets. Pendant le tour adverse, ce bonus peut renforcer un bloqueur lors du combat, puis expire à la fin de ce tour.</p>':''}</div>`}


function refreshScrollIndicators(){
 for(const scroller of document.querySelectorAll('[data-scrollbelt]')){
  const shell=scroller.closest('.scroll-shell');if(!shell)continue;
  const left=shell.querySelector('[data-scroll-indicator="left"]'),right=shell.querySelector('[data-scroll-indicator="right"]');
  const overflow=scroller.scrollWidth>scroller.clientWidth+4;
  left?.classList.toggle('hidden',!overflow||scroller.scrollLeft<=4);
  right?.classList.toggle('hidden',!overflow||scroller.scrollLeft>=scroller.scrollWidth-scroller.clientWidth-4);
 }
}
let blockLinkScrollRaf=0;
function scheduleBlockLinkRefresh(){
 if(blockLinkScrollRaf||game?.phase!=='block'||!fxAllowed())return;
 blockLinkScrollRaf=requestAnimationFrame(()=>{
  blockLinkScrollRaf=0;
  const state=fxCollect();
  if(!state||game?.phase!=='block')return;
  fxSnapshot=state;
  fxDrawBlocks(state);
 });
}
function bindScrollIndicators(){for(const scroller of document.querySelectorAll('[data-scrollbelt]')){if(scroller.dataset.scrollBound)return;scroller.dataset.scrollBound='1';scroller.addEventListener('scroll',()=>{refreshScrollIndicators();scheduleBlockLinkRefresh()},{passive:true})}refreshScrollIndicators();scheduleBlockLinkRefresh()}

window.addEventListener('resize',scheduleBlockLinkRefresh,{passive:true});

/* CANDIDATE ÉQUILIBRAGE COMPLEXITÉ — sélection de combat sans saut de page. Conserve le scroll vertical et les deux bandes horizontales du terrain pendant le rerendu provoqué par la sélection/désélection d'un attaquant. */
function captureCombatView(){
 const belts={};
 document.querySelectorAll('[data-scrollbelt]').forEach(el=>{belts[el.dataset.scrollbelt]=el.scrollLeft||0});
 return {x:window.scrollX||0,y:window.scrollY||0,belts};
}
function restoreCombatView(view){
 if(!view)return;
 for(const [key,left] of Object.entries(view.belts||{})){
  const el=document.querySelector(`[data-scrollbelt="${key}"]`);
  if(el)el.scrollLeft=left;
 }
 window.scrollTo(view.x||0,view.y||0);
 refreshScrollIndicators();
}
function showPreserveCombatView(){
 const view=captureCombatView();
 const active=document.activeElement;
 const focus=active?.dataset?.act?{
  act:active.dataset.act,uid:active.dataset.uid,team:active.dataset.team,i:active.dataset.i,ability:active.dataset.ability,slot:[...document.querySelectorAll('.hand-slot')].indexOf(active.closest('.hand-slot'))
 }:null;
 show();
 restoreCombatView(view);
 // L'interface est reconstruite par show() ; garder un point de focus stable
 // et éviter qu'une touche Entrée provoque un saut de page.
 if(focus){
  const target=[...document.querySelectorAll('[data-act]')].find(el=>
   el.dataset.act===focus.act&&el.dataset.uid===focus.uid&&
   el.dataset.team===focus.team&&el.dataset.i===focus.i&&el.dataset.ability===focus.ability&&(focus.slot<0||[...document.querySelectorAll('.hand-slot')].indexOf(el.closest('.hand-slot'))===focus.slot)&&!el.disabled&&el.getClientRects().length);
  (target||document.querySelector('#phaseSection .row button:not([disabled])'))?.focus({preventScroll:true});
 }
 requestAnimationFrame(()=>restoreCombatView(view));
}

/* Lot 1B : opt-in de session, sans écriture de préférence ni changement de moteur. */
let ux1Wanted=false,ux1LayoutState=null,ux1PointerDown=false,ux1ResizePending=false,ux1Raf=0;
function ux1TrainingActive(){return !!(document.body.dataset.trainingStep|| (typeof fieldTraining!=='undefined'&&fieldTraining)|| (typeof fieldAttackTraining!=='undefined'&&fieldAttackTraining)|| (typeof fieldDefenseTraining!=='undefined'&&fieldDefenseTraining)|| (typeof fieldAbilityTraining!=='undefined'&&fieldAbilityTraining)|| (typeof fieldTechnologyTraining!=='undefined'&&fieldTechnologyTraining)|| (typeof fieldFullGameTraining!=='undefined'&&fieldFullGameTraining))}
/* POST-QA 3 : immersion mobile explicite, sans modification de l'état de jeu. */
let ux1MobileEpoch=0,ux1MobilePending=false,ux1MobileOwnFullscreen=false,ux1MobileOwnLock=false,ux1MobileExiting=false;
function ux1MobileDevice(){return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)|| (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function ux1MobileRelease(){
 ux1MobileEpoch++;
 if(ux1MobileOwnLock){ux1MobileOwnLock=false;try{screen.orientation?.unlock?.()}catch{}}
 if(ux1MobileOwnFullscreen){ux1MobileOwnFullscreen=false;if(document.fullscreenElement===document.documentElement){try{ux1MobileExiting=true;Promise.resolve(document.exitFullscreen?.()).catch(()=>{}).finally(()=>{ux1MobileExiting=false})}catch{ux1MobileExiting=false}}}
}
function ux1MobileCancel(){ux1Wanted=false;ux1MobileRelease();}
async function ux1MobileEnter(){
 const epoch=++ux1MobileEpoch;ux1MobilePending=true;
 const current=()=>epoch===ux1MobileEpoch&&ux1Wanted;
 let locked=false;
 try{
  if(!document.fullscreenElement&&typeof document.documentElement.requestFullscreen==='function'){
   try{await document.documentElement.requestFullscreen();if(document.fullscreenElement===document.documentElement)ux1MobileOwnFullscreen=true;}catch{}
  }
  if(!current()){ux1MobileRelease();return;}
  if(typeof screen.orientation?.lock==='function'){
   try{await screen.orientation.lock('landscape');ux1MobileOwnLock=true;locked=true;}catch{}
  }
  if(!current()){ux1MobileRelease();return;}
  ux1Schedule();
  if(!locked&&innerWidth<=innerHeight)toast('Tournez votre téléphone en paysage. La rotation automatique est indisponible ici.');
  else if(!document.fullscreenElement)toast('Plein écran natif indisponible : affichage adapté à l’espace disponible.');
  if(locked)setTimeout(()=>{if(current()){ux1Schedule();if(innerWidth<=innerHeight)toast('Tournez votre téléphone en paysage si la rotation automatique ne se déclenche pas.');}},1000);
 }finally{ux1MobilePending=false;}
}
function ux1MobileToggle(){
 if(ux1Wanted){ux1MobileCancel();ux1Layout();return;}
 if(ux1MobilePending||ux1MobileExiting){toast('La sortie du plein écran est en cours. Réessayez.');return;}
 ux1Wanted=true;
 if(ux1MobileDevice()){
  // Appel natif immédiatement dans le geste utilisateur, avant tout await externe.
  ux1MobileEnter().catch(()=>{if(ux1Wanted)toast('Rotation automatique indisponible. Tournez votre téléphone en paysage.');});
  ux1Layout();
 }else{ux1Layout();if(!ux1LayoutState)toast('Espace insuffisant : affichage classique conservé.');}
}
document.addEventListener('fullscreenchange',()=>{
 if(ux1MobileOwnFullscreen&&!document.fullscreenElement){ux1MobileCancel();ux1Schedule();}
 else if(ux1Wanted)ux1Schedule();
});
window.addEventListener('pagehide',()=>{ux1MobileCancel();});
function ux1EnsureToggle(){let b=document.getElementById('ux1Toggle');if(!b){b=document.createElement('button');b.type='button';b.id='ux1Toggle';b.className='btn sm';b.addEventListener('click',ux1MobileToggle);document.querySelector('.mast > .row')?.append(b)}return b}
function ux1UpdateToggle(){const b=ux1EnsureToggle();const hidden=!$('fieldSection')||ux1TrainingActive()||game?.phase==='finished';if(hidden&&(ux1MobileOwnFullscreen||ux1MobileOwnLock||ux1MobilePending)&&ux1Wanted)ux1MobileCancel();b.textContent=ux1Wanted?(ux1LayoutState?'Quitter le plein écran':'Annuler l’immersion'):'Plein écran';b.setAttribute('aria-pressed',String(!!ux1LayoutState));b.hidden=hidden}
function ux1Unpack(){const st=ux1LayoutState;if(!st)return;ux1LayoutState=null;document.body.classList.remove('ux1-immersive','ux1-a','ux1-b','ux1-real-cards','ux1-scale-cards');for(const slot of st.game.querySelectorAll('.hand-slot')){for(const k of ['--ux1-base-w','--ux1-base-h','--ux1-scaled-w','--ux1-scaled-h','--ux1-card-scale'])slot.style.removeProperty(k)}const g=$('game');if(st.game===g&&st.field.isConnected){g.replaceChildren(...st.nodes);st.phase.replaceChildren(...st.phaseNodes);st.main.replaceChildren(...st.mainNodes);st.row.replaceChildren(...st.rowNodes)}st.mast.append(st.mastRow);if(st.toggle)st.mastRow.append(st.toggle);ux1EnsureToggle();alignCardOverlayControls();}
/* Lot 1C : identity of a control includes its card and its ability, not merely the action. */
function ux1cKey(el){if(!el)return null;if(el.id==='ux1Toggle')return {id:'ux1Toggle'};if(el.matches?.('#ux1Info > summary'))return {summary:true};if(el.matches?.('#ux1Journal > summary'))return {journalSummary:true};if(el.id==='ux1JournalPanel')return {id:'ux1JournalPanel'};if(!el.dataset?.act)return null;const keys=['act','uid','team','i','key','value','ability','sid','id','mode'];const card=el.closest('.hand-slot')?.querySelector(':scope > button.card');return {data:Object.fromEntries(keys.map(k=>[k,el.dataset[k]??null])),card:card?Object.fromEntries(['act','uid','team','i'].map(k=>[k,card.dataset[k]??null])):null};}
function ux1cUsable(el){return !!(el?.isConnected&&el!==document.body&&!el.disabled&&!el.closest('[inert],[hidden],.hidden')&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden')}
function ux1cFind(key){if(!key)return null;if(key.id)return document.getElementById(key.id);if(key.summary)return document.querySelector('#ux1Info > summary');if(key.journalSummary)return document.querySelector('#ux1Journal > summary');const candidates=[...document.querySelectorAll('.wrap [data-act]')];const same=(el,k)=>{const a=ux1cKey(el);return a&&JSON.stringify(a)===JSON.stringify(k)};const direct=candidates.find(el=>ux1cUsable(el)&&same(el,key));if(direct)return direct;if(key.data?.act==='abilityinfo'&&key.card){const slot=[...document.querySelectorAll('#game .hand-slot')].find(e=>{const c=e.querySelector(':scope > button.card');return c&&Object.entries(key.card).every(([k,v])=>(c.dataset[k]??null)===v)});const info=slot?.querySelector(':scope > .card-info-control');if(ux1cUsable(info))return info;}return null;}
function ux1cReveal(el){const slot=el.closest('.hand-slot');const sc=slot?.closest('.creatures,#handSection');if(!slot||!sc)return;const r=el.getBoundingClientRect(),p=sc.getBoundingClientRect();if(r.left<p.left+2||r.right>p.right-2){slot.scrollIntoView({block:'nearest',inline:'start',behavior:'instant'});}const q=el.getBoundingClientRect(),wrap=el.closest('.wrap'),wr=wrap?.getBoundingClientRect();if(q.top<Math.max(0,wr?.top||0)||q.bottom>Math.min(innerHeight,wr?.bottom||innerHeight))el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});}
function ux1cFocus(el){if(!ux1cUsable(el))return false;el.focus({preventScroll:true});if(document.activeElement!==el)return false;ux1cReveal(el);const sc=el.closest('.creatures,#handSection,#phaseSection > .row,#ux1Drawer');if(sc){const r=el.getBoundingClientRect(),p=sc.getBoundingClientRect();if(r.left<p.left||r.right>p.right||r.top<p.top||r.bottom>p.bottom)el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});}return true;}
function ux1cAbilities(slot){const enabled=false;/* 23/12/2026 : pas de gros boutons de capacite ; les puces dans les cartes restent cliquables via les controles superposes */const controls=[...slot.querySelectorAll(':scope > .card-ability-control')];slot.classList.toggle('ux1c-abilities',enabled&&controls.length>0);if(enabled&&controls.length)slot.style.setProperty('--ux1c-cols',String(Math.min(3,controls.length)));else slot.style.removeProperty('--ux1c-cols');for(const b of controls){if(enabled){b.textContent=(CARD_ABILITY_ICONS[b.dataset.ability]||'◆')+' '+(CARD_ABILITY_LABELS[b.dataset.ability]||b.dataset.ability);b.style.removeProperty('display');b.style.removeProperty('left');b.style.removeProperty('top');b.style.removeProperty('width');b.style.removeProperty('height');}else{b.textContent='';}}return enabled;}
/* An open tools panel must not cover the next keyboard-focused control. No trap. */
document.addEventListener('focusin',e=>{for(const id of ['ux1Info','ux1Journal']){const d=document.getElementById(id);if(d?.open&&e.target.closest?.('.wrap')&&!d.contains(e.target)&&$('modal')?.classList.contains('hidden'))d.open=false;}});

let ux1cKeyboardInput=false;
document.addEventListener('keydown',()=>{ux1cKeyboardInput=true},true);
document.addEventListener('pointerdown',()=>{ux1cKeyboardInput=false},true);
document.addEventListener('focusin',e=>{if(ux1cKeyboardInput&&!ux1PointerDown&&e.target.matches?.('#game .ux1c-abilities > .card-ability-control'))ux1cReveal(e.target);});

function ux1Remember(){const active=document.activeElement;return {active,key:ux1cKey(active),immersive:!!ux1LayoutState,hand:$('handSection')?.scrollLeft||0,belts:[...document.querySelectorAll('[data-scrollbelt]')].map(e=>[e.dataset.scrollbelt,e.scrollLeft]),drawer:document.querySelector('#ux1Info')?.open||false,journal:document.querySelector('#ux1Journal')?.open||false,journalY:document.getElementById('ux1JournalPanel')?.scrollTop||0,command:document.querySelector('#phaseSection>.row')?.scrollLeft||0,commandY:document.querySelector('#phaseSection>.row')?.scrollTop||0}}
function ux1Restore(view){if(!view)return;const hand=$('handSection');if(hand)hand.scrollLeft=view.hand;for(const [id,left] of view.belts){const e=document.querySelector(`[data-scrollbelt="${id}"]`);if(e)e.scrollLeft=left}const row=document.querySelector('#phaseSection>.row');if(row){row.scrollLeft=view.command;row.scrollTop=view.commandY}const journalPanel=$('ux1JournalPanel');if(journalPanel&&$('ux1Journal')?.open)journalPanel.scrollTop=view.journalY||0;if(!$('modal').classList.contains('hidden'))return;if(ux1cFocus(view.active))return;const dest=ux1cFind(view.key);if(ux1cFocus(dest))return;if(view.key&&(view.immersive||view.active?.closest?.('#game'))){ux1cFocus($('game').querySelector('#phaseSection .row button:not([disabled])'))||ux1cFocus(ux1EnsureToggle());}}

function ux1Useful(){const v=window.visualViewport,w=Math.floor(Math.min(innerWidth,v?.width||innerWidth)),h=Math.floor(Math.min(innerHeight,v?.height||innerHeight));const probe=document.createElement('div');probe.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';document.body.append(probe);const c=getComputedStyle(probe),x=parseFloat(c.paddingLeft)+parseFloat(c.paddingRight),y=parseFloat(c.paddingTop)+parseFloat(c.paddingBottom);probe.remove();return {w:w-x,h:h-y}}
function ux1JournalControl(view,info){
 const journal=document.createElement('details');journal.id='ux1Journal';
 const summary=document.createElement('summary');summary.className='btn';summary.setAttribute('aria-label','Agrandir ou réduire le journal');
 const label=document.createElement('span');label.id='ux1JournalLabel';label.textContent='Journal';
 const preview=document.createElement('span');preview.id='ux1JournalPreview';preview.textContent=game.log?.length?battleJournalLine(game.log[0]):'Aucun événement';preview.setAttribute('aria-hidden','true');
 summary.append(label,preview);
 const panel=document.createElement('div');panel.id='ux1JournalPanel';panel.setAttribute('role','region');panel.setAttribute('aria-label','Journal de bataille');panel.tabIndex=0;
 const source=document.querySelector('#logSection .log');if(source)panel.append(source.cloneNode(true));else{const empty=document.createElement('p');empty.textContent='Aucun événement';panel.append(empty);}
 journal.append(summary,panel);journal.open=!view?.drawer&&!!view?.journal;
 journal.addEventListener('toggle',()=>{if(journal.open)info.open=false;else if(panel.contains(document.activeElement))summary.focus({preventScroll:true});});
 info.addEventListener('toggle',()=>{if(info.open)journal.open=false;});
 journal.addEventListener('keydown',e=>{if(e.key==='Escape'&&journal.open&&$('modal').classList.contains('hidden')){e.preventDefault();e.stopPropagation();journal.open=false;summary.focus({preventScroll:true});}});
 return journal;
}
function ux1Pack(mode,view,h){const g=$('game'),field=$('fieldSection'),phase=$('phaseSection'),main=phase.querySelector('.phase-main'),row=phase.querySelector(':scope>.row'),mast=document.querySelector('.mast'),mastRow=mast.querySelector(':scope>.row'),hand=$('handSection');const nodes=[...g.children],phaseNodes=[...phase.children],mainNodes=[...main.children],rowNodes=[...row.children];const cardSizes=[...g.querySelectorAll('.hand-slot')].map(slot=>{const card=slot.querySelector(':scope > button.card');return {slot,w:card?.offsetWidth||slot.offsetWidth,h:card?.offsetHeight||slot.offsetHeight}}).filter(x=>x.w>0&&x.h>0);
 ux1LayoutState={game:g,field,phase,main,row,mast,mastRow,nodes,phaseNodes,mainNodes,rowNodes,mode,cardSizes};document.body.classList.add('ux1-immersive','ux1-'+mode,'ux1-real-cards','ux1-scale-cards');
 for(const {slot,w,h} of cardSizes){slot.style.setProperty('--ux1-base-w',w+'px');slot.style.setProperty('--ux1-base-h',h+'px');slot.style.setProperty('--ux1-scaled-w',w+'px');slot.style.setProperty('--ux1-scaled-h',h+'px');slot.style.setProperty('--ux1-card-scale','1')}document.body.style.setProperty('--ux1-useful-height',h+'px');const top=document.createElement('div');top.id='ux1Top';const title=document.createElement('div');title.id='ux1Title';title.setAttribute('role','region');title.setAttribute('aria-label','Tour et phase');title.append(main.querySelector('.phase-title'),main.querySelector('.turn-compact'));const details=document.createElement('details');details.id='ux1Info';const summary=document.createElement('summary');summary.className='btn';summary.textContent='Infos et outils';const drawer=document.createElement('div');drawer.id='ux1Drawer';details.append(summary,drawer);const toggle=ux1EnsureToggle();ux1LayoutState.toggle=toggle;const journal=ux1JournalControl(view,details);top.append(title,journal,details,toggle);const handWrap=document.createElement('section');handWrap.id='ux1Hand';handWrap.setAttribute('aria-label','Votre main');const handTitle=nodes.find(e=>e.classList.contains('section-title'));if(handTitle)handWrap.append(handTitle);handWrap.append(hand);const end=document.createElement('div');end.className='ux1-end';const endButton=row.querySelector('[data-act="end"],[data-act="quickend"]');if(endButton)end.append(endButton);const selected=nodes.find(e=>e.classList.contains('card-action-bar'));if(selected)row.prepend(selected);if(['main1','main2'].includes(game.phase)){const hint=document.createElement('p');hint.className='ux1-turn-guidance';hint.setAttribute('role','note');hint.textContent='Posez une unité ou une installation, ou activez une technologie selon votre énergie disponible.';row.append(hint);}phase.replaceChildren(row,end);const extras=nodes.filter(e=>![field,phase,hand,handTitle,selected].includes(e));const pile=extras.find(e=>e.classList.contains('reaction-panel'));if(pile)summary.textContent='Pile · '+(game.stack?.length||0)+' / Infos';drawer.append(main,...extras,mastRow);g.replaceChildren(top,field,handWrap,phase);details.open=!!view?.drawer;details.addEventListener('toggle',()=>{if(!details.open&&drawer.contains(document.activeElement))summary.focus({preventScroll:true})});summary.addEventListener('keydown',e=>{if(e.key==='Escape'){details.open=false;summary.focus();e.stopPropagation()}});drawer.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('modal').classList.contains('hidden')){e.preventDefault();e.stopPropagation();details.open=false;summary.focus()}});ux1Restore(view);}
// P1 : chaque rangée détermine l'échelle uniforme, jamais une seconde maquette.
function ux1FitCards(){
 if(!ux1LayoutState)return;
 for(const {slot,w,h} of ux1LayoutState.cardSizes){
  const sc=slot.closest('.creatures,#handSection');if(!sc)continue;
  const c=getComputedStyle(sc);
  const height=Math.max(1,sc.clientHeight-parseFloat(c.paddingTop||0)-parseFloat(c.paddingBottom||0)-2);
  const width=Math.max(1,sc.clientWidth-parseFloat(c.paddingLeft||0)-parseFloat(c.paddingRight||0)-2);
  const scale=Math.min(1,height/h,width/w);
  slot.style.setProperty('--ux1-card-scale',String(scale));
  slot.style.setProperty('--ux1-scaled-w',(w*scale)+'px');slot.style.setProperty('--ux1-scaled-h',(h*scale)+'px');
 }
 alignCardOverlayControls();
}
function ux1GeometryOK(){
 const g=$('game'),f=$('fieldSection'),h=$('handSection'),p=$('phaseSection');if(!g||!f||!h||!p)return false;
 const r=g.getBoundingClientRect(),inside=e=>{const b=e.getBoundingClientRect();return b.width>0&&b.height>0&&b.left>=r.left-2&&b.right<=r.right+2&&b.top>=r.top-2&&b.bottom<=r.bottom+2};
 if(![f,h,p,...f.querySelectorAll('.creatures'),...f.querySelectorAll('.base-station')].every(inside))return false;
 for(const sc of [...f.querySelectorAll('.creatures'),h]){
  const sr=sc.getBoundingClientRect();
  for(const slot of sc.querySelectorAll('.hand-slot')){
   const act=slot.querySelector(':scope > .card');if(!act)continue;
   const b=act.getBoundingClientRect();
   if(b.width<=0||b.height<=0||b.top<sr.top-3||b.bottom>sr.bottom+3)return false;
  }
 }
 const end=p.querySelector('.ux1-end button');if(end&&!inside(end))return false;
 const row=p.querySelector(':scope>.row'),rr=row.getBoundingClientRect();
 for(const btn of row.querySelectorAll('button')){
  if(!btn.getClientRects().length)continue;const b=btn.getBoundingClientRect();
  if(b.width<43.9||b.height<43.9||b.width>rr.width+2)return false;
 }
 return true;
}
function ux1RealCardsTry(){ux1FitCards();return ux1GeometryOK();}
let ux1LastFailure='';
function ux1Layout(restoreView=null){
 const view=restoreView||ux1Remember();const {w,h}=ux1Useful();
 const allowed=ux1Wanted&&game&&$('fieldSection')&&game.phase!=='finished'&&!ux1TrainingActive()&&w>h&&w>=320&&h>=180;
 const mobileShort=innerHeight<=560;
 const modes=allowed?(mobileShort?['b']:(w>=800?['b','a']:['a','b'])):[];
 ux1Unpack();ux1UpdateToggle();
 if(!allowed){
  alignCardOverlayControls();ux1Restore(view);
  if(ux1Wanted&&!ux1MobilePending&&w>h&&!ux1TrainingActive()&&game?.phase!=='finished'){
   ux1MobileCancel();ux1UpdateToggle();if(ux1LastFailure!=='space'){ux1LastFailure='space';toast('Espace utile insuffisant pour l’immersion.');}
  }
  return;
 }
 for(const mode of modes){
  ux1Pack(mode,view,h);if(ux1RealCardsTry()){
   ux1LastFailure='';ux1UpdateToggle();ux1Restore(view);alignCardOverlayControls();refreshScrollIndicators();scheduleBlockLinkRefresh();return;
  }
  ux1Unpack();
 }
 ux1Restore(view);
 if(!ux1MobilePending){ux1MobileCancel();if(ux1LastFailure!=='geometry'){ux1LastFailure='geometry';toast('Immersion indisponible : espace ou commandes insuffisants.');}}
 ux1UpdateToggle();
}
function ux1Schedule(){if(ux1PointerDown||!$('modal')?.classList.contains('hidden')){ux1ResizePending=true;return}if(ux1Raf)return;ux1ResizePending=false;ux1Raf=requestAnimationFrame(()=>{ux1Raf=0;if(!ux1PointerDown&&$('modal')?.classList.contains('hidden'))ux1Layout();else ux1ResizePending=true})}
window.addEventListener('resize',ux1Schedule,{passive:true});window.visualViewport?.addEventListener('resize',ux1Schedule,{passive:true});
document.addEventListener('pointerdown',()=>{ux1PointerDown=true},true);for(const type of ['pointerup','pointercancel'])document.addEventListener(type,()=>{ux1PointerDown=false;if(ux1ResizePending)setTimeout(ux1Schedule,0)},true);

function placeHandToolsBelowHand(){const hand=document.getElementById('handSection');if(!hand)return;const sort=document.querySelector('#game > .hand-controls');const energy=document.querySelector('#game > .ux2b-energy-panel');const guide=document.querySelector('#game > .card-color-guide');if(sort&&energy&&guide)hand.after(sort,energy,guide);}
let phaseCollapsedState=true;
function phaseCollapsed(){return phaseCollapsedState;}
function setPhaseCollapsed(v){phaseCollapsedState=!!v;}
function phaseCollapseToggleHTML(){const collapsed=phaseCollapsed();return `<button type="button" id="phaseCollapseToggle" class="btn sm phase-guide-toggle disclosure-arrow-toggle" data-act="phasecollapse" aria-controls="phaseProgress phaseGuide phaseCompact" aria-expanded="${collapsed?'false':'true'}" aria-label="${collapsed?'Afficher les détails du tour':'Réduire le cadre du tour'}" title="${collapsed?'Afficher les détails du tour':'Réduire le cadre du tour'}">${collapsed?'▸':'▾'}</button>`;}
document.addEventListener('click',e=>{const btn=e.target.closest?.('[data-act="phasecollapse"]');if(!btn)return;e.preventDefault();const collapsed=!phaseCollapsed();setPhaseCollapsed(collapsed);for(const id of ['phaseProgress','phaseGuide','phaseCompact']){const el=document.getElementById(id);if(el)el.hidden=collapsed;}btn.setAttribute('aria-expanded',String(!collapsed));btn.setAttribute('aria-label',collapsed?'Afficher les détails du tour':'Réduire le cadre du tour');btn.setAttribute('title',collapsed?'Afficher les détails du tour':'Réduire le cadre du tour');btn.textContent=collapsed?'▸':'▾';});
let handHintCollapsedState=true;
function handHintCollapsed(){return handHintCollapsedState;}
function setHandHintCollapsed(v){handHintCollapsedState=!!v;}
function handHintToggleHTML(){const collapsed=handHintCollapsed();return `<button type="button" id="handHintToggle" class="btn sm hand-hint-toggle disclosure-arrow-toggle" data-act="handhint" aria-controls="handHint" aria-expanded="${collapsed?'false':'true'}" aria-label="${collapsed?'Afficher l’aide de la main':'Masquer l’aide de la main'}" title="${collapsed?'Afficher l’aide de la main':'Masquer l’aide de la main'}">${collapsed?'▸':'▾'}</button>`;}
document.addEventListener('click',e=>{const btn=e.target.closest?.('[data-act="handhint"]');if(!btn)return;e.preventDefault();const collapsed=!handHintCollapsed();setHandHintCollapsed(collapsed);const hint=document.getElementById('handHint');if(hint)hint.hidden=collapsed;btn.setAttribute('aria-expanded',String(!collapsed));btn.setAttribute('aria-label',collapsed?'Afficher l’aide de la main':'Masquer l’aide de la main');btn.setAttribute('title',collapsed?'Afficher l’aide de la main':'Masquer l’aide de la main');btn.textContent=collapsed?'▸':'▾';});
function show(options={}){if(game?.phase==='finished'&&!v02Training()&&!v02Reports.has(game)){v02FinishView(game,options);return;}const ux2bRestoreFocus=document.activeElement?.id==='ux2bEnergyToggle'?'toggle':document.activeElement?.matches('#energySection .energy-help > summary')?'help':null;const ux2bHelpOpen=!!document.querySelector('#energySection .energy-help')?.open;const ux1View=ux1Remember();ux1Unpack();if(!game||!['main1','main2'].includes(game.phase))ui.multiPicks=[];const oldField=$('fieldSection');if(oldField)oldField.querySelectorAll('.fx-block-layer,.fx-beam-layer').forEach(el=>el.remove());document.body.classList.toggle('ui-target-selected',ui.pick!==null||ui.blockUnit!==null||ui.unitPick!==null);const fxPrevious=fxSnapshot;const previousHandScroll=$('handSection')?.scrollLeft||0;if(!game){$('game').innerHTML=`<div class="glass" style="text-align:center;padding:40px"><h1>CONQUÊTE DE L’ÉNERGIE</h1><p>Science-fiction tactique, ${DECK_SIZE} cartes, énergie électrique rechargée avec +1 de capacité par tour et terrain sans limites.</p><button data-act="new" class="btn gold">Commencer</button></div>`;openHome();return}const p=game.p,a=game.a,phaseMap={main1:'PHASE PRINCIPALE I',select_attack:'DÉCLARATION DES ATTAQUANTS',main2:'PHASE PRINCIPALE II',block:'DÉCLARATION DES BLOQUEURS',reaction:'FENÊTRE TECHNOLOGIE',ai:'TOUR ADVERSE',finished:'FIN DE PARTIE'};$('game').innerHTML=`<div class="stats" id="basesSection"><button type="button" class="glass stat base-summary ${ux2bHealLegal()?'healing-target':''}" data-act="base" aria-label="Base ${escape(FA[p.fid].short)}, ${p.hp} points de vie sur 20. ${ux2bHealLegal()?'Cliquez pour soigner avec Nano-réparation.':'Nano-réparation : base alliée.'}"><div><div class="tiny">VOTRE BASE · ${FA[p.fid].short}</div><strong class="life">♥ ${p.hp} / 20 PV</strong></div><div class="tiny">🖐 ${p.hand.length} en main<br>🃏 ${p.deck.length} en pioche</div></button><div class="glass stat enemy"><div><div class="tiny">BASE ADVERSE · ${FA[a.fid].short}</div><strong class="life">♥ ${a.hp} / 20 PV</strong></div><div class="tiny">🖐 ${a.hand.length} en main<br>🃏 ${a.deck.length} en pioche</div></div></div><div class="phase" id="phaseSection"><div class="phase-main">${phaseCollapseToggleHTML()}<div class="phase-title">${ux2bPhaseTitle()}</div>${phaseProgress()}<div class="guide" id="phaseGuide"${phaseCollapsed()?' hidden':''}>${escape(guidance())}</div><div class="turn-compact" id="phaseCompact"${phaseCollapsed()?' hidden':''}><span>⚡ ${avail(p)}/${goldCapacity(p)}</span><span>🖐 ${p.hand.length}</span><span aria-label="${p.units.filter(u=>!u.exhaust).length} unités non engagées">▣ ${p.units.filter(u=>!u.exhaust).length} non eng.</span></div></div><div class="row">${actions()}</div></div>${stackUI()}<div class="battlefield ${targetingMode?'targeting-mode':''}" id="fieldSection"><div id="combatFx" class="combat-fx" aria-hidden="true"></div>${targetPrompt()?`<div class="target-prompt" role="status">${escape(targetPrompt())}</div>`:''}${baseStation(a,'a')}${unitField(a,'a')}<div class="central" data-act="fieldempty"><div class="field-empty-cancel-hint">Touchez ici pour annuler la sélection</div></div>${unitField(p,'p')}${baseStation(p,'p')}</div><section class="ux2b-energy-panel" aria-label="Détails de l’énergie"><button type="button" class="btn" id="ux2bEnergyToggle" aria-controls="energySection" aria-expanded="false">Détails de l’énergie</button><div class="economy" id="energySection" hidden>${resource(p,'p')}${resource(a,'a')}<details class="energy-help"><summary>Comprendre l’énergie ⚡</summary><p>La capacité maximale augmente de +1 au début de votre tour. Votre réserve se recharge entièrement à chaque tour ; les cartes jouées dépensent leur coût. Le second joueur peut recevoir un bonus temporaire au premier tour.</p></details></div></section><div class="section-title"><span class="hand-title-head">${handHintToggleHTML()}<span>VOTRE MAIN · ${p.hand.length} CARTES</span></span><span class="tiny" id="handHint"${handHintCollapsed()?' hidden':''}>Touchez plusieurs cartes pour les sélectionner · touchez à nouveau pour retirer</span>${['main1','main2'].includes(game.phase)?'<span class="hand-turn-guidance" role="note">Posez une unité ou une installation, ou activez une technologie selon votre énergie disponible.</span>':''}</div>${ui.pick!==null&&ui.cardReady===true&&C[p.hand[ui.pick]]?.effect==='heal'?`<div class="quick-heal"><span>🔧 Nano-réparation sélectionnée · Base ${p.hp}/20 PV${ux2bHealLegal()?'':' · Soin indisponible'}</span><button type="button" class="btn ${ux2bHealLegal()?'gold':''}" data-act="base">${ux2bHealLegal()?'♥ Soigner ma base':'Vérifier le soin'}</button></div>`:''}${cardPaletteLegend()}${handSortControls()}<div class="hand" id="handSection">${p.hand.length?handDisplayEntries().map(e=>cardHand(e.id,e.index)).join(''):'<div class="empty">Votre main est vide</div>'}</div>${selectedCardActionBar()}<div class="lower" id="logSection"><div class="glass"><b class="tiny journal-heading">Journal</b><div class="log">${game.log.map(q=>`<p class="${q.who==='p'?'user':q.who==='a'?'ai':''}"><strong>${escape(battleJournalActor(q))} :</strong> ${escape(battleJournalText(q))}</p>`).join('')}</div></div><div class="glass"><b class="tiny">INFORMATIONS STRATÉGIQUES</b><p class="help">Lorsque vous jouez une carte, son coût est soustrait de votre énergie disponible. Au début de votre prochain tour, votre réserve est totalement rechargée et sa capacité augmente de 1 unité d’énergie. Exemple : tour 3 = 3 ⚡, achat de 2 = 1 ⚡, tour 4 = 4 ⚡. Les unités survivent d’un tour à l’autre.</p><p class="help">Compétences : <b>Vol</b>, <b>Blindage</b>, <b>Anti-aérien</b>, <b>Rapidité</b>, <b>Percée</b>, <b>Furtivité</b>, <b>Détection</b>, <b>Commandement</b>, <b>Régénération</b>, <b>Sabotage</b> et <b>Réplication</b>.</p><div class="row"><button class="btn sm" data-act="guide">📖 Guide & choix de faction</button><span class="pill">🏆 ${saved.stats.win} victoires</span><span class="pill">✖ ${saved.stats.loss} défaites</span></div></div></div>${ux2bModuleDetails()}`;placeHandToolsBelowHand();if($('handSection'))$('handSection').scrollLeft=previousHandScroll;ux1Layout(ux1View);ux2bBindEnergy(ux2bRestoreFocus,ux2bHelpOpen);alignCardOverlayControls();if(ux1View.key&&!ux1cUsable(document.activeElement))ux1Restore(ux1View);fxAfterRender(fxPrevious);playCardFxAfterRender();bindScrollIndicators();performPendingRecenter();if(pendingCombatFx){const cue=pendingCombatFx;pendingCombatFx=null;requestAnimationFrame(()=>showCombatFx(cue))}deferredGameRender=false;if(game.phase==='finished'&&!options.suppressFinishedDialog)finishedModal();if(!options.skipPersist)persist()}
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('hidden');clearTimeout(toast.time);toast.time=setTimeout(()=>el.classList.add('hidden'),2600)}
/* Navigation : un seul état dérivé du DOM, sans observateur global. */
let homeNavigation=false,buildingHome=false;
const navigationFocus={home:null,game:null,ux1c:null};
function navigationView(){
 const host=$('modal');
 if(!host||host.classList.contains('hidden'))return 'game';
 if(host.querySelector(':scope >.home-modal'))
  return host.querySelector(':scope >.home-secondary-layer')?'home-secondary':'home';
 return 'game-dialog';
}
function focusableIn(panel){
 return [...panel.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
   .filter(el=>!el.closest('[hidden],.hidden,[inert]')&&el.getClientRects().length);
}
function focusDialog(panel){
 if(!panel)return;
 panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
 panel.setAttribute('tabindex','-1');
 const heading=panel.querySelector('h1,h2');
 if(heading){if(!heading.id)heading.id='tech-dialog-title';panel.setAttribute('aria-labelledby',heading.id);panel.removeAttribute('aria-label')}
 else{panel.setAttribute('aria-label',panel.classList.contains('home-modal')?'Accueil TECHNOLOGIE':'Fenêtre TECHNOLOGIE');panel.removeAttribute('aria-labelledby')}
 panel.focus({preventScroll:true});
}
function syncNavigationLayers(){setTimeout(()=>window.TechnologieAudio?.syncMusic?.(),0);
 const host=$('modal'),view=navigationView();
 if(!host)return view;
 host.dataset.view=view;
 homeNavigation=view==='home'||view==='home-secondary';
 const isHome=homeNavigation,hasSecondary=view==='home-secondary';
 document.body.classList.toggle('home-open',isHome);
 document.body.classList.toggle('home-secondary-open',hasSecondary);
 const background=document.querySelector('body >.wrap');
 if(background)background.inert=view!=='game';
 const home=host.querySelector(':scope >.home-modal');
 if(home){home.inert=hasSecondary;home.setAttribute('aria-modal',String(!hasSecondary));}
 if(view!=='game'){
  const panel=modalPanel();
  if(panel){panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
   if(!panel.hasAttribute('aria-label')&&!panel.hasAttribute('aria-labelledby'))panel.setAttribute('aria-label',hasSecondary?'Rubrique TECHNOLOGIE':'Accueil TECHNOLOGIE');}
 }
 return view;
}
function restoreNavigationFocus(target,container){
 const valid=target?.isConnected&&!target.closest('[inert]')&&target.getClientRects().length;
 const destination=valid?target:(container&&focusableIn(container)[0]);
 if(destination)destination.focus({preventScroll:true});
}
function trapDialogTab(e){
 const panel=modalPanel();if(!panel)return;
 const items=focusableIn(panel);
 if(!items.length){e.preventDefault();panel.focus({preventScroll:true});return}
 const first=items[0],last=items[items.length-1];
 if(e.shiftKey&&(document.activeElement===first||!panel.contains(document.activeElement))){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&(document.activeElement===last||!panel.contains(document.activeElement))){e.preventDefault();first.focus()}
}
// Reprise explicite : aucune fenêtre de résultat ni écriture de sauvegarde au premier rendu.
function resumeGameFromHome(){
 if(!game)return 'home';
 if([game.p,game.a].some(x=>[...x.deck,...x.hand].some(id=>C[id]?.kind==='token'))){toast('Partie non conforme: auxiliaire dans la main ou le deck. Exportez la sauvegarde avant de commencer une nouvelle partie.');return 'home'}
 if(deferredGameRender)show({suppressFinishedDialog:true,skipPersist:true});
 hideModal();
 return 'game';
}
function closeActiveNavigationLayer(){
 const view=navigationView();
 if(view==='home-secondary'||view==='game-dialog')return returnToNavigationOrigin();
 // Ne pas faire disparaître l'accueil initial sans partie jouable derrière.
 if(view==='home'&&game)return resumeGameFromHome();
 return view;
}
function modalPanel(){
 const host=$('modal');if(!host)return null;
 return host.querySelector(':scope >.home-secondary-layer >.modal')||host.querySelector(':scope >.modal');
}
function homeBackdropPresent(){
 const host=$('modal');return !!(homeNavigation&&host?.querySelector(':scope >.home-modal'));
}
function returnToNavigationOrigin(){
 const host=$('modal');
 if(navigationView()==='home-secondary'){
  host.querySelector(':scope >.home-secondary-layer')?.remove();
  host.dataset.kind='home';host.classList.remove('hidden');
  syncNavigationLayers();
  const home=host.querySelector(':scope >.home-modal');
  restoreNavigationFocus(navigationFocus.home,home);
  navigationFocus.home=null;
  return 'home';
 }
 if(navigationView()==='home')return 'home';
 hideModal();
 return 'game';
}
function isSecondaryModalControl(button){
 return !!button?.closest('#modal.modal')&&!button.closest('.home-modal');
}
function openModal(html){
 const host=$('modal');
 const origin=document.activeElement;
 if(!buildingHome&&homeBackdropPresent()){
  if(!host.querySelector(':scope >.home-secondary-layer')){
   const home=host.querySelector(':scope >.home-modal');
   navigationFocus.home=home?.contains(origin)?origin:home?.querySelector('[data-act]')||null;
  }
  host.querySelector(':scope >.home-secondary-layer')?.remove();
  const layer=document.createElement('div');
  layer.className='home-secondary-layer';
  layer.innerHTML=`<div class="modal">${html}</div>`;
  host.appendChild(layer);
  host.dataset.kind='secondary';host.classList.remove('hidden');
  const panel=layer.querySelector('.modal');
  focusDialog(panel);syncNavigationLayers();
  return panel;
 }
 if(!buildingHome&&origin?.closest?.('.wrap')){navigationFocus.game=origin;navigationFocus.ux1c=ux1cKey(origin);}
 host.dataset.kind='';
 host.innerHTML=`<div class="modal">${html}</div>`;
 host.classList.remove('hidden');
 const panel=host.querySelector(':scope >.modal');
 focusDialog(panel);syncNavigationLayers();
 return panel;
}
function hideModal(){
 const host=$('modal');if(!host)return;
 const origin=navigationFocus.game,key=navigationFocus.ux1c;
 const restoreAbilityCue=host.dataset.kind==='abilityInfo'&&fieldAbilityTraining?.awaitingClose;
 if(restoreAbilityCue)fieldAbilityTraining.awaitingClose=false;
 host.classList.add('hidden');host.replaceChildren();host.dataset.kind='';
 navigationFocus.home=null;navigationFocus.game=null;navigationFocus.ux1c=null;
 syncNavigationLayers();
 if(!ux1cFocus(origin)&&!ux1cFocus(ux1cFind(key)))restoreNavigationFocus(origin,document.querySelector('.wrap'));
 if(restoreAbilityCue)requestAnimationFrame(abilitiesTrainingFocus);
 if(ux1Wanted)ux1Schedule();
}
function normalizeCloseLabel(text){
 return String(text||'').replace(/[✕×]/g,'').replace(/\s+/g,'').trim().toLowerCase();
}
function modalCloseButtonHTML(ariaLabel,action='close'){
 const label=escape(ariaLabel||'Fermer');
 const raw=action||'close';
 const isClose=raw==='close';
 const act=isClose?'close':'modalclose';
 const closeAct=isClose?'':` data-close-act="${escape(raw)}"`;
 return `<button type="button" class="modal-close-x" data-act="${act}"${closeAct} aria-label="${label}" title="Fermer"><span aria-hidden="true">×</span></button>`;
}
window.modalCloseButtonHTML=modalCloseButtonHTML;
function decorateSecondaryPage(panel){
 if(!panel)return panel;
 panel.classList.add('secondary-page-modal');
 /* La fiche détaillée de l'Encyclopédie possède sa propre hiérarchie :
    Accueil explicite, fermeture vers la Collection, retour aux cartes. */
 if(panel.querySelector('.encyclopedia.codex-detail'))return panel;

 /* Nettoie uniquement les anciens boutons "Fermer". */
 panel.querySelectorAll('button[data-act="close"]').forEach(btn=>{
  const label=normalizeCloseLabel(btn.textContent);
  /* La fiche contient déjà une sortie « Reprendre la partie » équivalente à Fermer. */
  if(label==='fermer'||(label==='reprendre la partie'&&btn.closest('.codex-detail-actions')))btn.remove();
 });

 const pageKicker=panel.querySelector('.kicker');if(pageKicker)pageKicker.classList.add('secondary-page-top-kicker');
 const topButton=document.createElement('button');
 topButton.type='button';
 topButton.className='modal-close-x';
 topButton.dataset.act='close';
 topButton.setAttribute('aria-label','Fermer cette page');
 topButton.setAttribute('title','Fermer');
 topButton.innerHTML='<span aria-hidden="true">×</span>';

 /* Titre à gauche, fermeture à droite. */
 const title=panel.querySelector('h1')||panel.querySelector('h2');
 if(title){
  const row=document.createElement('div');
  row.className='secondary-page-title-row';
  title.parentNode.insertBefore(row,title);
  row.appendChild(title);
  panel.insertBefore(topButton,panel.firstChild);
 }else{
  const fallback=document.createElement('div');
  fallback.className='secondary-page-close secondary-page-close-top';
  fallback.appendChild(topButton);
  panel.prepend(fallback);
 }

 /* Footer unique : ne déplace que les vraies actions de fin de page. */
 const footer=document.createElement('div');
 footer.className='secondary-page-footer';

 let actionRow=
   panel.querySelector('[data-footer-actions]')||
   panel.querySelector('.codex-detail-actions')||
   panel.querySelector('.home-tutorial-actions')||
   panel.querySelector('.row.tg-actions');

 /* Nouvelle partie : sa dernière rangée d'actions contient "Commencer la partie". */
 if(!actionRow){
  const startButton=panel.querySelector('button[data-act="start"]');
  if(startButton)actionRow=startButton.closest('.row');
 }
 /* L'atelier conserve ses actions de fin de page dans le même pied. */
 if(!actionRow){
  const deckDone=panel.querySelector('button[data-act="deckdone"]');
  if(deckDone)actionRow=deckDone.closest('.row');
 }

 if(actionRow){
  actionRow.classList.add('secondary-page-footer-actions');
  footer.appendChild(actionRow);
 }

 /* Certaines pages ont des actions de fin sans conteneur dédié. */
 const looseActs=['legal'];
 const looseButtons=[...panel.querySelectorAll(looseActs.map(a=>`button[data-act="${a}"]`).join(','))]
   .filter(btn=>!btn.closest('.secondary-page-title-row')&&!btn.closest('.secondary-page-footer'));
 if(looseButtons.length){
  let looseRow=actionRow;
  if(!looseRow){
   looseRow=document.createElement('div');
   looseRow.className='row secondary-page-footer-actions';
   footer.appendChild(looseRow);
   actionRow=looseRow;
  }
  looseButtons.forEach(btn=>looseRow.appendChild(btn));
 }

 /* La nouvelle partie termine par son action principale à gauche de Fermer, évitant un dernier rang isolé sur les petits écrans. */
 if(actionRow){
  const startButton=actionRow.querySelector('button[data-act="start"]');
  if(startButton)actionRow.appendChild(startButton);
 }
 const closeWrap=document.createElement('div');
 closeWrap.className='secondary-page-footer-close';
 closeWrap.innerHTML='<button type="button" class="btn sm secondary-page-footer-btn" data-act="close" aria-label="Fermer cette page">Fermer</button>';
 /* Une seule ligne flex partagée : le bouton Fermer reste à droite des autres actions. Si la largeur manque, flex-wrap applique le retour à la ligne naturellement. */
 if(actionRow)actionRow.appendChild(closeWrap);
 else footer.appendChild(closeWrap);
 panel.append(footer);
 return panel;
}
function openPageModal(html){
 return decorateSecondaryPage(openModal(html));
}
/* TECHNOLOGIE — charte visuelle des unités. Lecture seule, issue de l'audit de 105 portraits. */
const UNIT_COLOR_CHARTER = [{"id":"helios","name":"Empire Hélios","n":16,"identity":"Militaire impérial","materials":"Bleu marine, armures acier et surfaces argentées.","lighting":"Lumières cyan; touches dorées sur certains grades et insignes.","differentiation":"Uniformes, blindages, insignes et flotte militaire: éviter de confondre ses drones avec ceux du Nexus.","examples":["h16","h3"],"palette":[["#1F3048","Bleu marine","dominant"],["#6E7587","Acier","matériau"],["#2F87CA","Bleu armure","secondaire"],["#C19C71","Or insigne","accent"]]},{"id":"nyx","name":"Faune Ferrique","n":18,"identity":"Créatures mécaniques","materials":"Châssis sombres, chrome, métal nervuré et carapaces violettes.","lighting":"Énergie et yeux violet-magenta; nuances lavande.","differentiation":"Conserver les silhouettes animales et biomécaniques: le violet n’exige pas de repeindre chaque surface de métal.","examples":["n17","n2"],"palette":[["#1C1326","Acier sombre","dominant"],["#593D7A","Violet","structure"],["#A642CD","Magenta","lumière"],["#9D8CC8","Lavande","reflet"]]},{"id":"synode","name":"Synode Astra","n":18,"identity":"Technologie quantique","materials":"Blanc ivoire, perle ou argent avec ornements or/champagne.","lighting":"Anneaux, noyaux et émissions d’énergie cyan; ciel bleu fréquent en décor.","differentiation":"Le bleu du décor n’est pas une obligation pour l’armure. Drone Aegis: or discret; conserver des accents Astra visibles.","examples":["s17","s4"],"palette":[["#D6DCE3","Blanc perle","dominant"],["#BA9153","Or","ornement"],["#66BBE2","Cyan","énergie"],["#22567F","Bleu décor","décor"]]},{"id":"spectre","name":"Réseau Spectre","n":17,"identity":"Furtivité et brouillage","materials":"Noir, graphite, anthracite et équipements tactiques.","lighting":"Rouge dense, lueurs de brouillage rouges ou roses sombres.","differentiation":"Rester sombre avec des accents rouges: le noir structure la silhouette, le rouge signale l’électronique.","examples":["sp17","sp6"],"palette":[["#100C0F","Noir","dominant"],["#352B37","Anthracite","structure"],["#822D3E","Rouge sombre","secondaire"],["#C14457","Rouge lumière","énergie"]]},{"id":"biosyn","name":"Collectif Biosyn","n":17,"identity":"Biomécanique organique","materials":"Armures claires, composants organiques verts, fourrures et écorces variables.","lighting":"Vert jade ou émeraude lumineux; pelages bruns et ocres selon l’espèce.","differentiation":"Préserver la diversité des espèces: ne pas uniformiser les fourrures ni les textures naturelles.","examples":["b2","b4"],"palette":[["#D0DAE0","Armure claire","dominant"],["#3E4837","Vert sombre","structure"],["#368577","Vert jade","énergie"],["#B2A766","Fourrure ocre","variable"]]},{"id":"nexus","name":"Nexus","n":19,"identity":"Intelligence mécanique","materials":"Châssis acier gris, argent et graphite, formes de drones/automates.","lighting":"Circuits et réacteurs cyan ou bleu électrique.","differentiation":"Renforcer châssis et composants mécaniques pour distinguer Nexus des unités impériales Hélios et des villes blanches Astra.","examples":["nx17","nx4"],"palette":[["#C1CCD8","Acier clair","dominant"],["#2E3740","Graphite","structure"],["#3590C6","Bleu lumineux","énergie"],["#14171B","Métal sombre","structure"]]}];
function openUnitColorCharter(){
 const count=UNIT_COLOR_CHARTER.reduce((total,f)=>total+f.n,0);
 const toc=UNIT_COLOR_CHARTER.map(f=>`<a href="#tuc-${f.id}" class="tuc-anchor" style="-tuc-faction:${FA[f.id].color}">${escape(f.name)}</a>`).join('');
 const content=UNIT_COLOR_CHARTER.map(f=>{
  const swatches=f.palette.map(([hex,label,role])=>`<div class="tuc-swatch"><span class="tuc-color" style="background:${hex}" aria-hidden="true"></span><span class="tuc-swatch-desc"><strong>${escape(label)}</strong><small>${escape(role)} · ${hex}</small></span></div>`).join('');
  const samples=f.examples.filter(id=>C[id]?.kind==='unit').map(id=>{
   const c=C[id];return `<figure class="tuc-example"><div class="tuc-example-art">${artwork(c)||art(c)}</div><figcaption>${escape(c.name)}</figcaption></figure>`;
  }).join('');
  return `<section id="tuc-${f.id}" class="tuc-faction" style="-tuc-faction:${FA[f.id].color}" aria-labelledby="tuc-title-${f.id}"><div class="tuc-faction-header"><span aria-hidden="true" class="tuc-mark">${FA[f.id].tag}</span><div><h2 id="tuc-title-${f.id}">${escape(f.name)}</h2><p>${escape(f.identity)} · ${f.n} unités étudiées</p></div></div><div class="tuc-faction-body"><div class="tuc-notes"><p><strong>Matériaux et teintes des unités :</strong> ${escape(f.materials)}</p><p><strong>Accents et éclairages :</strong> ${escape(f.lighting)}</p><p><strong>Point de vigilance :</strong> ${escape(f.differentiation)}</p><div class="tuc-swatches" aria-label="Échantillons indicatifs de ${escape(f.name)}">${swatches}</div></div><div class="tuc-examples" aria-label="Illustrations réelles représentatives">${samples}</div></div></section>`;
 }).join('');
 openPageModal(`<div class="unit-color-charter"><div class="kicker">RÉFÉRENCE ARTISTIQUE</div><h1>🎨 Charte des couleurs des unités</h1><p class="tuc-lead">Les six identités ci-dessous proviennent de l'audit visuel des <strong>${count} portraits d'unités</strong> du jeu actuel, dont les auxiliaires. Il s'agit de couleurs d'armures, de structures, de pelages et d'effets — <strong>pas des bordures de cartes</strong>.</p><p class="tuc-warning"><strong>Mode d'emploi :</strong> les codes HEX sont des <em>échantillons indicatifs</em> d'illustration, et non des teintes obligatoires au pixel près. Les décors et types d'unités peuvent varier. Aucune carte existante n'est recoloriée.</p><nav class="tuc-nav" aria-label="Accéder à une faction">${toc}</nav>${content}<section class="tuc-principles"><h2>Règles de cohérence pour les futures illustrations</h2><ol><li>Conserver une silhouette et des matériaux reconnaissables pour la faction.</li><li>Utiliser ses couleurs d'énergie et ses détails comme marqueurs visuels, sans imposer une couleur uniforme.</li><li>Ne pas confondre la dominante du décor avec celle de l'unité.</li><li>Respecter les variantes de terrain (air, mer, espace, infanterie), les espèces et les métaux.</li><li>Vérifier la lisibilité en petite vignette et en thèmes clair/sombre, puis valider l'illustration avant intégration.</li></ol><p class="tiny">Référence documentée à partir des 105 unités présentes dans le jeu ; aucune mécanique, statistique, sauvegarde ou image n'est modifiée par cette charte.</p></section></div>`);
 const panel=modalPanel();if(panel)panel.classList.add('tuc-modal');
}

// documentation et tests — lecture seule, aucune écriture des données utilisateur.
const TECH_QUALITY_REPORTS = [{"id":"reg52","label":"Régression fonctionnelle","category":"historique","total":52,"passed":52,"failed":0,"cases":[["Le fichier HTML démarre dans Chromium","PASS"],["La version est présente","PASS"],["La page d’accueil s’ouvre au démarrage","PASS"],["Le bouton principal d’accueil est présent","PASS"],["Les 8 entrées principales de l’accueil sont présentes","PASS"],["Aucune erreur JavaScript au démarrage","PASS"],["Nouvelle partie est accessible depuis l’accueil","PASS"],["Guide des factions est accessible depuis l’accueil","PASS"],["Encyclopédie est accessible depuis l’accueil","PASS"],["Créer mon deck est accessible depuis l’accueil","PASS"],["Sauvegardes est accessible depuis l’accueil","PASS"],["Tutoriel est accessible depuis l’accueil","PASS"],["Règles est accessible depuis l’accueil","PASS"],["Réglages est accessible depuis l’accueil","PASS"],["L’écran Nouvelle partie s’ouvre","PASS"],["Les 6 factions jouables sont proposées","PASS"],["Une faction est sélectionnée visuellement","PASS"],["Deux modes de choix adversaire sont présents","PASS"],["Le mode manuel affiche Faction adverse","PASS"],["Le sélecteur personnalisé affiche les 6 factions","PASS"],["Le select Android natif est absent","PASS"],["Commencer la partie est disponible","PASS"],["Le tutoriel s’ouvre","PASS"],["Le tutoriel annonce 5 étapes","PASS"],["L’étape 1 explique l’énergie","PASS"],["L’exercice interactif peut être validé","PASS"],["Étape suivante ouvre Déployer une unité","PASS"],["Quitter le tutoriel est disponible","PASS"],["L’Encyclopédie s’ouvre","PASS"],["Les 6 filtres de faction sont présents","PASS"],["La recherche de cartes est présente","PASS"],["Les 4 filtres de type sont présents","PASS"],["Les cartes proposent Voir la fiche","PASS"],["Le Guide des 6 factions s’ouvre","PASS"],["L’atelier des decks s’ouvre","PASS"],["Le compteur sur 60 cartes est présent","PASS"],["Recherche et filtres du deck sont présents","PASS"],["Les commandes + et − sont présentes","PASS"],["L’écran Sauvegardes s’ouvre","PASS"],["Export et import sont proposés","PASS"],["Une partie crée deux bases","PASS"],["La phase principale I est affichée au départ","PASS"],["Les deux réserves d’énergie sont affichées","PASS"],["La main du joueur contient des cartes","PASS"],["Passer au combat est disponible","PASS"],["La navigation basse contient 5 boutons","PASS"],["Tour, Terrain, Main, Journal, Cartes sont présents","PASS"],["Cliquer une carte de main ouvre la barre d’action sans fiche automatique","PASS"],["L’IA saute la défense avec 0 attaquant","PASS"],["Les capacités possèdent une fiche d’information","PASS"],["La liaison de blocage est recalculée pendant le scroll","PASS"],["L’ouverture d’une fiche terrain reste une action dédiée","PASS"]]},{"id":"nav82","label":"Navigation générale","category":"historique","total":82,"passed":82,"failed":0,"cases":[["Accueil initial présent","PASS"],["Nouvelle partie s’ouvre au-dessus de l’Accueil","PASS"],["Nouvelle partie possède ✕ Fermer en haut","PASS"],["Nouvelle partie Fermer haut revient à l’Accueil","PASS"],["Nouvelle partie possède ✕ Fermer en bas","PASS"],["Nouvelle partie Fermer bas revient à l’Accueil","PASS"],["Guide des factions s’ouvre au-dessus de l’Accueil","PASS"],["Guide des factions possède ✕ Fermer en haut","PASS"],["Guide des factions Fermer haut revient à l’Accueil","PASS"],["Guide des factions possède ✕ Fermer en bas","PASS"],["Guide des factions Fermer bas revient à l’Accueil","PASS"],["Encyclopédie s’ouvre au-dessus de l’Accueil","PASS"],["Encyclopédie possède ✕ Fermer en haut","PASS"],["Encyclopédie Fermer haut revient à l’Accueil","PASS"],["Encyclopédie possède ✕ Fermer en bas","PASS"],["Encyclopédie Fermer bas revient à l’Accueil","PASS"],["Créer mon deck s’ouvre au-dessus de l’Accueil","PASS"],["Créer mon deck possède ✕ Fermer en haut","PASS"],["Créer mon deck Fermer haut revient à l’Accueil","PASS"],["Créer mon deck possède ✕ Fermer en bas","PASS"],["Créer mon deck Fermer bas revient à l’Accueil","PASS"],["Sauvegardes s’ouvre au-dessus de l’Accueil","PASS"],["Sauvegardes possède ✕ Fermer en haut","PASS"],["Sauvegardes Fermer haut revient à l’Accueil","PASS"],["Sauvegardes possède ✕ Fermer en bas","PASS"],["Sauvegardes Fermer bas revient à l’Accueil","PASS"],["Tutoriel s’ouvre au-dessus de l’Accueil","PASS"],["Tutoriel possède ✕ Fermer en haut","PASS"],["Tutoriel Fermer haut revient à l’Accueil","PASS"],["Tutoriel possède ✕ Fermer en bas","PASS"],["Tutoriel Fermer bas revient à l’Accueil","PASS"],["Règles s’ouvre au-dessus de l’Accueil","PASS"],["Règles possède ✕ Fermer en haut","PASS"],["Règles Fermer haut revient à l’Accueil","PASS"],["Règles possède ✕ Fermer en bas","PASS"],["Règles Fermer bas revient à l’Accueil","PASS"],["Réglages s’ouvre au-dessus de l’Accueil","PASS"],["Réglages possède ✕ Fermer en haut","PASS"],["Réglages Fermer haut revient à l’Accueil","PASS"],["Réglages possède ✕ Fermer en bas","PASS"],["Réglages Fermer bas revient à l’Accueil","PASS"],["Encyclopédie → fiche ouvre une fiche complète","PASS"],["Retour aux cartes revient à l’Encyclopédie","PASS"],["Fermer après retour aux cartes revient à l’Accueil","PASS"],["Tutoriel étape 1 peut être validée","PASS"],["Tutoriel passe à l’étape 2","PASS"],["Tutoriel étape 2 propose Précédent","PASS"],["Précédent revient à l’étape 1","PASS"],["Fermer le Tutoriel revient à l’Accueil","PASS"],["Guide propose de choisir une faction","PASS"],["Choisir une faction ouvre Nouvelle partie sans perdre l’Accueil","PASS"],["Fermer Nouvelle partie après le Guide revient à l’Accueil","PASS"],["Nouvelle partie propose Guide & choix de faction","PASS"],["Guide ouvert depuis Nouvelle partie reste au-dessus de l’Accueil","PASS"],["Guide → choisir faction revient à Nouvelle partie","PASS"],["Fermer revient ensuite à l’Accueil","PASS"],["Une Partie active devient le contexte courant","PASS"],["Encyclopédie s’ouvre au-dessus de la Partie sans Accueil","PASS"],["Encyclopédie Fermer haut revient à la Partie","PASS"],["Règles s’ouvre au-dessus de la Partie sans Accueil","PASS"],["Règles Fermer haut revient à la Partie","PASS"],["Deck builder s’ouvre au-dessus de la Partie sans Accueil","PASS"],["Deck builder Fermer haut revient à la Partie","PASS"],["Nouvelle partie s’ouvre au-dessus de la Partie sans Accueil","PASS"],["Nouvelle partie Fermer haut revient à la Partie","PASS"],["Réglages s’ouvre au-dessus de la Partie sans Accueil","PASS"],["Réglages Fermer haut revient à la Partie","PASS"],["Guide est accessible depuis la Partie","PASS"],["Guide s’ouvre sans créer d’Accueil derrière","PASS"],["Guide Fermer bas revient à la Partie","PASS"],["Centre juridique accessible depuis la Partie","PASS"],["Centre juridique s’ouvre au-dessus de la Partie","PASS"],["Confidentialité accessible depuis Centre juridique","PASS"],["La page Confidentialité s’ouvre","PASS"],["Sous-page juridique propose Centre juridique","PASS"],["Retour Centre juridique fonctionne","PASS"],["Fermer Centre juridique revient à la Partie","PASS"],["Bouton Accueil de la Partie ouvre explicitement l’Accueil","PASS"],["Accueil propose Continuer ma partie","PASS"],["Continuer ma partie revient à la Partie","PASS"],["Aucune erreur JavaScript pendant l’audit","PASS"],["Aucune erreur console pendant l’audit","PASS"]]},{"id":"mobile53","label":"Navigation Android simulée","category":"historique","total":53,"passed":53,"failed":0,"cases":[["Android étroit Accueil chargé","PASS"],["Nouvelle partie ouverture mobile","PASS"],["Nouvelle partie Fermer haut visible","PASS"],["Nouvelle partie Fermer bas présent","PASS"],["Nouvelle partie Fermer bas reste compact à droite","PASS"],["Nouvelle partie retour Accueil mobile","PASS"],["Guide des 6 factions ouverture mobile","PASS"],["Guide des 6 factions Fermer haut visible","PASS"],["Guide des 6 factions Fermer bas présent","PASS"],["Guide des 6 factions Fermer bas reste compact à droite","PASS"],["Guide des 6 factions retour Accueil mobile","PASS"],["Collection des cartes ouverture mobile","PASS"],["Collection des cartes Fermer haut visible","PASS"],["Collection des cartes Fermer bas présent","PASS"],["Collection des cartes Fermer bas reste compact à droite","PASS"],["Collection des cartes retour Accueil mobile","PASS"],["Construction de deck ouverture mobile","PASS"],["Construction de deck Fermer haut visible","PASS"],["Construction de deck Fermer bas présent","PASS"],["Construction de deck Fermer bas reste compact à droite","PASS"],["Construction de deck retour Accueil mobile","PASS"],["Sauvegardes ouverture mobile","PASS"],["Sauvegardes Fermer haut visible","PASS"],["Sauvegardes Fermer bas présent","PASS"],["Sauvegardes Fermer bas reste compact à droite","PASS"],["Sauvegardes retour Accueil mobile","PASS"],["Lire son énergie ouverture mobile","PASS"],["Lire son énergie Fermer haut visible","PASS"],["Lire son énergie Fermer bas présent","PASS"],["Lire son énergie Fermer bas reste compact à droite","PASS"],["Lire son énergie retour Accueil mobile","PASS"],["Règles de TECHNOLOGIE ouverture mobile","PASS"],["Règles de TECHNOLOGIE Fermer haut visible","PASS"],["Règles de TECHNOLOGIE Fermer bas présent","PASS"],["Règles de TECHNOLOGIE Fermer bas reste compact à droite","PASS"],["Règles de TECHNOLOGIE retour Accueil mobile","PASS"],["Réglages ouverture mobile","PASS"],["Réglages Fermer haut visible","PASS"],["Réglages Fermer bas présent","PASS"],["Réglages Fermer bas reste compact à droite","PASS"],["Réglages retour Accueil mobile","PASS"],["Android étroit Partie active","PASS"],["Partie → Collection des cartes mobile","PASS"],["Collection des cartes → Partie mobile","PASS"],["Partie → Règles de TECHNOLOGIE mobile","PASS"],["Règles de TECHNOLOGIE → Partie mobile","PASS"],["Partie → Construction de deck mobile","PASS"],["Construction de deck → Partie mobile","PASS"],["Partie → Nouvelle partie mobile","PASS"],["Nouvelle partie → Partie mobile","PASS"],["Partie → Réglages mobile","PASS"],["Réglages → Partie mobile","PASS"],["Aucune erreur JavaScript mobile","PASS"]]},{"id":"play41","label":"Gameplay et IA","category":"historique","total":41,"passed":41,"failed":0,"cases":[["01. Le moteur réel est exposé au banc de test","PASS"],["02. Bases à 20 PV","PASS"],["03. Main initiale 7 / 8 cartes","PASS"],["04. Énergie joueur 1/1","PASS"],["05. Phase initiale principale I","PASS"],["06. Une dépense réduit la réserve sans toucher à la capacité","PASS"],["07. Début tour suivant: capacité +1 et recharge complète","PASS"],["08. Le nouveau tour pioche une carte","PASS"],["09. Déployer une unité paie son coût et retire la carte","PASS"],["10. Une unité normale ne peut pas attaquer le tour de son arrivée","PASS"],["11. Une unité Rapidité peut attaquer immédiatement","PASS"],["12. Confirmer l’attaque ouvre une fenêtre de réaction","PASS"],["13. Attaque non bloquée inflige des dégâts à la base","PASS"],["14. Après combat, passage en principale II","PASS"],["15. L’attaquant est engagé après l’assaut","PASS"],["16. Une attaque bloquée ne touche pas la base sans Percée","PASS"],["17. Les dégâts simultanés peuvent détruire le bloqueur","PASS"],["18. L’attaquant reçoit aussi les dégâts du bloqueur","PASS"],["19. Percée transmet le surplus après le bloqueur","PASS"],["20. Bunker orbital réduit les dégâts directs de 1","PASS"],["21. Blindage réduit les dégâts reçus par l’unité","PASS"],["22. Deux technologies sont jouables dans la pile","PASS"],["23. LIFO: le Contre neutralise l’effet joué avant lui","PASS"],["24. La pile est vide après résolution","PASS"],["25. L’IA peut préparer Bouclier de phase face à des dégâts directs","PASS"],["26. Bouclier de phase absorbe un assaut de 2 dégâts","PASS"],["27. Le bouclier temporaire est remis à zéro après le combat","PASS"],["28. Fin du tour joueur lance le tour IA","PASS"],["29. Valider la défense ouvre la réaction de combat IA","PASS"],["30. L’assaut IA inflige des dégâts si non bloqué","PASS"],["31. Après le tour IA, retour automatique à principale I joueur","PASS"],["32. Le joueur reçoit sa recharge de tour après le tour IA","PASS"],["33. Une attaque létale met la base adverse à 0","PASS"],["34. La partie passe en état finished","PASS"],["35. Le gagnant est le joueur","PASS"],["36. La partie n’est comptée qu’une fois","PASS"],["37. Une attaque létale IA met la base joueur à 0","PASS"],["38. La partie passe en état finished avec gagnant IA","PASS"],["39. Piocher avec un paquet vide met la base à 0","PASS"],["40. Épuisement du paquet entraîne la défaite","PASS"],["41. Aucune erreur JavaScript pendant l’audit","PASS"]]},{"id":"complement124","label":"Contrôles complémentaires","category":"complémentaire","total":124,"passed":124,"failed":0,"cases":[["Images intégrées présentes dans le jeu original","PASS"],["Un seul script JavaScript applicatif détecté","PASS"],["Ancien contrôleur MutationObserver redondant supprimé","PASS"],["Script JavaScript 1 syntaxiquement valide","PASS"],["mobile-clair: démarrage moteur","PASS"],["mobile-clair: aucune erreur JavaScript au chargement","PASS"],["mobile-clair: accueil accessible","PASS"],["mobile-clair: nouvelle partie jouable","PASS"],["mobile-clair: PRÊTE et ENG. visibles","PASS"],["mobile-clair: identité top","PASS"],["mobile-clair: identité left","PASS"],["mobile-clair: identité borderRadius","PASS"],["mobile-clair: identité padding","PASS"],["mobile-clair: identité fontSize","PASS"],["mobile-clair: identité fontWeight","PASS"],["mobile-clair: identité backgroundColor","PASS"],["mobile-clair: identité color","PASS"],["mobile-clair: aucun plantage après affichage des unités","PASS"],["mobile-sombre: démarrage moteur","PASS"],["mobile-sombre: aucune erreur JavaScript au chargement","PASS"],["mobile-sombre: accueil accessible","PASS"],["mobile-sombre: nouvelle partie jouable","PASS"],["mobile-sombre: PRÊTE et ENG. visibles","PASS"],["mobile-sombre: identité top","PASS"],["mobile-sombre: identité left","PASS"],["mobile-sombre: identité borderRadius","PASS"],["mobile-sombre: identité padding","PASS"],["mobile-sombre: identité fontSize","PASS"],["mobile-sombre: identité fontWeight","PASS"],["mobile-sombre: identité backgroundColor","PASS"],["mobile-sombre: identité color","PASS"],["mobile-sombre: aucun plantage après affichage des unités","PASS"],["desktop-clair: démarrage moteur","PASS"],["desktop-clair: aucune erreur JavaScript au chargement","PASS"],["desktop-clair: accueil accessible","PASS"],["desktop-clair: nouvelle partie jouable","PASS"],["desktop-clair: PRÊTE et ENG. visibles","PASS"],["desktop-clair: identité top","PASS"],["desktop-clair: identité left","PASS"],["desktop-clair: identité borderRadius","PASS"],["desktop-clair: identité padding","PASS"],["desktop-clair: identité fontSize","PASS"],["desktop-clair: identité fontWeight","PASS"],["desktop-clair: identité backgroundColor","PASS"],["desktop-clair: identité color","PASS"],["desktop-clair: aucun plantage après affichage des unités","PASS"],["desktop-sombre: démarrage moteur","PASS"],["desktop-sombre: aucune erreur JavaScript au chargement","PASS"],["desktop-sombre: accueil accessible","PASS"],["desktop-sombre: nouvelle partie jouable","PASS"],["desktop-sombre: PRÊTE et ENG. visibles","PASS"],["desktop-sombre: identité top","PASS"],["desktop-sombre: identité left","PASS"],["desktop-sombre: identité borderRadius","PASS"],["desktop-sombre: identité padding","PASS"],["desktop-sombre: identité fontSize","PASS"],["desktop-sombre: identité fontWeight","PASS"],["desktop-sombre: identité backgroundColor","PASS"],["desktop-sombre: identité color","PASS"],["desktop-sombre: aucun plantage après affichage des unités","PASS"],["Six factions jouables","PASS"],["Catalogue de cartes non vide","PASS"],["helios: paquet de 60 cartes","PASS"],["helios: maximum quatre exemplaires","PASS"],["helios: cartes appartenant à la faction ou communes","PASS"],["helios: bases à 20 PV","PASS"],["helios: mains 7/8","PASS"],["helios: réserve 1/1","PASS"],["nyx: paquet de 60 cartes","PASS"],["nyx: maximum quatre exemplaires","PASS"],["nyx: cartes appartenant à la faction ou communes","PASS"],["nyx: bases à 20 PV","PASS"],["nyx: mains 7/8","PASS"],["nyx: réserve 1/1","PASS"],["synode: paquet de 60 cartes","PASS"],["synode: maximum quatre exemplaires","PASS"],["synode: cartes appartenant à la faction ou communes","PASS"],["synode: bases à 20 PV","PASS"],["synode: mains 7/8","PASS"],["synode: réserve 1/1","PASS"],["spectre: paquet de 60 cartes","PASS"],["spectre: maximum quatre exemplaires","PASS"],["spectre: cartes appartenant à la faction ou communes","PASS"],["spectre: bases à 20 PV","PASS"],["spectre: mains 7/8","PASS"],["spectre: réserve 1/1","PASS"],["biosyn: paquet de 60 cartes","PASS"],["biosyn: maximum quatre exemplaires","PASS"],["biosyn: cartes appartenant à la faction ou communes","PASS"],["biosyn: bases à 20 PV","PASS"],["biosyn: mains 7/8","PASS"],["biosyn: réserve 1/1","PASS"],["nexus: paquet de 60 cartes","PASS"],["nexus: maximum quatre exemplaires","PASS"],["nexus: cartes appartenant à la faction ou communes","PASS"],["nexus: bases à 20 PV","PASS"],["nexus: mains 7/8","PASS"],["nexus: réserve 1/1","PASS"],["Tour suivant: capacité 2 et recharge","PASS"],["Troisième tour: capacité 3 et recharge","PASS"],["Rapidité: attaque au tour d’arrivée","PASS"],["Sans Rapidité: ne peut attaquer au tour d’arrivée","PASS"],["Une unité engagée ne peut pas attaquer","PASS"],["Une unité terrestre ordinaire ne bloque pas le Vol","PASS"],["Une unité Anti-aérien bloque le Vol","PASS"],["Une unité avec Vol bloque le Vol","PASS"],["Une unité à faible attaque sans Détection ne bloque pas Furtivité","PASS"],["Une unité avec Détection bloque Furtivité","PASS"],["Une unité ATQ 3+ bloque Furtivité","PASS"],["Synchronisation inactive avec 0 ou 1 allié","PASS"],["Synchronisation active avec 2 alliés","PASS"],["Centre de commandement: +1 attaque","PASS"],["Sonde d’Observation 2/2","PASS"],["Agent Fantôme 2/3","PASS"],["Opérateur brouilleur 2/2","PASS"],["Spectre: 2 Opérateurs brouilleurs dans deck initial","PASS"],["Sérialisation de partie dans stockage simulé","PASS"],["Sauvegarde simulée comporte profil des deux camps et phase","PASS"],["Une importation au format invalide est rejetée","PASS"],["Pioche avec deck vide: PV = 0","PASS"],["Épuisement du deck: partie terminée","PASS"],["Épuisement du deck: victoire adverse","PASS"],["Aucune erreur JavaScript pendant tests moteur","PASS"],["Fichier original jamais modifié","PASS"]]},{"id":"reaction17","label":"Surcadence et engagement","category":"complémentaire","total":17,"passed":17,"failed":0,"cases":[["01. État initial Hydre = 5 ATQ avec Centre de commandement, Archidragon prêt","PASS"],["02. Jouer une Surcadence sur Hydre crée un effet en attente ciblé","PASS"],["03. Tant que la pile attend, Hydre affiche encore 5 ATQ","PASS"],["04. La pile de réaction affiche un message de temporisation et la cible","PASS"],["05. Le journal indique explicitement Hydre Mécanique comme cible","PASS"],["06. La résolution applique +3: Hydre passe de 5 à 8 ATQ","PASS"],["07. La résolution affiche le passage 5 → 8 ATQ dans le journal","PASS"],["08. Surcadence n’engage pas l’Archidragon initialement prêt","PASS"],["09. L’Hydre renforcée inflige 8 dégâts en bloquant un adversaire","PASS"],["10. Le bonus expire en fin de tour et les statistiques redeviennent 5","PASS"],["11. L’expiration est explicitement indiquée dans le journal","PASS"],["12. Une unité précédemment engagée reste ENG. après Surcadence","PASS"],["13. Une unité engagée ne peut pas être assignée comme bloqueur","PASS"],["14. Surcadence n’affecte pas une autre unité","PASS"],["15. Le bonus est limité au tour adverse pendant une résolution complète","PASS"],["16. Une Surcadence contrée ne modifie pas l’ATQ","PASS"],["17. Après les scénarios, aucune exception JavaScript détectée","PASS"]]},{"id":"compact52","label":"Mode Compact","category":"complémentaire","total":52,"passed":52,"failed":0,"cases":[["android-393-sombre | option Compact dans Réglages","PASS"],["android-393-sombre | Réglages active réellement Compact","PASS"],["android-393-sombre | au moins 2 unités","PASS"],["android-393-sombre | cartes terrain ~250 px","PASS"],["android-393-sombre | largeur compacte adaptée","PASS"],["android-393-sombre | image moins haute que 124 px","PASS"],["android-393-sombre | pieds visibles et non recouverts","PASS"],["android-393-sombre | descriptions masquées seulement en compact","PASS"],["android-393-sombre | main compacte","PASS"],["android-393-sombre | flèches au niveau des images","PASS"],["android-393-sombre | aucune exception","PASS"],["android-393-sombre | Confort reste 270 x 370","PASS"],["android-393-clair | au moins 2 unités","PASS"],["android-393-clair | cartes terrain ~250 px","PASS"],["android-393-clair | largeur compacte adaptée","PASS"],["android-393-clair | image moins haute que 124 px","PASS"],["android-393-clair | pieds visibles et non recouverts","PASS"],["android-393-clair | descriptions masquées seulement en compact","PASS"],["android-393-clair | main compacte","PASS"],["android-393-clair | flèches au niveau des images","PASS"],["android-393-clair | aucune exception","PASS"],["android-393-clair | Confort reste 270 x 370","PASS"],["android-360-sombre | au moins 2 unités","PASS"],["android-360-sombre | cartes terrain ~250 px","PASS"],["android-360-sombre | largeur compacte adaptée","PASS"],["android-360-sombre | image moins haute que 124 px","PASS"],["android-360-sombre | pieds visibles et non recouverts","PASS"],["android-360-sombre | descriptions masquées seulement en compact","PASS"],["android-360-sombre | main compacte","PASS"],["android-360-sombre | flèches au niveau des images","PASS"],["android-360-sombre | aucune exception","PASS"],["android-360-sombre | Confort reste 270 x 370","PASS"],["android-320-sombre | au moins 2 unités","PASS"],["android-320-sombre | cartes terrain ~250 px","PASS"],["android-320-sombre | largeur compacte adaptée","PASS"],["android-320-sombre | image moins haute que 124 px","PASS"],["android-320-sombre | pieds visibles et non recouverts","PASS"],["android-320-sombre | descriptions masquées seulement en compact","PASS"],["android-320-sombre | main compacte","PASS"],["android-320-sombre | flèches au niveau des images","PASS"],["android-320-sombre | aucune exception","PASS"],["android-320-sombre | Confort reste 270 x 370","PASS"],["desktop-1280-sombre | au moins 2 unités","PASS"],["desktop-1280-sombre | cartes terrain ~250 px","PASS"],["desktop-1280-sombre | largeur compacte adaptée","PASS"],["desktop-1280-sombre | image moins haute que 124 px","PASS"],["desktop-1280-sombre | pieds visibles et non recouverts","PASS"],["desktop-1280-sombre | descriptions masquées seulement en compact","PASS"],["desktop-1280-sombre | main compacte","PASS"],["desktop-1280-sombre | flèches au niveau des images","PASS"],["desktop-1280-sombre | aucune exception","PASS"],["desktop-1280-sombre | Confort reste 270 x 370","PASS"]]},{"id":"navigation410","label":"Navigation et accessibilité","category":"complémentaire","total":410,"passed":410,"failed":0,"cases":[["Accueil affiché et état synchronisé","PASS"],["Partie inaccessible au focus derrière accueil","PASS"],["Accueil possède une description accessible","PASS"],["new/button: accueil conservé sous la rubrique","PASS"],["new/button: accueil rendu inerte","PASS"],["new/button: panneau annoncé comme dialogue","PASS"],["new/button: focus non présent dans le fond","PASS"],["new/button: retour exact à accueil","PASS"],["new/button: focus rétabli","PASS"],["new/escape: accueil conservé sous la rubrique","PASS"],["new/escape: accueil rendu inerte","PASS"],["new/escape: panneau annoncé comme dialogue","PASS"],["new/escape: focus non présent dans le fond","PASS"],["new/escape: retour exact à accueil","PASS"],["new/escape: focus rétabli","PASS"],["new/back: accueil conservé sous la rubrique","PASS"],["new/back: accueil rendu inerte","PASS"],["new/back: panneau annoncé comme dialogue","PASS"],["new/back: focus non présent dans le fond","PASS"],["new/back: retour exact à accueil","PASS"],["new/back: focus rétabli","PASS"],["new: aucun empilement de rubriques","PASS"],["guide/button: accueil conservé sous la rubrique","PASS"],["guide/button: accueil rendu inerte","PASS"],["guide/button: panneau annoncé comme dialogue","PASS"],["guide/button: focus non présent dans le fond","PASS"],["guide/button: retour exact à accueil","PASS"],["guide/button: focus rétabli","PASS"],["guide/escape: accueil conservé sous la rubrique","PASS"],["guide/escape: accueil rendu inerte","PASS"],["guide/escape: panneau annoncé comme dialogue","PASS"],["guide/escape: focus non présent dans le fond","PASS"],["guide/escape: retour exact à accueil","PASS"],["guide/escape: focus rétabli","PASS"],["guide/back: accueil conservé sous la rubrique","PASS"],["guide/back: accueil rendu inerte","PASS"],["guide/back: panneau annoncé comme dialogue","PASS"],["guide/back: focus non présent dans le fond","PASS"],["guide/back: retour exact à accueil","PASS"],["guide/back: focus rétabli","PASS"],["guide: aucun empilement de rubriques","PASS"],["codex/button: accueil conservé sous la rubrique","PASS"],["codex/button: accueil rendu inerte","PASS"],["codex/button: panneau annoncé comme dialogue","PASS"],["codex/button: focus non présent dans le fond","PASS"],["codex/button: retour exact à accueil","PASS"],["codex/button: focus rétabli","PASS"],["codex/escape: accueil conservé sous la rubrique","PASS"],["codex/escape: accueil rendu inerte","PASS"],["codex/escape: panneau annoncé comme dialogue","PASS"],["codex/escape: focus non présent dans le fond","PASS"],["codex/escape: retour exact à accueil","PASS"],["codex/escape: focus rétabli","PASS"],["codex/back: accueil conservé sous la rubrique","PASS"],["codex/back: accueil rendu inerte","PASS"],["codex/back: panneau annoncé comme dialogue","PASS"],["codex/back: focus non présent dans le fond","PASS"],["codex/back: retour exact à accueil","PASS"],["codex/back: focus rétabli","PASS"],["codex: aucun empilement de rubriques","PASS"],["builder/button: accueil conservé sous la rubrique","PASS"],["builder/button: accueil rendu inerte","PASS"],["builder/button: panneau annoncé comme dialogue","PASS"],["builder/button: focus non présent dans le fond","PASS"],["builder/button: retour exact à accueil","PASS"],["builder/button: focus rétabli","PASS"],["builder/escape: accueil conservé sous la rubrique","PASS"],["builder/escape: accueil rendu inerte","PASS"],["builder/escape: panneau annoncé comme dialogue","PASS"],["builder/escape: focus non présent dans le fond","PASS"],["builder/escape: retour exact à accueil","PASS"],["builder/escape: focus rétabli","PASS"],["builder/back: accueil conservé sous la rubrique","PASS"],["builder/back: accueil rendu inerte","PASS"],["builder/back: panneau annoncé comme dialogue","PASS"],["builder/back: focus non présent dans le fond","PASS"],["builder/back: retour exact à accueil","PASS"],["builder/back: focus rétabli","PASS"],["builder: aucun empilement de rubriques","PASS"],["backup/button: accueil conservé sous la rubrique","PASS"],["backup/button: accueil rendu inerte","PASS"],["backup/button: panneau annoncé comme dialogue","PASS"],["backup/button: focus non présent dans le fond","PASS"],["backup/button: retour exact à accueil","PASS"],["backup/button: focus rétabli","PASS"],["backup/escape: accueil conservé sous la rubrique","PASS"],["backup/escape: accueil rendu inerte","PASS"],["backup/escape: panneau annoncé comme dialogue","PASS"],["backup/escape: focus non présent dans le fond","PASS"],["backup/escape: retour exact à accueil","PASS"],["backup/escape: focus rétabli","PASS"],["backup/back: accueil conservé sous la rubrique","PASS"],["backup/back: accueil rendu inerte","PASS"],["backup/back: panneau annoncé comme dialogue","PASS"],["backup/back: focus non présent dans le fond","PASS"],["backup/back: retour exact à accueil","PASS"],["backup/back: focus rétabli","PASS"],["backup: aucun empilement de rubriques","PASS"],["tutorial/button: accueil conservé sous la rubrique","PASS"],["tutorial/button: accueil rendu inerte","PASS"],["tutorial/button: panneau annoncé comme dialogue","PASS"],["tutorial/button: focus non présent dans le fond","PASS"],["tutorial/button: retour exact à accueil","PASS"],["tutorial/button: focus rétabli","PASS"],["tutorial/escape: accueil conservé sous la rubrique","PASS"],["tutorial/escape: accueil rendu inerte","PASS"],["tutorial/escape: panneau annoncé comme dialogue","PASS"],["tutorial/escape: focus non présent dans le fond","PASS"],["tutorial/escape: retour exact à accueil","PASS"],["tutorial/escape: focus rétabli","PASS"],["tutorial/back: accueil conservé sous la rubrique","PASS"],["tutorial/back: accueil rendu inerte","PASS"],["tutorial/back: panneau annoncé comme dialogue","PASS"],["tutorial/back: focus non présent dans le fond","PASS"],["tutorial/back: retour exact à accueil","PASS"],["tutorial/back: focus rétabli","PASS"],["tutorial: aucun empilement de rubriques","PASS"],["rules/button: accueil conservé sous la rubrique","PASS"],["rules/button: accueil rendu inerte","PASS"],["rules/button: panneau annoncé comme dialogue","PASS"],["rules/button: focus non présent dans le fond","PASS"],["rules/button: retour exact à accueil","PASS"],["rules/button: focus rétabli","PASS"],["rules/escape: accueil conservé sous la rubrique","PASS"],["rules/escape: accueil rendu inerte","PASS"],["rules/escape: panneau annoncé comme dialogue","PASS"],["rules/escape: focus non présent dans le fond","PASS"],["rules/escape: retour exact à accueil","PASS"],["rules/escape: focus rétabli","PASS"],["rules/back: accueil conservé sous la rubrique","PASS"],["rules/back: accueil rendu inerte","PASS"],["rules/back: panneau annoncé comme dialogue","PASS"],["rules/back: focus non présent dans le fond","PASS"],["rules/back: retour exact à accueil","PASS"],["rules/back: focus rétabli","PASS"],["rules: aucun empilement de rubriques","PASS"],["settings/button: accueil conservé sous la rubrique","PASS"],["settings/button: accueil rendu inerte","PASS"],["settings/button: panneau annoncé comme dialogue","PASS"],["settings/button: focus non présent dans le fond","PASS"],["settings/button: retour exact à accueil","PASS"],["settings/button: focus rétabli","PASS"],["settings/escape: accueil conservé sous la rubrique","PASS"],["settings/escape: accueil rendu inerte","PASS"],["settings/escape: panneau annoncé comme dialogue","PASS"],["settings/escape: focus non présent dans le fond","PASS"],["settings/escape: retour exact à accueil","PASS"],["settings/escape: focus rétabli","PASS"],["settings/back: accueil conservé sous la rubrique","PASS"],["settings/back: accueil rendu inerte","PASS"],["settings/back: panneau annoncé comme dialogue","PASS"],["settings/back: focus non présent dans le fond","PASS"],["settings/back: retour exact à accueil","PASS"],["settings/back: focus rétabli","PASS"],["settings: aucun empilement de rubriques","PASS"],["Tab depuis dernier bouton revient au premier","PASS"],["Maj+Tab depuis premier revient au dernier","PASS"],["Notification visible devant accueil et rubrique","PASS"],["Notification non bloquante et accessible","PASS"],["Accueil initial sans partie reste affiché après Échap","PASS"],["Partie démarrée","PASS"],["Partie réactivée après fermeture accueil","PASS"],["partie codex/escape: boîte ouverte","PASS"],["partie codex/escape: partie inerte","PASS"],["partie codex/escape: retour au terrain","PASS"],["partie codex/back: boîte ouverte","PASS"],["partie codex/back: partie inerte","PASS"],["partie codex/back: retour au terrain","PASS"],["partie rules/escape: boîte ouverte","PASS"],["partie rules/escape: partie inerte","PASS"],["partie rules/escape: retour au terrain","PASS"],["partie rules/back: boîte ouverte","PASS"],["partie rules/back: partie inerte","PASS"],["partie rules/back: retour au terrain","PASS"],["partie builder/escape: boîte ouverte","PASS"],["partie builder/escape: partie inerte","PASS"],["partie builder/escape: retour au terrain","PASS"],["partie builder/back: boîte ouverte","PASS"],["partie builder/back: partie inerte","PASS"],["partie builder/back: retour au terrain","PASS"],["partie new/escape: boîte ouverte","PASS"],["partie new/escape: partie inerte","PASS"],["partie new/escape: retour au terrain","PASS"],["partie new/back: boîte ouverte","PASS"],["partie new/back: partie inerte","PASS"],["partie new/back: retour au terrain","PASS"],["partie settings/escape: boîte ouverte","PASS"],["partie settings/escape: partie inerte","PASS"],["partie settings/escape: retour au terrain","PASS"],["partie settings/back: boîte ouverte","PASS"],["partie settings/back: partie inerte","PASS"],["partie settings/back: retour au terrain","PASS"],["partie guide/escape: boîte ouverte","PASS"],["partie guide/escape: partie inerte","PASS"],["partie guide/escape: retour au terrain","PASS"],["partie guide/back: boîte ouverte","PASS"],["partie guide/back: partie inerte","PASS"],["partie guide/back: retour au terrain","PASS"],["partie legal/escape: boîte ouverte","PASS"],["partie legal/escape: partie inerte","PASS"],["partie legal/escape: retour au terrain","PASS"],["partie legal/back: boîte ouverte","PASS"],["partie legal/back: partie inerte","PASS"],["partie legal/back: retour au terrain","PASS"],["Aucune erreur JavaScript","PASS"],["Accueil affiché et état synchronisé","PASS"],["Partie inaccessible au focus derrière accueil","PASS"],["Accueil possède une description accessible","PASS"],["new/button: accueil conservé sous la rubrique","PASS"],["new/button: accueil rendu inerte","PASS"],["new/button: panneau annoncé comme dialogue","PASS"],["new/button: focus non présent dans le fond","PASS"],["new/button: retour exact à accueil","PASS"],["new/button: focus rétabli","PASS"],["new/escape: accueil conservé sous la rubrique","PASS"],["new/escape: accueil rendu inerte","PASS"],["new/escape: panneau annoncé comme dialogue","PASS"],["new/escape: focus non présent dans le fond","PASS"],["new/escape: retour exact à accueil","PASS"],["new/escape: focus rétabli","PASS"],["new/back: accueil conservé sous la rubrique","PASS"],["new/back: accueil rendu inerte","PASS"],["new/back: panneau annoncé comme dialogue","PASS"],["new/back: focus non présent dans le fond","PASS"],["new/back: retour exact à accueil","PASS"],["new/back: focus rétabli","PASS"],["new: aucun empilement de rubriques","PASS"],["guide/button: accueil conservé sous la rubrique","PASS"],["guide/button: accueil rendu inerte","PASS"],["guide/button: panneau annoncé comme dialogue","PASS"],["guide/button: focus non présent dans le fond","PASS"],["guide/button: retour exact à accueil","PASS"],["guide/button: focus rétabli","PASS"],["guide/escape: accueil conservé sous la rubrique","PASS"],["guide/escape: accueil rendu inerte","PASS"],["guide/escape: panneau annoncé comme dialogue","PASS"],["guide/escape: focus non présent dans le fond","PASS"],["guide/escape: retour exact à accueil","PASS"],["guide/escape: focus rétabli","PASS"],["guide/back: accueil conservé sous la rubrique","PASS"],["guide/back: accueil rendu inerte","PASS"],["guide/back: panneau annoncé comme dialogue","PASS"],["guide/back: focus non présent dans le fond","PASS"],["guide/back: retour exact à accueil","PASS"],["guide/back: focus rétabli","PASS"],["guide: aucun empilement de rubriques","PASS"],["codex/button: accueil conservé sous la rubrique","PASS"],["codex/button: accueil rendu inerte","PASS"],["codex/button: panneau annoncé comme dialogue","PASS"],["codex/button: focus non présent dans le fond","PASS"],["codex/button: retour exact à accueil","PASS"],["codex/button: focus rétabli","PASS"],["codex/escape: accueil conservé sous la rubrique","PASS"],["codex/escape: accueil rendu inerte","PASS"],["codex/escape: panneau annoncé comme dialogue","PASS"],["codex/escape: focus non présent dans le fond","PASS"],["codex/escape: retour exact à accueil","PASS"],["codex/escape: focus rétabli","PASS"],["codex/back: accueil conservé sous la rubrique","PASS"],["codex/back: accueil rendu inerte","PASS"],["codex/back: panneau annoncé comme dialogue","PASS"],["codex/back: focus non présent dans le fond","PASS"],["codex/back: retour exact à accueil","PASS"],["codex/back: focus rétabli","PASS"],["codex: aucun empilement de rubriques","PASS"],["builder/button: accueil conservé sous la rubrique","PASS"],["builder/button: accueil rendu inerte","PASS"],["builder/button: panneau annoncé comme dialogue","PASS"],["builder/button: focus non présent dans le fond","PASS"],["builder/button: retour exact à accueil","PASS"],["builder/button: focus rétabli","PASS"],["builder/escape: accueil conservé sous la rubrique","PASS"],["builder/escape: accueil rendu inerte","PASS"],["builder/escape: panneau annoncé comme dialogue","PASS"],["builder/escape: focus non présent dans le fond","PASS"],["builder/escape: retour exact à accueil","PASS"],["builder/escape: focus rétabli","PASS"],["builder/back: accueil conservé sous la rubrique","PASS"],["builder/back: accueil rendu inerte","PASS"],["builder/back: panneau annoncé comme dialogue","PASS"],["builder/back: focus non présent dans le fond","PASS"],["builder/back: retour exact à accueil","PASS"],["builder/back: focus rétabli","PASS"],["builder: aucun empilement de rubriques","PASS"],["backup/button: accueil conservé sous la rubrique","PASS"],["backup/button: accueil rendu inerte","PASS"],["backup/button: panneau annoncé comme dialogue","PASS"],["backup/button: focus non présent dans le fond","PASS"],["backup/button: retour exact à accueil","PASS"],["backup/button: focus rétabli","PASS"],["backup/escape: accueil conservé sous la rubrique","PASS"],["backup/escape: accueil rendu inerte","PASS"],["backup/escape: panneau annoncé comme dialogue","PASS"],["backup/escape: focus non présent dans le fond","PASS"],["backup/escape: retour exact à accueil","PASS"],["backup/escape: focus rétabli","PASS"],["backup/back: accueil conservé sous la rubrique","PASS"],["backup/back: accueil rendu inerte","PASS"],["backup/back: panneau annoncé comme dialogue","PASS"],["backup/back: focus non présent dans le fond","PASS"],["backup/back: retour exact à accueil","PASS"],["backup/back: focus rétabli","PASS"],["backup: aucun empilement de rubriques","PASS"],["tutorial/button: accueil conservé sous la rubrique","PASS"],["tutorial/button: accueil rendu inerte","PASS"],["tutorial/button: panneau annoncé comme dialogue","PASS"],["tutorial/button: focus non présent dans le fond","PASS"],["tutorial/button: retour exact à accueil","PASS"],["tutorial/button: focus rétabli","PASS"],["tutorial/escape: accueil conservé sous la rubrique","PASS"],["tutorial/escape: accueil rendu inerte","PASS"],["tutorial/escape: panneau annoncé comme dialogue","PASS"],["tutorial/escape: focus non présent dans le fond","PASS"],["tutorial/escape: retour exact à accueil","PASS"],["tutorial/escape: focus rétabli","PASS"],["tutorial/back: accueil conservé sous la rubrique","PASS"],["tutorial/back: accueil rendu inerte","PASS"],["tutorial/back: panneau annoncé comme dialogue","PASS"],["tutorial/back: focus non présent dans le fond","PASS"],["tutorial/back: retour exact à accueil","PASS"],["tutorial/back: focus rétabli","PASS"],["tutorial: aucun empilement de rubriques","PASS"],["rules/button: accueil conservé sous la rubrique","PASS"],["rules/button: accueil rendu inerte","PASS"],["rules/button: panneau annoncé comme dialogue","PASS"],["rules/button: focus non présent dans le fond","PASS"],["rules/button: retour exact à accueil","PASS"],["rules/button: focus rétabli","PASS"],["rules/escape: accueil conservé sous la rubrique","PASS"],["rules/escape: accueil rendu inerte","PASS"],["rules/escape: panneau annoncé comme dialogue","PASS"],["rules/escape: focus non présent dans le fond","PASS"],["rules/escape: retour exact à accueil","PASS"],["rules/escape: focus rétabli","PASS"],["rules/back: accueil conservé sous la rubrique","PASS"],["rules/back: accueil rendu inerte","PASS"],["rules/back: panneau annoncé comme dialogue","PASS"],["rules/back: focus non présent dans le fond","PASS"],["rules/back: retour exact à accueil","PASS"],["rules/back: focus rétabli","PASS"],["rules: aucun empilement de rubriques","PASS"],["settings/button: accueil conservé sous la rubrique","PASS"],["settings/button: accueil rendu inerte","PASS"],["settings/button: panneau annoncé comme dialogue","PASS"],["settings/button: focus non présent dans le fond","PASS"],["settings/button: retour exact à accueil","PASS"],["settings/button: focus rétabli","PASS"],["settings/escape: accueil conservé sous la rubrique","PASS"],["settings/escape: accueil rendu inerte","PASS"],["settings/escape: panneau annoncé comme dialogue","PASS"],["settings/escape: focus non présent dans le fond","PASS"],["settings/escape: retour exact à accueil","PASS"],["settings/escape: focus rétabli","PASS"],["settings/back: accueil conservé sous la rubrique","PASS"],["settings/back: accueil rendu inerte","PASS"],["settings/back: panneau annoncé comme dialogue","PASS"],["settings/back: focus non présent dans le fond","PASS"],["settings/back: retour exact à accueil","PASS"],["settings/back: focus rétabli","PASS"],["settings: aucun empilement de rubriques","PASS"],["Tab depuis dernier bouton revient au premier","PASS"],["Maj+Tab depuis premier revient au dernier","PASS"],["Notification visible devant accueil et rubrique","PASS"],["Notification non bloquante et accessible","PASS"],["Accueil initial sans partie reste affiché après Échap","PASS"],["Partie démarrée","PASS"],["Partie réactivée après fermeture accueil","PASS"],["partie codex/escape: boîte ouverte","PASS"],["partie codex/escape: partie inerte","PASS"],["partie codex/escape: retour au terrain","PASS"],["partie codex/back: boîte ouverte","PASS"],["partie codex/back: partie inerte","PASS"],["partie codex/back: retour au terrain","PASS"],["partie rules/escape: boîte ouverte","PASS"],["partie rules/escape: partie inerte","PASS"],["partie rules/escape: retour au terrain","PASS"],["partie rules/back: boîte ouverte","PASS"],["partie rules/back: partie inerte","PASS"],["partie rules/back: retour au terrain","PASS"],["partie builder/escape: boîte ouverte","PASS"],["partie builder/escape: partie inerte","PASS"],["partie builder/escape: retour au terrain","PASS"],["partie builder/back: boîte ouverte","PASS"],["partie builder/back: partie inerte","PASS"],["partie builder/back: retour au terrain","PASS"],["partie new/escape: boîte ouverte","PASS"],["partie new/escape: partie inerte","PASS"],["partie new/escape: retour au terrain","PASS"],["partie new/back: boîte ouverte","PASS"],["partie new/back: partie inerte","PASS"],["partie new/back: retour au terrain","PASS"],["partie settings/escape: boîte ouverte","PASS"],["partie settings/escape: partie inerte","PASS"],["partie settings/escape: retour au terrain","PASS"],["partie settings/back: boîte ouverte","PASS"],["partie settings/back: partie inerte","PASS"],["partie settings/back: retour au terrain","PASS"],["partie guide/escape: boîte ouverte","PASS"],["partie guide/escape: partie inerte","PASS"],["partie guide/escape: retour au terrain","PASS"],["partie guide/back: boîte ouverte","PASS"],["partie guide/back: partie inerte","PASS"],["partie guide/back: retour au terrain","PASS"],["partie legal/escape: boîte ouverte","PASS"],["partie legal/escape: partie inerte","PASS"],["partie legal/escape: retour au terrain","PASS"],["partie legal/back: boîte ouverte","PASS"],["partie legal/back: partie inerte","PASS"],["partie legal/back: retour au terrain","PASS"],["Aucune erreur JavaScript","PASS"]]},{"id":"quality36","label":"Qualité documentation intégrée","category":"complémentaire","total":36,"passed":36,"failed":0,"cases":[["Accueil présent","PASS"],["Lien Qualité accessible depuis l’accueil","PASS"],["Huit entrées historiques préservées","PASS"],["Page qualité visible","PASS"],["Cycle de vie sur huit étapes","PASS"],["Procédure de maintenance documentée","PASS"],["Inventaire de huit campagnes QA","PASS"],["831 vérifications consignées","PASS"],["Détail du gameplay consultable","PASS"],["Détail des 410 contrôles accessible","PASS"],["Diagnostics rapides affichés","PASS"],["Diagnostics rapides réussis","PASS"],["Documentation n’altère ni partie ni préférences","PASS"],["Arrière-plan accueil inerte","PASS"],["Échap retourne à accueil","PASS"],["Lien qualité également présent dans Réglages","PASS"],["Réglages vers Qualité fonctionne","PASS"],["Pas d’erreur JavaScript","PASS"],["Accueil présent","PASS"],["Lien Qualité accessible depuis l’accueil","PASS"],["Huit entrées historiques préservées","PASS"],["Page qualité visible","PASS"],["Cycle de vie sur huit étapes","PASS"],["Procédure de maintenance documentée","PASS"],["Inventaire de huit campagnes QA","PASS"],["831 vérifications consignées","PASS"],["Détail du gameplay consultable","PASS"],["Détail des 410 contrôles accessible","PASS"],["Diagnostics rapides affichés","PASS"],["Diagnostics rapides réussis","PASS"],["Documentation n’altère ni partie ni préférences","PASS"],["Arrière-plan accueil inerte","PASS"],["Échap retourne à accueil","PASS"],["Lien qualité également présent dans Réglages","PASS"],["Réglages vers Qualité fonctionne","PASS"],["Pas d’erreur JavaScript","PASS"]]}];
const TECH_QUALITY_CYCLE = [
 ['Besoins','Identifier les joueurs, les plateformes cibles, les objectifs, les contraintes et les critères d’acceptation.'],
 ['Analyse et cahier des charges','Formaliser les factions, les règles de cartes, les phases de combat, le Robot, les sauvegardes et les cas limites.'],
 ['Conception','Définir l’architecture, les interfaces, les modèles d’état, la navigation, les mécanismes et les tests avant de modifier le code.'],
 ['Développement','Modifier de façon ciblée, garder le jeu jouable hors ligne, documenter chaque changement et préserver une copie stable.'],
 ['Vérification et recette','Lancer les tests unitaires, fonctionnels, d’intégration, de non-régression, d’interface et d’accessibilité, puis tester sur Android réel.'],
 ['Déploiement','Identifier une version candidate, préparer la distribution du fichier, documenter les limitations et vérifier la reprise des sauvegardes.'],
 ['Maintenance','Traiter les anomalies, surveiller les performances et la compatibilité, mesurer les régressions et améliorer le code progressivement.'],
 ['Fin de vie éventuelle','Prévoir l’archivage, la restitution des sauvegardes et l’information des utilisateurs avant tout retrait.']
];
const TECH_QUALITY_WORKFLOW = [
 'Créer une fiche de changement: problème, comportement attendu, version source, risques.',
 'Écrire les critères d’acceptation et les cas limites avant le correctif.',
 'Séparer les changements visuels des modifications de règles et du Robot.',
 'Conserver un fichier source inchangé, utiliser un nom de version distinct et vérifier l’intégrité.',
 'Éviter les correctifs globaux CSS/JS si une modification localisée suffit ; privilégier des responsabilités claires.',
 'Lancer d’abord les tests ciblés, puis les tests historiques de régression et les contrôles d’interface.',
 'Tracer les résultats et les limites, ne jamais confondre tests simulés et essai sur appareil réel.',
 'Obtenir la recette utilisateur et documenter les éventuelles réserves avant de déclarer une version stable.'
];
function qualityDiagnostics(){
 const checks=[];
 const add=(name,test)=>{let status=false,detail='';try{status=!!test()}catch(err){detail=String(err?.message||err)}checks.push({name,status,detail})};
 // Lecture seule : ne touche pas à game, saved, uiPrefs ni aux sauvegardes.
 add('Catalogue: six factions déclarées',()=>Object.keys(FA).length===6);
 add('Catalogue: cartes disponibles',()=>Object.keys(C).length>=100);
 add(`Decks de départ : ${DECK_SIZE} cartes pour chaque faction`,()=>Object.keys(FA).every(id=>deckValid(defaultDeck(id),id)));
 add('Decks de départ: cartes toutes connues',()=>Object.keys(FA).every(id=>defaultDeck(id).every(card=>Object.prototype.hasOwnProperty.call(C,card))));
 add('Decks de départ: quatre exemplaires maximum',()=>Object.keys(FA).every(id=>{const n={};return defaultDeck(id).every(card=>(n[card]=(n[card]||0)+1)<=4)}));
 add('Documents du jeu: accueil, partie et fenêtre présents',()=>!!$('game')&&!!$('modal')&&!!document.querySelector('.wrap'));
 add('Navigation: gestionnaire de retour contextuel présent',()=>typeof returnToNavigationOrigin==='function'&&typeof syncNavigationLayers==='function');
 add('Affichage: styles Compact et Confort disponibles',()=>typeof applyUiPrefs==='function'&&['compact','normal','comfort'].includes(uiPrefs.layout));
 add('Illustrations embarquées disponibles',()=>document.querySelectorAll('script[type="application/x-technologie-image"]').length>=200);
 add('Informations qualité accessibles dans une fenêtre',()=>!!document.querySelector('#modal.quality-page'));
 return checks;
}
function qualityResultsMarkup(checks){
 const ok=checks.filter(c=>c.status).length;
 return `<p role="status" class="quality-check-summary"><strong>${ok}/${checks.length} contrôles rapides réussis</strong> · Tests de cohérence locale, non comparables à une campagne de gameplay.</p><ul class="quality-check-list">${checks.map(c=>`<li class="${c.status?'quality-pass':'quality-fail'}"><span aria-hidden="true">${c.status?'✓':'✕'}</span> ${escape(c.name)}${c.detail?''+escape(c.detail):''}</li>`).join('')}</ul>`;
}

/* — QA intégrée du centre des tutoriels. Les contrôles locaux ci-dessous sont en lecture seule et rejouables depuis Qualité & développement. Les résultats Playwright/Android restent des preuves externes archivées : les consulter ne les rejoue pas. */
const TECH_TUTORIAL_QA_EXTERNAL={
 date:'29/11/2026',
 source:'TECHNOLOGIE_V2.10.0-rc.37f_CENTRE_TUTORIELS_INTERACTIFS_FINAL.html',
 sha256:'4057d920eaed19203eb40dbf98155394cd715e97e37119aa6560d92d2f7b8988',
 report:'RAPPORT_RECETTE_GLOBALE_FINALE_CENTRE_TUTORIELS_RC37F.md',
 environment:'Chromium automatisé · PC 1440×900 · Android simulé 393×852 et 360×640 · validations visuelles Android réel au fil des 6 modules',
 cases:[
  ['Centre des tutoriels PC','PASS'],
  ['Centre des tutoriels Android 393×852','PASS'],
  ['Centre des tutoriels Android 360×640','PASS'],
  ['Progression / Quitter / Reprise / Rejouer','PASS'],
  ['États finaux 6/6 et indépendance des modules','PASS'],
  ['Bouton unique « Tutoriel interactif »','PASS'],
  ['Tutoriels 1 à 5 PC + Android 393×852','PASS'],
  ['Tutoriel 6 PC 1440×900','PASS'],
  ['Tutoriel 6 Android 393×852','PASS'],
  ['Tutoriel 6 Android 360×640','PASS'],
  ['Fichier complet avec médias','PASS'],
  ['Intégrité des 238 illustrations','PASS']
 ]
};
function trainingQualityDiagnostics(){
 const checks=[];
 const add=(name,test)=>{let status=false,detail='';try{status=!!test()}catch(err){detail=String(err?.message||err)}checks.push({name,status,detail})};
 // Lecture seule : aucun démarrage de tutoriel, aucune écriture de sauvegarde ou de préférence.
 add('Centre: six modules déclarés',()=>Array.isArray(TRAINING_MODULES)&&TRAINING_MODULES.length===6);
 add('Centre: les six modules sont disponibles',()=>TRAINING_MODULES.length===6&&TRAINING_MODULES.every(m=>m.available===true));
 add('Centre: identifiants de modules uniques',()=>new Set(TRAINING_MODULES.map(m=>m.id)).size===TRAINING_MODULES.length);
 add('Centre: numérotation continue de 1 à 6',()=>TRAINING_MODULES.every((m,i)=>m.n===i+1));
 add('Lancement: six fonctions de tutoriel disponibles',()=>[
  trainingStart,attackTrainingStart,defenseTrainingStart,abilitiesTrainingStart,technologyTrainingStart,fullGameTrainingStart
 ].every(fn=>typeof fn==='function'));
 add('Navigation: centre et lanceur de modules disponibles',()=>typeof openTrainingHub==='function'&&typeof launchTrainingModule==='function');
 add('Progression: stockage séparé de la sauvegarde de partie',()=>TRAINING_PROGRESS_KEY&&typeof STORE==='string'&&TRAINING_PROGRESS_KEY!==STORE);
 add('Progression: données persistées limitées aux états autorisés',()=>{let raw=null;try{raw=localStorage.getItem(TRAINING_PROGRESS_KEY)}catch{return true}if(!raw)return true;const p=JSON.parse(raw);return !!p&&typeof p==='object'&&!Array.isArray(p)&&Object.entries(p).every(([id,v])=>TRAINING_MODULES.some(m=>m.id===id)&&['started','completed'].includes(v))});
 add('Progression : libellés À découvrir / Commencé / Terminé disponibles',()=>trainingStatusLabel('unseen').includes('À découvrir')&&trainingStatusLabel('started').includes('Commencé')&&trainingStatusLabel('completed').includes('Terminé'));
 add('Accueil: un seul point d’entrée « Tutoriel interactif »',()=>((openHome.toString().match(/data-act=\"traininghub\"/g)||[]).length===1));
 add('Guidage: styles sticky et focus spécialisés présents',()=>['tech37f-sticky-fix','tech37f-attack-card-guidance-fix','tech37f-defense-guidance','tech37f-abilities-guidance','tech37f-technology-guidance','tech37f-full-game-guidance'].every(id=>!!document.getElementById(id)));
 add('Médias: 238 illustrations embarquées présentes',()=>document.querySelectorAll('script[type="application/x-technologie-image"]').length===238);
 return checks;
}
function trainingQualityResultsMarkup(checks){
 const ok=checks.filter(c=>c.status).length;
 return `<p role="status" class="quality-check-summary"><strong>${ok}/${checks.length} contrôles tutoriels réussis</strong> · Diagnostics locaux rejoués maintenant, sans lancer de partie ni modifier les sauvegardes.</p><ul class="quality-check-list">${checks.map(c=>`<li class="${c.status?'quality-pass':'quality-fail'}"><span aria-hidden="true">${c.status?'✓':'✕'}</span> ${escape(c.name)}${c.detail?''+escape(c.detail):''}</li>`).join('')}</ul>`;
}
function tutorialExternalQualityMarkup(){
 const q=TECH_TUTORIAL_QA_EXTERNAL,passed=q.cases.filter(c=>c[1]==='PASS').length;
 return `<div class="quality-run-meta"><span class="quality-state">ARCHIVE · TESTS EXTERNES DÉJÀ EXÉCUTÉS</span><p><strong>${passed}/${q.cases.length} familles de contrôles au vert</strong> · ${escape(q.date)}</p><p>Environnement : ${escape(q.environment)}</p><p>Fichier testé : <code>${escape(q.source)}</code></p><p>SHA-256 : <code>${escape(q.sha256)}</code></p><p>Rapport : <code>${escape(q.report)}</code></p><p>Ces résultats sont documentaires : cette page ne lance pas Playwright et ne simule pas un téléphone Android.</p><p>Cette archive porte sur le fichier source final identifié par le SHA ci-dessus, avant l’ajout de cette documentation QA. L’intégration actuelle n’altère ni les tutoriels ni le gameplay ; les contrôles locaux rejouables ci-dessus portent, eux, sur la version courante ouverte.</p></div><ol class="quality-case-list">${q.cases.map(c=>`<li><span class="${c[1]==='PASS'?'quality-pass':'quality-fail'}">${escape(c[1])}</span> · ${escape(c[0])}</li>`).join('')}</ol>`;
}
// : inventaire QA statique / historique, sans exécution ni mutation de partie.
const TECH_QUALITY_RECENT_RUNS = [{"id":"rc18","version":"","date":"26/11/2026","source":"TECHNOLOGIE_V2.10.0-rc.18_INFO_DISCRET_INTEGRE.html","archive":"TECHNOLOGIE_V2.10.0-rc.18_TESTS_ET_RAPPORT.zip","environment":"Chromium automatisé · écrans 320, 393, 768, 1280 px · clair/sombre · Android simulé (touch), stockage mémoire simulé; images omises dans copies de tests et vérifiées sur jeu complet","notes":"Réexécution de suites historiques adaptées et ajout de tests de finition du bouton ⓘ: style plat 25 px, contour propre à la faction, aucune ombre, zone tactile 44 px, clavier, actions indépendantes. Résultats archivés: les consulter ne lance pas les tests. Un essai sur Android physique reste nécessaire.","suites":[{"id":"rc18-reg52","label":"Régression fonctionnelle (52)","total":52,"passed":52,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/historique/test_regression_52.py","origin":"adaptée","cases":[{"name":"Le fichier HTML démarre dans Chromium","status":"PASS"},{"name":"La version est présente","status":"PASS"},{"name":"La page d’accueil s’ouvre au démarrage","status":"PASS"},{"name":"Le bouton principal d’accueil est présent","status":"PASS"},{"name":"Les 8 entrées principales de l’accueil sont présentes","status":"PASS"},{"name":"Aucune erreur JavaScript au démarrage","status":"PASS"},{"name":"Nouvelle partie est accessible depuis l’accueil","status":"PASS"},{"name":"Guide des factions est accessible depuis l’accueil","status":"PASS"},{"name":"Encyclopédie est accessible depuis l’accueil","status":"PASS"},{"name":"Créer mon deck est accessible depuis l’accueil","status":"PASS"},{"name":"Sauvegardes est accessible depuis l’accueil","status":"PASS"},{"name":"Tutoriel est accessible depuis l’accueil","status":"PASS"},{"name":"Règles est accessible depuis l’accueil","status":"PASS"},{"name":"Réglages est accessible depuis l’accueil","status":"PASS"},{"name":"L’écran Nouvelle partie s’ouvre","status":"PASS"},{"name":"Les 6 factions jouables sont proposées","status":"PASS"},{"name":"Une faction est sélectionnée visuellement","status":"PASS"},{"name":"Deux modes de choix adversaire sont présents","status":"PASS"},{"name":"Le mode manuel affiche Faction adverse","status":"PASS"},{"name":"Le sélecteur personnalisé affiche les 6 factions","status":"PASS"},{"name":"Le select Android natif est absent","status":"PASS"},{"name":"Commencer la partie est disponible","status":"PASS"},{"name":"Le tutoriel s’ouvre","status":"PASS"},{"name":"Le tutoriel annonce 5 étapes","status":"PASS"},{"name":"L’étape 1 explique l’énergie","status":"PASS"},{"name":"L’exercice interactif peut être validé","status":"PASS"},{"name":"Étape suivante ouvre Déployer une unité","status":"PASS"},{"name":"Quitter le tutoriel est disponible","status":"PASS"},{"name":"L’Encyclopédie s’ouvre","status":"PASS"},{"name":"Les 6 filtres de faction sont présents","status":"PASS"},{"name":"La recherche de cartes est présente","status":"PASS"},{"name":"Les 4 filtres de type sont présents","status":"PASS"},{"name":"Les cartes proposent Voir la fiche","status":"PASS"},{"name":"Le Guide des 6 factions s’ouvre","status":"PASS"},{"name":"L’atelier des decks s’ouvre","status":"PASS"},{"name":"Le compteur sur 60 cartes est présent","status":"PASS"},{"name":"Recherche et filtres du deck sont présents","status":"PASS"},{"name":"Les commandes + et − sont présentes","status":"PASS"},{"name":"L’écran Sauvegardes s’ouvre","status":"PASS"},{"name":"Export et import sont proposés","status":"PASS"},{"name":"Une partie crée deux bases","status":"PASS"},{"name":"La phase principale I est affichée au départ","status":"PASS"},{"name":"Les deux réserves d’énergie sont affichées","status":"PASS"},{"name":"La main du joueur contient des cartes","status":"PASS"},{"name":"Passer au combat est disponible","status":"PASS"},{"name":"La navigation basse contient 5 boutons","status":"PASS"},{"name":"Tour, Terrain, Main, Journal, Cartes sont présents","status":"PASS"},{"name":"Cliquer une carte de main ouvre la barre d’action sans fiche automatique","status":"PASS"},{"name":"L’IA saute la défense avec 0 attaquant","status":"PASS"},{"name":"Les capacités possèdent une fiche d’information","status":"PASS"},{"name":"La liaison de blocage est recalculée pendant le scroll","status":"PASS"},{"name":"L’ouverture d’une fiche terrain reste une action dédiée","status":"PASS"}]},{"id":"rc18-nav82","label":"Navigation générale (82)","total":82,"passed":82,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/historique/test_navigation_82_53.py","origin":"adaptée","cases":[{"name":"Accueil initial présent","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en haut","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en bas","status":"PASS"},{"name":"Nouvelle partie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Guide des factions s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en haut","status":"PASS"},{"name":"Guide des factions Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en bas","status":"PASS"},{"name":"Guide des factions Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en haut","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en bas","status":"PASS"},{"name":"Encyclopédie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en haut","status":"PASS"},{"name":"Créer mon deck Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en bas","status":"PASS"},{"name":"Créer mon deck Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en haut","status":"PASS"},{"name":"Sauvegardes Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en bas","status":"PASS"},{"name":"Sauvegardes Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Tutoriel s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en haut","status":"PASS"},{"name":"Tutoriel Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en bas","status":"PASS"},{"name":"Tutoriel Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Règles s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en haut","status":"PASS"},{"name":"Règles Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en bas","status":"PASS"},{"name":"Règles Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en haut","status":"PASS"},{"name":"Réglages Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en bas","status":"PASS"},{"name":"Réglages Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie → fiche ouvre une fiche complète","status":"PASS"},{"name":"Retour aux cartes revient à l’Encyclopédie","status":"PASS"},{"name":"Fermer après retour aux cartes revient à l’Accueil","status":"PASS"},{"name":"Tutoriel étape 1 peut être validée","status":"PASS"},{"name":"Tutoriel passe à l’étape 2","status":"PASS"},{"name":"Tutoriel étape 2 propose Précédent","status":"PASS"},{"name":"Précédent revient à l’étape 1","status":"PASS"},{"name":"Fermer le Tutoriel revient à l’Accueil","status":"PASS"},{"name":"Guide propose de choisir une faction","status":"PASS"},{"name":"Choisir une faction ouvre Nouvelle partie sans perdre l’Accueil","status":"PASS"},{"name":"Fermer Nouvelle partie après le Guide revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie propose Guide & choix de faction","status":"PASS"},{"name":"Guide ouvert depuis Nouvelle partie reste au-dessus de l’Accueil","status":"PASS"},{"name":"Guide → choisir faction revient à Nouvelle partie","status":"PASS"},{"name":"Fermer revient ensuite à l’Accueil","status":"PASS"},{"name":"Une Partie active devient le contexte courant","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à la Partie","status":"PASS"},{"name":"Règles s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Règles Fermer haut revient à la Partie","status":"PASS"},{"name":"Deck builder s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Deck builder Fermer haut revient à la Partie","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à la Partie","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Réglages Fermer haut revient à la Partie","status":"PASS"},{"name":"Guide est accessible depuis la Partie","status":"PASS"},{"name":"Guide s’ouvre sans créer d’Accueil derrière","status":"PASS"},{"name":"Guide Fermer bas revient à la Partie","status":"PASS"},{"name":"Centre juridique accessible depuis la Partie","status":"PASS"},{"name":"Centre juridique s’ouvre au-dessus de la Partie","status":"PASS"},{"name":"Confidentialité accessible depuis Centre juridique","status":"PASS"},{"name":"La page Confidentialité s’ouvre","status":"PASS"},{"name":"Sous-page juridique propose Centre juridique","status":"PASS"},{"name":"Retour Centre juridique fonctionne","status":"PASS"},{"name":"Fermer Centre juridique revient à la Partie","status":"PASS"},{"name":"Bouton Accueil de la Partie ouvre explicitement l’Accueil","status":"PASS"},{"name":"Accueil propose Continuer ma partie","status":"PASS"},{"name":"Continuer ma partie revient à la Partie","status":"PASS"},{"name":"Aucune erreur JavaScript pendant l’audit","status":"PASS"},{"name":"Aucune erreur console pendant l’audit","status":"PASS"}]},{"id":"rc18-nav53","label":"Navigation Android simulée (53)","total":53,"passed":53,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/historique/test_navigation_82_53.py","origin":"adaptée","cases":[{"name":"Android étroit Accueil chargé","status":"PASS"},{"name":"Nouvelle partie ouverture mobile","status":"PASS"},{"name":"Nouvelle partie Fermer haut visible","status":"PASS"},{"name":"Nouvelle partie Fermer bas présent","status":"PASS"},{"name":"Nouvelle partie Fermer bas reste compact à droite","status":"PASS"},{"name":"Nouvelle partie retour Accueil mobile","status":"PASS"},{"name":"Guide des 6 factions ouverture mobile","status":"PASS"},{"name":"Guide des 6 factions Fermer haut visible","status":"PASS"},{"name":"Guide des 6 factions Fermer bas présent","status":"PASS"},{"name":"Guide des 6 factions Fermer bas reste compact à droite","status":"PASS"},{"name":"Guide des 6 factions retour Accueil mobile","status":"PASS"},{"name":"Collection des cartes ouverture mobile","status":"PASS"},{"name":"Collection des cartes Fermer haut visible","status":"PASS"},{"name":"Collection des cartes Fermer bas présent","status":"PASS"},{"name":"Collection des cartes Fermer bas reste compact à droite","status":"PASS"},{"name":"Collection des cartes retour Accueil mobile","status":"PASS"},{"name":"Construction de deck ouverture mobile","status":"PASS"},{"name":"Construction de deck Fermer haut visible","status":"PASS"},{"name":"Construction de deck Fermer bas présent","status":"PASS"},{"name":"Construction de deck Fermer bas reste compact à droite","status":"PASS"},{"name":"Construction de deck retour Accueil mobile","status":"PASS"},{"name":"Sauvegardes ouverture mobile","status":"PASS"},{"name":"Sauvegardes Fermer haut visible","status":"PASS"},{"name":"Sauvegardes Fermer bas présent","status":"PASS"},{"name":"Sauvegardes Fermer bas reste compact à droite","status":"PASS"},{"name":"Sauvegardes retour Accueil mobile","status":"PASS"},{"name":"Lire son énergie ouverture mobile","status":"PASS"},{"name":"Lire son énergie Fermer haut visible","status":"PASS"},{"name":"Lire son énergie Fermer bas présent","status":"PASS"},{"name":"Lire son énergie Fermer bas reste compact à droite","status":"PASS"},{"name":"Lire son énergie retour Accueil mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE ouverture mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer haut visible","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas présent","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas reste compact à droite","status":"PASS"},{"name":"Règles de TECHNOLOGIE retour Accueil mobile","status":"PASS"},{"name":"Réglages ouverture mobile","status":"PASS"},{"name":"Réglages Fermer haut visible","status":"PASS"},{"name":"Réglages Fermer bas présent","status":"PASS"},{"name":"Réglages Fermer bas reste compact à droite","status":"PASS"},{"name":"Réglages retour Accueil mobile","status":"PASS"},{"name":"Android étroit Partie active","status":"PASS"},{"name":"Partie → Collection des cartes mobile","status":"PASS"},{"name":"Collection des cartes → Partie mobile","status":"PASS"},{"name":"Partie → Règles de TECHNOLOGIE mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE → Partie mobile","status":"PASS"},{"name":"Partie → Construction de deck mobile","status":"PASS"},{"name":"Construction de deck → Partie mobile","status":"PASS"},{"name":"Partie → Nouvelle partie mobile","status":"PASS"},{"name":"Nouvelle partie → Partie mobile","status":"PASS"},{"name":"Partie → Réglages mobile","status":"PASS"},{"name":"Réglages → Partie mobile","status":"PASS"},{"name":"Aucune erreur JavaScript mobile","status":"PASS"}]},{"id":"rc18-game41","label":"Gameplay (41)","total":41,"passed":41,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/historique/test_gameplay_41.py","origin":"adaptée","cases":[{"name":"01. Le moteur réel est exposé au banc de test","status":"PASS"},{"name":"02. Bases à 20 PV","status":"PASS"},{"name":"03. Main initiale 7 / 8 cartes","status":"PASS"},{"name":"04. Énergie joueur 1/1","status":"PASS"},{"name":"05. Phase initiale principale I","status":"PASS"},{"name":"06. Une dépense réduit la réserve sans toucher à la capacité","status":"PASS"},{"name":"07. Début tour suivant: capacité +1 et recharge complète","status":"PASS"},{"name":"08. Le nouveau tour pioche une carte","status":"PASS"},{"name":"09. Déployer une unité paie son coût et retire la carte","status":"PASS"},{"name":"10. Une unité normale ne peut pas attaquer le tour de son arrivée","status":"PASS"},{"name":"11. Une unité Rapidité peut attaquer immédiatement","status":"PASS"},{"name":"12. Confirmer l’attaque ouvre une fenêtre de réaction","status":"PASS"},{"name":"13. Attaque non bloquée inflige des dégâts à la base","status":"PASS"},{"name":"14. Après combat, passage en principale II","status":"PASS"},{"name":"15. L’attaquant est engagé après l’assaut","status":"PASS"},{"name":"16. Une attaque bloquée ne touche pas la base sans Percée","status":"PASS"},{"name":"17. Les dégâts simultanés peuvent détruire le bloqueur","status":"PASS"},{"name":"18. L’attaquant reçoit aussi les dégâts du bloqueur","status":"PASS"},{"name":"19. Percée transmet le surplus après le bloqueur","status":"PASS"},{"name":"20. Bunker orbital réduit les dégâts directs de 1","status":"PASS"},{"name":"21. Blindage réduit les dégâts reçus par l’unité","status":"PASS"},{"name":"22. Deux technologies sont jouables dans la pile","status":"PASS"},{"name":"23. LIFO: le Contre neutralise l’effet joué avant lui","status":"PASS"},{"name":"24. La pile est vide après résolution","status":"PASS"},{"name":"25. L’IA peut préparer Bouclier de phase face à des dégâts directs","status":"PASS"},{"name":"26. Bouclier de phase absorbe un assaut de 2 dégâts","status":"PASS"},{"name":"27. Le bouclier temporaire est remis à zéro après le combat","status":"PASS"},{"name":"28. Fin du tour joueur lance le tour IA","status":"PASS"},{"name":"29. Valider la défense ouvre la réaction de combat IA","status":"PASS"},{"name":"30. L’assaut IA inflige des dégâts si non bloqué","status":"PASS"},{"name":"31. Après le tour IA, retour automatique à principale I joueur","status":"PASS"},{"name":"32. Le joueur reçoit sa recharge de tour après le tour IA","status":"PASS"},{"name":"33. Une attaque létale met la base adverse à 0","status":"PASS"},{"name":"34. La partie passe en état finished","status":"PASS"},{"name":"35. Le gagnant est le joueur","status":"PASS"},{"name":"36. La partie n’est comptée qu’une fois","status":"PASS"},{"name":"37. Une attaque létale IA met la base joueur à 0","status":"PASS"},{"name":"38. La partie passe en état finished avec gagnant IA","status":"PASS"},{"name":"39. Piocher avec un paquet vide met la base à 0","status":"PASS"},{"name":"40. Épuisement du paquet entraîne la défaite","status":"PASS"},{"name":"41. Aucune erreur JavaScript pendant l’audit","status":"PASS"}]},{"id":"rc18-add123","label":"Contrôles complémentaires (123)","total":123,"passed":123,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/run_tests.py","origin":"adaptée","cases":[{"name":"Images intégrées présentes dans le jeu original","status":"PASS"},{"name":"Script JavaScript exécutable détecté","status":"PASS"},{"name":"Script JavaScript 1 syntaxiquement valide","status":"PASS"},{"name":"mobile-clair: démarrage moteur","status":"PASS"},{"name":"mobile-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-clair: accueil accessible","status":"PASS"},{"name":"mobile-clair: nouvelle partie jouable","status":"PASS"},{"name":"mobile-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-clair: identité top","status":"PASS"},{"name":"mobile-clair: identité left","status":"PASS"},{"name":"mobile-clair: identité borderRadius","status":"PASS"},{"name":"mobile-clair: identité padding","status":"PASS"},{"name":"mobile-clair: identité fontSize","status":"PASS"},{"name":"mobile-clair: identité fontWeight","status":"PASS"},{"name":"mobile-clair: identité backgroundColor","status":"PASS"},{"name":"mobile-clair: identité color","status":"PASS"},{"name":"mobile-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"mobile-sombre: démarrage moteur","status":"PASS"},{"name":"mobile-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-sombre: accueil accessible","status":"PASS"},{"name":"mobile-sombre: nouvelle partie jouable","status":"PASS"},{"name":"mobile-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-sombre: identité top","status":"PASS"},{"name":"mobile-sombre: identité left","status":"PASS"},{"name":"mobile-sombre: identité borderRadius","status":"PASS"},{"name":"mobile-sombre: identité padding","status":"PASS"},{"name":"mobile-sombre: identité fontSize","status":"PASS"},{"name":"mobile-sombre: identité fontWeight","status":"PASS"},{"name":"mobile-sombre: identité backgroundColor","status":"PASS"},{"name":"mobile-sombre: identité color","status":"PASS"},{"name":"mobile-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-clair: démarrage moteur","status":"PASS"},{"name":"desktop-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-clair: accueil accessible","status":"PASS"},{"name":"desktop-clair: nouvelle partie jouable","status":"PASS"},{"name":"desktop-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-clair: identité top","status":"PASS"},{"name":"desktop-clair: identité left","status":"PASS"},{"name":"desktop-clair: identité borderRadius","status":"PASS"},{"name":"desktop-clair: identité padding","status":"PASS"},{"name":"desktop-clair: identité fontSize","status":"PASS"},{"name":"desktop-clair: identité fontWeight","status":"PASS"},{"name":"desktop-clair: identité backgroundColor","status":"PASS"},{"name":"desktop-clair: identité color","status":"PASS"},{"name":"desktop-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-sombre: démarrage moteur","status":"PASS"},{"name":"desktop-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-sombre: accueil accessible","status":"PASS"},{"name":"desktop-sombre: nouvelle partie jouable","status":"PASS"},{"name":"desktop-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-sombre: identité top","status":"PASS"},{"name":"desktop-sombre: identité left","status":"PASS"},{"name":"desktop-sombre: identité borderRadius","status":"PASS"},{"name":"desktop-sombre: identité padding","status":"PASS"},{"name":"desktop-sombre: identité fontSize","status":"PASS"},{"name":"desktop-sombre: identité fontWeight","status":"PASS"},{"name":"desktop-sombre: identité backgroundColor","status":"PASS"},{"name":"desktop-sombre: identité color","status":"PASS"},{"name":"desktop-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"Six factions jouables","status":"PASS"},{"name":"Catalogue de cartes non vide","status":"PASS"},{"name":"helios: paquet de 60 cartes","status":"PASS"},{"name":"helios: maximum quatre exemplaires","status":"PASS"},{"name":"helios: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"helios: bases à 20 PV","status":"PASS"},{"name":"helios: mains 7/8","status":"PASS"},{"name":"helios: réserve 1/1","status":"PASS"},{"name":"nyx: paquet de 60 cartes","status":"PASS"},{"name":"nyx: maximum quatre exemplaires","status":"PASS"},{"name":"nyx: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nyx: bases à 20 PV","status":"PASS"},{"name":"nyx: mains 7/8","status":"PASS"},{"name":"nyx: réserve 1/1","status":"PASS"},{"name":"synode: paquet de 60 cartes","status":"PASS"},{"name":"synode: maximum quatre exemplaires","status":"PASS"},{"name":"synode: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"synode: bases à 20 PV","status":"PASS"},{"name":"synode: mains 7/8","status":"PASS"},{"name":"synode: réserve 1/1","status":"PASS"},{"name":"spectre: paquet de 60 cartes","status":"PASS"},{"name":"spectre: maximum quatre exemplaires","status":"PASS"},{"name":"spectre: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"spectre: bases à 20 PV","status":"PASS"},{"name":"spectre: mains 7/8","status":"PASS"},{"name":"spectre: réserve 1/1","status":"PASS"},{"name":"biosyn: paquet de 60 cartes","status":"PASS"},{"name":"biosyn: maximum quatre exemplaires","status":"PASS"},{"name":"biosyn: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"biosyn: bases à 20 PV","status":"PASS"},{"name":"biosyn: mains 7/8","status":"PASS"},{"name":"biosyn: réserve 1/1","status":"PASS"},{"name":"nexus: paquet de 60 cartes","status":"PASS"},{"name":"nexus: maximum quatre exemplaires","status":"PASS"},{"name":"nexus: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nexus: bases à 20 PV","status":"PASS"},{"name":"nexus: mains 7/8","status":"PASS"},{"name":"nexus: réserve 1/1","status":"PASS"},{"name":"Tour suivant: capacité 2 et recharge","status":"PASS"},{"name":"Troisième tour: capacité 3 et recharge","status":"PASS"},{"name":"Rapidité: attaque au tour d’arrivée","status":"PASS"},{"name":"Sans Rapidité: ne peut attaquer au tour d’arrivée","status":"PASS"},{"name":"Une unité engagée ne peut pas attaquer","status":"PASS"},{"name":"Une unité terrestre ordinaire ne bloque pas le Vol","status":"PASS"},{"name":"Une unité Anti-aérien bloque le Vol","status":"PASS"},{"name":"Une unité avec Vol bloque le Vol","status":"PASS"},{"name":"Une unité à faible attaque sans Détection ne bloque pas Furtivité","status":"PASS"},{"name":"Une unité avec Détection bloque Furtivité","status":"PASS"},{"name":"Une unité ATQ 3+ bloque Furtivité","status":"PASS"},{"name":"Synchronisation inactive avec 0 ou 1 allié","status":"PASS"},{"name":"Synchronisation active avec 2 alliés","status":"PASS"},{"name":"Centre de commandement: +1 attaque","status":"PASS"},{"name":"Sonde d’Observation 2/2","status":"PASS"},{"name":"Agent Fantôme 2/3","status":"PASS"},{"name":"Opérateur brouilleur 2/2","status":"PASS"},{"name":"Spectre: 2 Opérateurs brouilleurs dans deck initial","status":"PASS"},{"name":"Sérialisation de partie dans stockage simulé","status":"PASS"},{"name":"Sauvegarde simulée comporte profil des deux camps et phase","status":"PASS"},{"name":"Une importation au format invalide est rejetée","status":"PASS"},{"name":"Pioche avec deck vide: PV = 0","status":"PASS"},{"name":"Épuisement du deck: partie terminée","status":"PASS"},{"name":"Épuisement du deck: victoire adverse","status":"PASS"},{"name":"Aucune erreur JavaScript pendant tests moteur","status":"PASS"},{"name":"Fichier original jamais modifié","status":"PASS"}]},{"id":"rc18-rc14-26","label":"Sauvegardes et accessibilité (26)","total":26,"passed":26,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/rejeu_test_rc14_targeted.py","origin":"rejouée","cases":[{"name":"Accueil initial","status":"PASS"},{"name":"Démarrage d’une partie","status":"PASS"},{"name":"Sauvegarde valide compatible ancienne version","status":"PASS"},{"name":"Import rejeté: pile null","status":"PASS"},{"name":"Import rejeté: pile id faux","status":"PASS"},{"name":"Import rejeté: pile owner faux","status":"PASS"},{"name":"Import rejeté: attaquants sans unité","status":"PASS"},{"name":"Import rejeté: bloqueur invalide","status":"PASS"},{"name":"Import rejeté: réaction après inconnu","status":"PASS"},{"name":"Import rejeté: unités UID dupliqués","status":"PASS"},{"name":"Import rejeté: bonus de carte malformé","status":"PASS"},{"name":"Import rejeté: log null","status":"PASS"},{"name":"Import rejeté: faction inconnue","status":"PASS"},{"name":"Import rejeté: phase sans pile","status":"PASS"},{"name":"Import rejeté: decks modifiés","status":"PASS"},{"name":"Sauvegarde avec vraie réaction valide","status":"PASS"},{"name":"Commandes infos hors bouton principal","status":"PASS"},{"name":"Boutons info alignés et visibles","status":"PASS"},{"name":"Entrée ouvre la fiche de la carte","status":"PASS"},{"name":"Entrée sans sélection involontaire","status":"PASS"},{"name":"Espace ouvre la fiche de la carte","status":"PASS"},{"name":"Clavier ouvre une capacité","status":"PASS"},{"name":"Fiche unité terrain séparée","status":"PASS"},{"name":"Entrée ouvre la fiche de l’unité terrain","status":"PASS"},{"name":"Échec transaction préserve partie et stockage","status":"PASS"},{"name":"Aucune exception JS dans la page","status":"PASS"}]},{"id":"rc18-rc14-14","label":"Robustesse avancée (14)","total":14,"passed":14,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/rejeu_test_rc14_advanced.py","origin":"rejouée","cases":[{"name":"Blocage légal accepté à l’import","status":"PASS"},{"name":"Bloqueur engagé rejeté à l’import","status":"PASS"},{"name":"Import JSON tronqué refusé sans mutation","status":"PASS"},{"name":"Import valide ouvre confirmation avant commit","status":"PASS"},{"name":"Confirmation remplace la partie et les stats dans le stockage","status":"PASS"},{"name":"Rollback après erreur de rendu: mémoire+stockage+interface","status":"PASS"},{"name":"Stockage refusé: progression inchangée","status":"PASS"},{"name":"Info accessible à 320px","status":"PASS"},{"name":"Info accessible à 393px","status":"PASS"},{"name":"Info accessible à 768px","status":"PASS"},{"name":"Info accessible à 1280px","status":"PASS"},{"name":"Clic fiche n’active ni la carte ni sa consommation","status":"PASS"},{"name":"Capture du rendu de la main générée","status":"PASS"},{"name":"Aucune exception JavaScript non provoquée","status":"PASS"}]},{"id":"rc18-rc15-128","label":"Défense et scroll (128)","total":128,"passed":128,"failed":0,"notRun":0,"source":"","script":"scripts/qa16/test_rc15_defense.py","origin":"rejouée","cases":[{"name":"393px: conditions fixture","status":"PASS"},{"name":"393px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"393px: bandes défilables","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"393px: première attribution enregistrée","status":"PASS"},{"name":"393px: annulation désormais activée","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: réaffectation sans doublon","status":"PASS"},{"name":"393px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"393px: scroll après annulation","status":"PASS"},{"name":"393px: annulation simple laisse la première","status":"PASS"},{"name":"393px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"393px: annulation impossible à vide","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"393px: scroll après Tout effacer","status":"PASS"},{"name":"393px: défense automatique cohérente","status":"PASS"},{"name":"393px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"393px: scroll après défense auto + annulation","status":"PASS"},{"name":"393px: désélection sans suppression des blocages","status":"PASS"},{"name":"393px: scroll après désélection","status":"PASS"},{"name":"393px: confirmation affichée","status":"PASS"},{"name":"393px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"393px: scroll après annulation confirmation","status":"PASS"},{"name":"393px: résolution ferme la phase de défense","status":"PASS"},{"name":"393px: pas de bouton retour après résolution","status":"PASS"},{"name":"393px: aucune erreur JS","status":"PASS"},{"name":"320px: conditions fixture","status":"PASS"},{"name":"320px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"320px: bandes défilables","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"320px: première attribution enregistrée","status":"PASS"},{"name":"320px: annulation désormais activée","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: réaffectation sans doublon","status":"PASS"},{"name":"320px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"320px: scroll après annulation","status":"PASS"},{"name":"320px: annulation simple laisse la première","status":"PASS"},{"name":"320px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"320px: annulation impossible à vide","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"320px: scroll après Tout effacer","status":"PASS"},{"name":"320px: défense automatique cohérente","status":"PASS"},{"name":"320px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"320px: scroll après défense auto + annulation","status":"PASS"},{"name":"320px: désélection sans suppression des blocages","status":"PASS"},{"name":"320px: scroll après désélection","status":"PASS"},{"name":"320px: confirmation affichée","status":"PASS"},{"name":"320px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"320px: scroll après annulation confirmation","status":"PASS"},{"name":"320px: résolution ferme la phase de défense","status":"PASS"},{"name":"320px: pas de bouton retour après résolution","status":"PASS"},{"name":"320px: aucune erreur JS","status":"PASS"},{"name":"768px: conditions fixture","status":"PASS"},{"name":"768px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"768px: bandes défilables","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"768px: première attribution enregistrée","status":"PASS"},{"name":"768px: annulation désormais activée","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: réaffectation sans doublon","status":"PASS"},{"name":"768px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"768px: scroll après annulation","status":"PASS"},{"name":"768px: annulation simple laisse la première","status":"PASS"},{"name":"768px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"768px: annulation impossible à vide","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"768px: scroll après Tout effacer","status":"PASS"},{"name":"768px: défense automatique cohérente","status":"PASS"},{"name":"768px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"768px: scroll après défense auto + annulation","status":"PASS"},{"name":"768px: désélection sans suppression des blocages","status":"PASS"},{"name":"768px: scroll après désélection","status":"PASS"},{"name":"768px: confirmation affichée","status":"PASS"},{"name":"768px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"768px: scroll après annulation confirmation","status":"PASS"},{"name":"768px: résolution ferme la phase de défense","status":"PASS"},{"name":"768px: pas de bouton retour après résolution","status":"PASS"},{"name":"768px: aucune erreur JS","status":"PASS"},{"name":"1280px: conditions fixture","status":"PASS"},{"name":"1280px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"1280px: bandes défilables","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"1280px: première attribution enregistrée","status":"PASS"},{"name":"1280px: annulation désormais activée","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: réaffectation sans doublon","status":"PASS"},{"name":"1280px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"1280px: scroll après annulation","status":"PASS"},{"name":"1280px: annulation simple laisse la première","status":"PASS"},{"name":"1280px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"1280px: annulation impossible à vide","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"1280px: scroll après Tout effacer","status":"PASS"},{"name":"1280px: défense automatique cohérente","status":"PASS"},{"name":"1280px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"1280px: scroll après défense auto + annulation","status":"PASS"},{"name":"1280px: désélection sans suppression des blocages","status":"PASS"},{"name":"1280px: scroll après désélection","status":"PASS"},{"name":"1280px: confirmation affichée","status":"PASS"},{"name":"1280px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"1280px: scroll après annulation confirmation","status":"PASS"},{"name":"1280px: résolution ferme la phase de défense","status":"PASS"},{"name":"1280px: pas de bouton retour après résolution","status":"PASS"},{"name":"1280px: aucune erreur JS","status":"PASS"}]},{"id":"rc18-qa120","label":"Interface Qualité (120)","total":120,"passed":120,"failed":0,"notRun":0,"source":"","script":"scripts/test_quality_rc18.py","origin":"adaptée","cases":[{"name":"320/dark : page initiale OK","status":"PASS"},{"name":"320/dark : Qualité ouverte","status":"PASS"},{"name":"320/dark : bandeau rc18","status":"PASS"},{"name":"320/dark : 519/519 visibles","status":"PASS"},{"name":"320/dark : 40/40 visibles","status":"PASS"},{"name":"320/dark : 9 suites rc16","status":"PASS"},{"name":"320/dark : contenus non chargés par défaut","status":"PASS"},{"name":"320/dark : détail défense 128","status":"PASS"},{"name":"320/dark : scénarios libellés","status":"PASS"},{"name":"320/dark : rc14 déplié","status":"PASS"},{"name":"320/dark : détail rc14","status":"PASS"},{"name":"320/dark : ancien inventaire","status":"PASS"},{"name":"320/dark : historique 52","status":"PASS"},{"name":"320/dark : 10 auto-contrôles","status":"PASS"},{"name":"320/dark : aucune erreur JS","status":"PASS"},{"name":"320/light : page initiale OK","status":"PASS"},{"name":"320/light : Qualité ouverte","status":"PASS"},{"name":"320/light : bandeau rc18","status":"PASS"},{"name":"320/light : 519/519 visibles","status":"PASS"},{"name":"320/light : 40/40 visibles","status":"PASS"},{"name":"320/light : 9 suites rc16","status":"PASS"},{"name":"320/light : contenus non chargés par défaut","status":"PASS"},{"name":"320/light : détail défense 128","status":"PASS"},{"name":"320/light : scénarios libellés","status":"PASS"},{"name":"320/light : rc14 déplié","status":"PASS"},{"name":"320/light : détail rc14","status":"PASS"},{"name":"320/light : ancien inventaire","status":"PASS"},{"name":"320/light : historique 52","status":"PASS"},{"name":"320/light : 10 auto-contrôles","status":"PASS"},{"name":"320/light : aucune erreur JS","status":"PASS"},{"name":"393/dark : page initiale OK","status":"PASS"},{"name":"393/dark : Qualité ouverte","status":"PASS"},{"name":"393/dark : bandeau rc18","status":"PASS"},{"name":"393/dark : 519/519 visibles","status":"PASS"},{"name":"393/dark : 40/40 visibles","status":"PASS"},{"name":"393/dark : 9 suites rc16","status":"PASS"},{"name":"393/dark : contenus non chargés par défaut","status":"PASS"},{"name":"393/dark : détail défense 128","status":"PASS"},{"name":"393/dark : scénarios libellés","status":"PASS"},{"name":"393/dark : rc14 déplié","status":"PASS"},{"name":"393/dark : détail rc14","status":"PASS"},{"name":"393/dark : ancien inventaire","status":"PASS"},{"name":"393/dark : historique 52","status":"PASS"},{"name":"393/dark : 10 auto-contrôles","status":"PASS"},{"name":"393/dark : aucune erreur JS","status":"PASS"},{"name":"393/light : page initiale OK","status":"PASS"},{"name":"393/light : Qualité ouverte","status":"PASS"},{"name":"393/light : bandeau rc18","status":"PASS"},{"name":"393/light : 519/519 visibles","status":"PASS"},{"name":"393/light : 40/40 visibles","status":"PASS"},{"name":"393/light : 9 suites rc16","status":"PASS"},{"name":"393/light : contenus non chargés par défaut","status":"PASS"},{"name":"393/light : détail défense 128","status":"PASS"},{"name":"393/light : scénarios libellés","status":"PASS"},{"name":"393/light : rc14 déplié","status":"PASS"},{"name":"393/light : détail rc14","status":"PASS"},{"name":"393/light : ancien inventaire","status":"PASS"},{"name":"393/light : historique 52","status":"PASS"},{"name":"393/light : 10 auto-contrôles","status":"PASS"},{"name":"393/light : aucune erreur JS","status":"PASS"},{"name":"768/dark : page initiale OK","status":"PASS"},{"name":"768/dark : Qualité ouverte","status":"PASS"},{"name":"768/dark : bandeau rc18","status":"PASS"},{"name":"768/dark : 519/519 visibles","status":"PASS"},{"name":"768/dark : 40/40 visibles","status":"PASS"},{"name":"768/dark : 9 suites rc16","status":"PASS"},{"name":"768/dark : contenus non chargés par défaut","status":"PASS"},{"name":"768/dark : détail défense 128","status":"PASS"},{"name":"768/dark : scénarios libellés","status":"PASS"},{"name":"768/dark : rc14 déplié","status":"PASS"},{"name":"768/dark : détail rc14","status":"PASS"},{"name":"768/dark : ancien inventaire","status":"PASS"},{"name":"768/dark : historique 52","status":"PASS"},{"name":"768/dark : 10 auto-contrôles","status":"PASS"},{"name":"768/dark : aucune erreur JS","status":"PASS"},{"name":"768/light : page initiale OK","status":"PASS"},{"name":"768/light : Qualité ouverte","status":"PASS"},{"name":"768/light : bandeau rc18","status":"PASS"},{"name":"768/light : 519/519 visibles","status":"PASS"},{"name":"768/light : 40/40 visibles","status":"PASS"},{"name":"768/light : 9 suites rc16","status":"PASS"},{"name":"768/light : contenus non chargés par défaut","status":"PASS"},{"name":"768/light : détail défense 128","status":"PASS"},{"name":"768/light : scénarios libellés","status":"PASS"},{"name":"768/light : rc14 déplié","status":"PASS"},{"name":"768/light : détail rc14","status":"PASS"},{"name":"768/light : ancien inventaire","status":"PASS"},{"name":"768/light : historique 52","status":"PASS"},{"name":"768/light : 10 auto-contrôles","status":"PASS"},{"name":"768/light : aucune erreur JS","status":"PASS"},{"name":"1280/dark : page initiale OK","status":"PASS"},{"name":"1280/dark : Qualité ouverte","status":"PASS"},{"name":"1280/dark : bandeau rc18","status":"PASS"},{"name":"1280/dark : 519/519 visibles","status":"PASS"},{"name":"1280/dark : 40/40 visibles","status":"PASS"},{"name":"1280/dark : 9 suites rc16","status":"PASS"},{"name":"1280/dark : contenus non chargés par défaut","status":"PASS"},{"name":"1280/dark : détail défense 128","status":"PASS"},{"name":"1280/dark : scénarios libellés","status":"PASS"},{"name":"1280/dark : rc14 déplié","status":"PASS"},{"name":"1280/dark : détail rc14","status":"PASS"},{"name":"1280/dark : ancien inventaire","status":"PASS"},{"name":"1280/dark : historique 52","status":"PASS"},{"name":"1280/dark : 10 auto-contrôles","status":"PASS"},{"name":"1280/dark : aucune erreur JS","status":"PASS"},{"name":"1280/light : page initiale OK","status":"PASS"},{"name":"1280/light : Qualité ouverte","status":"PASS"},{"name":"1280/light : bandeau rc18","status":"PASS"},{"name":"1280/light : 519/519 visibles","status":"PASS"},{"name":"1280/light : 40/40 visibles","status":"PASS"},{"name":"1280/light : 9 suites rc16","status":"PASS"},{"name":"1280/light : contenus non chargés par défaut","status":"PASS"},{"name":"1280/light : détail défense 128","status":"PASS"},{"name":"1280/light : scénarios libellés","status":"PASS"},{"name":"1280/light : rc14 déplié","status":"PASS"},{"name":"1280/light : détail rc14","status":"PASS"},{"name":"1280/light : ancien inventaire","status":"PASS"},{"name":"1280/light : historique 52","status":"PASS"},{"name":"1280/light : 10 auto-contrôles","status":"PASS"},{"name":"1280/light : aucune erreur JS","status":"PASS"}]},{"id":"rc18-info152","label":"Bouton info et capacités (152)","total":152,"passed":152,"failed":0,"notRun":0,"source":"","script":"scripts/test_info_rc18.py","origin":"nouvelle","cases":[{"name":"320/light : phase défensive sans erreur","status":"PASS"},{"name":"320/light : 9 cartes terrain présentes","status":"PASS"},{"name":"320/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"320/light : badges visibles avec libellés","status":"PASS"},{"name":"320/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"320/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"320/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"320/light : boutons i visuellement compacts","status":"PASS"},{"name":"320/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"320/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"320/light : cercles i plats sans ombres","status":"PASS"},{"name":"320/light : bouton transparent sans ombre","status":"PASS"},{"name":"320/light : bordure associée à la faction","status":"PASS"},{"name":"320/light : visibilité i à contraste acceptable","status":"PASS"},{"name":"320/light : bouton i indépendant et nommé","status":"PASS"},{"name":"320/light : capacités ont aria-label","status":"PASS"},{"name":"320/light : aucune erreur JS","status":"PASS"},{"name":"320/dark : phase défensive sans erreur","status":"PASS"},{"name":"320/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"320/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"320/dark : badges visibles avec libellés","status":"PASS"},{"name":"320/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"320/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"320/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"320/dark : boutons i visuellement compacts","status":"PASS"},{"name":"320/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"320/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"320/dark : cercles i plats sans ombres","status":"PASS"},{"name":"320/dark : bouton transparent sans ombre","status":"PASS"},{"name":"320/dark : bordure associée à la faction","status":"PASS"},{"name":"320/dark : visibilité i à contraste acceptable","status":"PASS"},{"name":"320/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"320/dark : capacités ont aria-label","status":"PASS"},{"name":"320/dark : aucune erreur JS","status":"PASS"},{"name":"393/light : phase défensive sans erreur","status":"PASS"},{"name":"393/light : 9 cartes terrain présentes","status":"PASS"},{"name":"393/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"393/light : badges visibles avec libellés","status":"PASS"},{"name":"393/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"393/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"393/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"393/light : boutons i visuellement compacts","status":"PASS"},{"name":"393/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"393/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"393/light : cercles i plats sans ombres","status":"PASS"},{"name":"393/light : bouton transparent sans ombre","status":"PASS"},{"name":"393/light : bordure associée à la faction","status":"PASS"},{"name":"393/light : visibilité i à contraste acceptable","status":"PASS"},{"name":"393/light : bouton i indépendant et nommé","status":"PASS"},{"name":"393/light : capacités ont aria-label","status":"PASS"},{"name":"393/light : i ouvre fiche et non sélection de carte","status":"PASS"},{"name":"393/light : i ne change pas la défense","status":"PASS"},{"name":"393/light : capacité ouvre la bonne aide","status":"PASS"},{"name":"393/light : clic capacité ne change pas la défense","status":"PASS"},{"name":"393/light : i activable par Enter","status":"PASS"},{"name":"393/light : i activable par Space","status":"PASS"},{"name":"393/light : capacité activable par Enter","status":"PASS"},{"name":"393/light : capacité activable par Space","status":"PASS"},{"name":"393/light : aucune erreur JS","status":"PASS"},{"name":"393/dark : phase défensive sans erreur","status":"PASS"},{"name":"393/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"393/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"393/dark : badges visibles avec libellés","status":"PASS"},{"name":"393/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"393/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"393/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"393/dark : boutons i visuellement compacts","status":"PASS"},{"name":"393/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"393/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"393/dark : cercles i plats sans ombres","status":"PASS"},{"name":"393/dark : bouton transparent sans ombre","status":"PASS"},{"name":"393/dark : bordure associée à la faction","status":"PASS"},{"name":"393/dark : visibilité i à contraste acceptable","status":"PASS"},{"name":"393/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"393/dark : capacités ont aria-label","status":"PASS"},{"name":"393/dark : i ouvre fiche et non sélection de carte","status":"PASS"},{"name":"393/dark : i ne change pas la défense","status":"PASS"},{"name":"393/dark : capacité ouvre la bonne aide","status":"PASS"},{"name":"393/dark : clic capacité ne change pas la défense","status":"PASS"},{"name":"393/dark : i activable par Enter","status":"PASS"},{"name":"393/dark : i activable par Space","status":"PASS"},{"name":"393/dark : capacité activable par Enter","status":"PASS"},{"name":"393/dark : capacité activable par Space","status":"PASS"},{"name":"393/dark : aucune erreur JS","status":"PASS"},{"name":"768/light : phase défensive sans erreur","status":"PASS"},{"name":"768/light : 9 cartes terrain présentes","status":"PASS"},{"name":"768/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"768/light : badges visibles avec libellés","status":"PASS"},{"name":"768/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"768/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"768/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"768/light : boutons i visuellement compacts","status":"PASS"},{"name":"768/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"768/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"768/light : cercles i plats sans ombres","status":"PASS"},{"name":"768/light : bouton transparent sans ombre","status":"PASS"},{"name":"768/light : bordure associée à la faction","status":"PASS"},{"name":"768/light : visibilité i à contraste acceptable","status":"PASS"},{"name":"768/light : bouton i indépendant et nommé","status":"PASS"},{"name":"768/light : capacités ont aria-label","status":"PASS"},{"name":"768/light : aucune erreur JS","status":"PASS"},{"name":"768/dark : phase défensive sans erreur","status":"PASS"},{"name":"768/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"768/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"768/dark : badges visibles avec libellés","status":"PASS"},{"name":"768/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"768/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"768/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"768/dark : boutons i visuellement compacts","status":"PASS"},{"name":"768/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"768/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"768/dark : cercles i plats sans ombres","status":"PASS"},{"name":"768/dark : bouton transparent sans ombre","status":"PASS"},{"name":"768/dark : bordure associée à la faction","status":"PASS"},{"name":"768/dark : visibilité i à contraste acceptable","status":"PASS"},{"name":"768/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"768/dark : capacités ont aria-label","status":"PASS"},{"name":"768/dark : aucune erreur JS","status":"PASS"},{"name":"1280/light : phase défensive sans erreur","status":"PASS"},{"name":"1280/light : 9 cartes terrain présentes","status":"PASS"},{"name":"1280/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"1280/light : badges visibles avec libellés","status":"PASS"},{"name":"1280/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"1280/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"1280/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"1280/light : boutons i visuellement compacts","status":"PASS"},{"name":"1280/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"1280/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"1280/light : cercles i plats sans ombres","status":"PASS"},{"name":"1280/light : bouton transparent sans ombre","status":"PASS"},{"name":"1280/light : bordure associée à la faction","status":"PASS"},{"name":"1280/light : visibilité i à contraste acceptable","status":"PASS"},{"name":"1280/light : bouton i indépendant et nommé","status":"PASS"},{"name":"1280/light : capacités ont aria-label","status":"PASS"},{"name":"1280/light : aucune erreur JS","status":"PASS"},{"name":"1280/dark : phase défensive sans erreur","status":"PASS"},{"name":"1280/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"1280/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"1280/dark : badges visibles avec libellés","status":"PASS"},{"name":"1280/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"1280/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"1280/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"1280/dark : boutons i visuellement compacts","status":"PASS"},{"name":"1280/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"1280/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"1280/dark : cercles i plats sans ombres","status":"PASS"},{"name":"1280/dark : bouton transparent sans ombre","status":"PASS"},{"name":"1280/dark : bordure associée à la faction","status":"PASS"},{"name":"1280/dark : visibilité i à contraste acceptable","status":"PASS"},{"name":"1280/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"1280/dark : capacités ont aria-label","status":"PASS"},{"name":"1280/dark : aucune erreur JS","status":"PASS"}]},{"id":"rc18-palette24","label":"Couleurs des six factions (24)","total":24,"passed":24,"failed":0,"notRun":0,"source":"","script":"scripts/test_factions_rc18.py","origin":"nouvelle","cases":[{"name":"light : faction helios · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction helios · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction nyx · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction nyx · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction synode · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction synode · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction spectre · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction spectre · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction biosyn · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction biosyn · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction nexus · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"light : faction nexus · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction helios · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction helios · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction nyx · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction nyx · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction synode · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction synode · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction spectre · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction spectre · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction biosyn · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction biosyn · enemy : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction nexus · ally : couleur/taille/zone tactile","status":"PASS"},{"name":"dark : faction nexus · enemy : couleur/taille/zone tactile","status":"PASS"}]}]},{"id":"rc17","version":"","date":"26/11/2026","source":"TECHNOLOGIE_V2.10.0-rc.17_CAPACITES_INFOS_CORRIGES.html","archive":"TECHNOLOGIE_V2.10.0-rc.17_TESTS_ET_RAPPORT.zip","environment":"Chromium automatisé · écrans 320, 393, 768 et 1280 px · thèmes clair/sombre · stockage mémoire simulé · images omises seulement dans les copies de test","notes":"Contrôles sur code réel avec scripts de test séparés. Les suites sont partiellement redondantes. Aucun test sur un téléphone Android physique. Les nouveaux tests visuels contrôlent les badges et le bouton ⓘ sans changer le gameplay.","suites":[{"id":"rc17-reg52","label":"Régression fonctionnelle (52)","total":52,"passed":52,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_regression_52.py","origin":"adaptée","cases":[{"name":"Le fichier HTML démarre dans Chromium","status":"PASS"},{"name":"La version est présente","status":"PASS"},{"name":"La page d’accueil s’ouvre au démarrage","status":"PASS"},{"name":"Le bouton principal d’accueil est présent","status":"PASS"},{"name":"Les 8 entrées principales de l’accueil sont présentes","status":"PASS"},{"name":"Aucune erreur JavaScript au démarrage","status":"PASS"},{"name":"Nouvelle partie est accessible depuis l’accueil","status":"PASS"},{"name":"Guide des factions est accessible depuis l’accueil","status":"PASS"},{"name":"Encyclopédie est accessible depuis l’accueil","status":"PASS"},{"name":"Créer mon deck est accessible depuis l’accueil","status":"PASS"},{"name":"Sauvegardes est accessible depuis l’accueil","status":"PASS"},{"name":"Tutoriel est accessible depuis l’accueil","status":"PASS"},{"name":"Règles est accessible depuis l’accueil","status":"PASS"},{"name":"Réglages est accessible depuis l’accueil","status":"PASS"},{"name":"L’écran Nouvelle partie s’ouvre","status":"PASS"},{"name":"Les 6 factions jouables sont proposées","status":"PASS"},{"name":"Une faction est sélectionnée visuellement","status":"PASS"},{"name":"Deux modes de choix adversaire sont présents","status":"PASS"},{"name":"Le mode manuel affiche Faction adverse","status":"PASS"},{"name":"Le sélecteur personnalisé affiche les 6 factions","status":"PASS"},{"name":"Le select Android natif est absent","status":"PASS"},{"name":"Commencer la partie est disponible","status":"PASS"},{"name":"Le tutoriel s’ouvre","status":"PASS"},{"name":"Le tutoriel annonce 5 étapes","status":"PASS"},{"name":"L’étape 1 explique l’énergie","status":"PASS"},{"name":"L’exercice interactif peut être validé","status":"PASS"},{"name":"Étape suivante ouvre Déployer une unité","status":"PASS"},{"name":"Quitter le tutoriel est disponible","status":"PASS"},{"name":"L’Encyclopédie s’ouvre","status":"PASS"},{"name":"Les 6 filtres de faction sont présents","status":"PASS"},{"name":"La recherche de cartes est présente","status":"PASS"},{"name":"Les 4 filtres de type sont présents","status":"PASS"},{"name":"Les cartes proposent Voir la fiche","status":"PASS"},{"name":"Le Guide des 6 factions s’ouvre","status":"PASS"},{"name":"L’atelier des decks s’ouvre","status":"PASS"},{"name":"Le compteur sur 60 cartes est présent","status":"PASS"},{"name":"Recherche et filtres du deck sont présents","status":"PASS"},{"name":"Les commandes + et − sont présentes","status":"PASS"},{"name":"L’écran Sauvegardes s’ouvre","status":"PASS"},{"name":"Export et import sont proposés","status":"PASS"},{"name":"Une partie crée deux bases","status":"PASS"},{"name":"La phase principale I est affichée au départ","status":"PASS"},{"name":"Les deux réserves d’énergie sont affichées","status":"PASS"},{"name":"La main du joueur contient des cartes","status":"PASS"},{"name":"Passer au combat est disponible","status":"PASS"},{"name":"La navigation basse contient 5 boutons","status":"PASS"},{"name":"Tour, Terrain, Main, Journal, Cartes sont présents","status":"PASS"},{"name":"Cliquer une carte de main ouvre la barre d’action sans fiche automatique","status":"PASS"},{"name":"L’IA saute la défense avec 0 attaquant","status":"PASS"},{"name":"Les capacités possèdent une fiche d’information","status":"PASS"},{"name":"La liaison de blocage est recalculée pendant le scroll","status":"PASS"},{"name":"L’ouverture d’une fiche terrain reste une action dédiée","status":"PASS"}]},{"id":"rc17-nav82","label":"Navigation générale (82)","total":82,"passed":82,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_navigation_82_53.py","origin":"adaptée","cases":[{"name":"Accueil initial présent","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en haut","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en bas","status":"PASS"},{"name":"Nouvelle partie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Guide des factions s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en haut","status":"PASS"},{"name":"Guide des factions Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en bas","status":"PASS"},{"name":"Guide des factions Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en haut","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en bas","status":"PASS"},{"name":"Encyclopédie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en haut","status":"PASS"},{"name":"Créer mon deck Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en bas","status":"PASS"},{"name":"Créer mon deck Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en haut","status":"PASS"},{"name":"Sauvegardes Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en bas","status":"PASS"},{"name":"Sauvegardes Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Tutoriel s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en haut","status":"PASS"},{"name":"Tutoriel Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en bas","status":"PASS"},{"name":"Tutoriel Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Règles s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en haut","status":"PASS"},{"name":"Règles Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en bas","status":"PASS"},{"name":"Règles Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en haut","status":"PASS"},{"name":"Réglages Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en bas","status":"PASS"},{"name":"Réglages Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie → fiche ouvre une fiche complète","status":"PASS"},{"name":"Retour aux cartes revient à l’Encyclopédie","status":"PASS"},{"name":"Fermer après retour aux cartes revient à l’Accueil","status":"PASS"},{"name":"Tutoriel étape 1 peut être validée","status":"PASS"},{"name":"Tutoriel passe à l’étape 2","status":"PASS"},{"name":"Tutoriel étape 2 propose Précédent","status":"PASS"},{"name":"Précédent revient à l’étape 1","status":"PASS"},{"name":"Fermer le Tutoriel revient à l’Accueil","status":"PASS"},{"name":"Guide propose de choisir une faction","status":"PASS"},{"name":"Choisir une faction ouvre Nouvelle partie sans perdre l’Accueil","status":"PASS"},{"name":"Fermer Nouvelle partie après le Guide revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie propose Guide & choix de faction","status":"PASS"},{"name":"Guide ouvert depuis Nouvelle partie reste au-dessus de l’Accueil","status":"PASS"},{"name":"Guide → choisir faction revient à Nouvelle partie","status":"PASS"},{"name":"Fermer revient ensuite à l’Accueil","status":"PASS"},{"name":"Une Partie active devient le contexte courant","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à la Partie","status":"PASS"},{"name":"Règles s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Règles Fermer haut revient à la Partie","status":"PASS"},{"name":"Deck builder s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Deck builder Fermer haut revient à la Partie","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à la Partie","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Réglages Fermer haut revient à la Partie","status":"PASS"},{"name":"Guide est accessible depuis la Partie","status":"PASS"},{"name":"Guide s’ouvre sans créer d’Accueil derrière","status":"PASS"},{"name":"Guide Fermer bas revient à la Partie","status":"PASS"},{"name":"Centre juridique accessible depuis la Partie","status":"PASS"},{"name":"Centre juridique s’ouvre au-dessus de la Partie","status":"PASS"},{"name":"Confidentialité accessible depuis Centre juridique","status":"PASS"},{"name":"La page Confidentialité s’ouvre","status":"PASS"},{"name":"Sous-page juridique propose Centre juridique","status":"PASS"},{"name":"Retour Centre juridique fonctionne","status":"PASS"},{"name":"Fermer Centre juridique revient à la Partie","status":"PASS"},{"name":"Bouton Accueil de la Partie ouvre explicitement l’Accueil","status":"PASS"},{"name":"Accueil propose Continuer ma partie","status":"PASS"},{"name":"Continuer ma partie revient à la Partie","status":"PASS"},{"name":"Aucune erreur JavaScript pendant l’audit","status":"PASS"},{"name":"Aucune erreur console pendant l’audit","status":"PASS"}]},{"id":"rc17-mobile53","label":"Navigation mobile simulée (53)","total":53,"passed":53,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_navigation_82_53.py","origin":"adaptée","cases":[{"name":"Android étroit Accueil chargé","status":"PASS"},{"name":"Nouvelle partie ouverture mobile","status":"PASS"},{"name":"Nouvelle partie Fermer haut visible","status":"PASS"},{"name":"Nouvelle partie Fermer bas présent","status":"PASS"},{"name":"Nouvelle partie Fermer bas reste compact à droite","status":"PASS"},{"name":"Nouvelle partie retour Accueil mobile","status":"PASS"},{"name":"Guide des 6 factions ouverture mobile","status":"PASS"},{"name":"Guide des 6 factions Fermer haut visible","status":"PASS"},{"name":"Guide des 6 factions Fermer bas présent","status":"PASS"},{"name":"Guide des 6 factions Fermer bas reste compact à droite","status":"PASS"},{"name":"Guide des 6 factions retour Accueil mobile","status":"PASS"},{"name":"Collection des cartes ouverture mobile","status":"PASS"},{"name":"Collection des cartes Fermer haut visible","status":"PASS"},{"name":"Collection des cartes Fermer bas présent","status":"PASS"},{"name":"Collection des cartes Fermer bas reste compact à droite","status":"PASS"},{"name":"Collection des cartes retour Accueil mobile","status":"PASS"},{"name":"Construction de deck ouverture mobile","status":"PASS"},{"name":"Construction de deck Fermer haut visible","status":"PASS"},{"name":"Construction de deck Fermer bas présent","status":"PASS"},{"name":"Construction de deck Fermer bas reste compact à droite","status":"PASS"},{"name":"Construction de deck retour Accueil mobile","status":"PASS"},{"name":"Sauvegardes ouverture mobile","status":"PASS"},{"name":"Sauvegardes Fermer haut visible","status":"PASS"},{"name":"Sauvegardes Fermer bas présent","status":"PASS"},{"name":"Sauvegardes Fermer bas reste compact à droite","status":"PASS"},{"name":"Sauvegardes retour Accueil mobile","status":"PASS"},{"name":"Lire son énergie ouverture mobile","status":"PASS"},{"name":"Lire son énergie Fermer haut visible","status":"PASS"},{"name":"Lire son énergie Fermer bas présent","status":"PASS"},{"name":"Lire son énergie Fermer bas reste compact à droite","status":"PASS"},{"name":"Lire son énergie retour Accueil mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE ouverture mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer haut visible","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas présent","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas reste compact à droite","status":"PASS"},{"name":"Règles de TECHNOLOGIE retour Accueil mobile","status":"PASS"},{"name":"Réglages ouverture mobile","status":"PASS"},{"name":"Réglages Fermer haut visible","status":"PASS"},{"name":"Réglages Fermer bas présent","status":"PASS"},{"name":"Réglages Fermer bas reste compact à droite","status":"PASS"},{"name":"Réglages retour Accueil mobile","status":"PASS"},{"name":"Android étroit Partie active","status":"PASS"},{"name":"Partie → Collection des cartes mobile","status":"PASS"},{"name":"Collection des cartes → Partie mobile","status":"PASS"},{"name":"Partie → Règles de TECHNOLOGIE mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE → Partie mobile","status":"PASS"},{"name":"Partie → Construction de deck mobile","status":"PASS"},{"name":"Construction de deck → Partie mobile","status":"PASS"},{"name":"Partie → Nouvelle partie mobile","status":"PASS"},{"name":"Nouvelle partie → Partie mobile","status":"PASS"},{"name":"Partie → Réglages mobile","status":"PASS"},{"name":"Réglages → Partie mobile","status":"PASS"},{"name":"Aucune erreur JavaScript mobile","status":"PASS"}]},{"id":"rc17-gameplay41","label":"Gameplay et combat (41)","total":41,"passed":41,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_gameplay_41.py","origin":"adaptée","cases":[{"name":"01. Le moteur réel est exposé au banc de test","status":"PASS"},{"name":"02. Bases à 20 PV","status":"PASS"},{"name":"03. Main initiale 7 / 8 cartes","status":"PASS"},{"name":"04. Énergie joueur 1/1","status":"PASS"},{"name":"05. Phase initiale principale I","status":"PASS"},{"name":"06. Une dépense réduit la réserve sans toucher à la capacité","status":"PASS"},{"name":"07. Début tour suivant: capacité +1 et recharge complète","status":"PASS"},{"name":"08. Le nouveau tour pioche une carte","status":"PASS"},{"name":"09. Déployer une unité paie son coût et retire la carte","status":"PASS"},{"name":"10. Une unité normale ne peut pas attaquer le tour de son arrivée","status":"PASS"},{"name":"11. Une unité Rapidité peut attaquer immédiatement","status":"PASS"},{"name":"12. Confirmer l’attaque ouvre une fenêtre de réaction","status":"PASS"},{"name":"13. Attaque non bloquée inflige des dégâts à la base","status":"PASS"},{"name":"14. Après combat, passage en principale II","status":"PASS"},{"name":"15. L’attaquant est engagé après l’assaut","status":"PASS"},{"name":"16. Une attaque bloquée ne touche pas la base sans Percée","status":"PASS"},{"name":"17. Les dégâts simultanés peuvent détruire le bloqueur","status":"PASS"},{"name":"18. L’attaquant reçoit aussi les dégâts du bloqueur","status":"PASS"},{"name":"19. Percée transmet le surplus après le bloqueur","status":"PASS"},{"name":"20. Bunker orbital réduit les dégâts directs de 1","status":"PASS"},{"name":"21. Blindage réduit les dégâts reçus par l’unité","status":"PASS"},{"name":"22. Deux technologies sont jouables dans la pile","status":"PASS"},{"name":"23. LIFO: le Contre neutralise l’effet joué avant lui","status":"PASS"},{"name":"24. La pile est vide après résolution","status":"PASS"},{"name":"25. L’IA peut préparer Bouclier de phase face à des dégâts directs","status":"PASS"},{"name":"26. Bouclier de phase absorbe un assaut de 2 dégâts","status":"PASS"},{"name":"27. Le bouclier temporaire est remis à zéro après le combat","status":"PASS"},{"name":"28. Fin du tour joueur lance le tour IA","status":"PASS"},{"name":"29. Valider la défense ouvre la réaction de combat IA","status":"PASS"},{"name":"30. L’assaut IA inflige des dégâts si non bloqué","status":"PASS"},{"name":"31. Après le tour IA, retour automatique à principale I joueur","status":"PASS"},{"name":"32. Le joueur reçoit sa recharge de tour après le tour IA","status":"PASS"},{"name":"33. Une attaque létale met la base adverse à 0","status":"PASS"},{"name":"34. La partie passe en état finished","status":"PASS"},{"name":"35. Le gagnant est le joueur","status":"PASS"},{"name":"36. La partie n’est comptée qu’une fois","status":"PASS"},{"name":"37. Une attaque létale IA met la base joueur à 0","status":"PASS"},{"name":"38. La partie passe en état finished avec gagnant IA","status":"PASS"},{"name":"39. Piocher avec un paquet vide met la base à 0","status":"PASS"},{"name":"40. Épuisement du paquet entraîne la défaite","status":"PASS"},{"name":"41. Aucune erreur JavaScript pendant l’audit","status":"PASS"}]},{"id":"rc17-complement123","label":"Contrôles complémentaires (123)","total":123,"passed":123,"failed":0,"notRun":0,"source":"","script":"scripts/run_tests.py","origin":"Banc complémentaire historique","cases":[{"name":"Images intégrées présentes dans le jeu original","status":"PASS"},{"name":"Script JavaScript exécutable détecté","status":"PASS"},{"name":"Script JavaScript 1 syntaxiquement valide","status":"PASS"},{"name":"mobile-clair: démarrage moteur","status":"PASS"},{"name":"mobile-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-clair: accueil accessible","status":"PASS"},{"name":"mobile-clair: nouvelle partie jouable","status":"PASS"},{"name":"mobile-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-clair: identité top","status":"PASS"},{"name":"mobile-clair: identité left","status":"PASS"},{"name":"mobile-clair: identité borderRadius","status":"PASS"},{"name":"mobile-clair: identité padding","status":"PASS"},{"name":"mobile-clair: identité fontSize","status":"PASS"},{"name":"mobile-clair: identité fontWeight","status":"PASS"},{"name":"mobile-clair: identité backgroundColor","status":"PASS"},{"name":"mobile-clair: identité color","status":"PASS"},{"name":"mobile-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"mobile-sombre: démarrage moteur","status":"PASS"},{"name":"mobile-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-sombre: accueil accessible","status":"PASS"},{"name":"mobile-sombre: nouvelle partie jouable","status":"PASS"},{"name":"mobile-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-sombre: identité top","status":"PASS"},{"name":"mobile-sombre: identité left","status":"PASS"},{"name":"mobile-sombre: identité borderRadius","status":"PASS"},{"name":"mobile-sombre: identité padding","status":"PASS"},{"name":"mobile-sombre: identité fontSize","status":"PASS"},{"name":"mobile-sombre: identité fontWeight","status":"PASS"},{"name":"mobile-sombre: identité backgroundColor","status":"PASS"},{"name":"mobile-sombre: identité color","status":"PASS"},{"name":"mobile-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-clair: démarrage moteur","status":"PASS"},{"name":"desktop-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-clair: accueil accessible","status":"PASS"},{"name":"desktop-clair: nouvelle partie jouable","status":"PASS"},{"name":"desktop-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-clair: identité top","status":"PASS"},{"name":"desktop-clair: identité left","status":"PASS"},{"name":"desktop-clair: identité borderRadius","status":"PASS"},{"name":"desktop-clair: identité padding","status":"PASS"},{"name":"desktop-clair: identité fontSize","status":"PASS"},{"name":"desktop-clair: identité fontWeight","status":"PASS"},{"name":"desktop-clair: identité backgroundColor","status":"PASS"},{"name":"desktop-clair: identité color","status":"PASS"},{"name":"desktop-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-sombre: démarrage moteur","status":"PASS"},{"name":"desktop-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-sombre: accueil accessible","status":"PASS"},{"name":"desktop-sombre: nouvelle partie jouable","status":"PASS"},{"name":"desktop-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-sombre: identité top","status":"PASS"},{"name":"desktop-sombre: identité left","status":"PASS"},{"name":"desktop-sombre: identité borderRadius","status":"PASS"},{"name":"desktop-sombre: identité padding","status":"PASS"},{"name":"desktop-sombre: identité fontSize","status":"PASS"},{"name":"desktop-sombre: identité fontWeight","status":"PASS"},{"name":"desktop-sombre: identité backgroundColor","status":"PASS"},{"name":"desktop-sombre: identité color","status":"PASS"},{"name":"desktop-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"Six factions jouables","status":"PASS"},{"name":"Catalogue de cartes non vide","status":"PASS"},{"name":"helios: paquet de 60 cartes","status":"PASS"},{"name":"helios: maximum quatre exemplaires","status":"PASS"},{"name":"helios: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"helios: bases à 20 PV","status":"PASS"},{"name":"helios: mains 7/8","status":"PASS"},{"name":"helios: réserve 1/1","status":"PASS"},{"name":"nyx: paquet de 60 cartes","status":"PASS"},{"name":"nyx: maximum quatre exemplaires","status":"PASS"},{"name":"nyx: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nyx: bases à 20 PV","status":"PASS"},{"name":"nyx: mains 7/8","status":"PASS"},{"name":"nyx: réserve 1/1","status":"PASS"},{"name":"synode: paquet de 60 cartes","status":"PASS"},{"name":"synode: maximum quatre exemplaires","status":"PASS"},{"name":"synode: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"synode: bases à 20 PV","status":"PASS"},{"name":"synode: mains 7/8","status":"PASS"},{"name":"synode: réserve 1/1","status":"PASS"},{"name":"spectre: paquet de 60 cartes","status":"PASS"},{"name":"spectre: maximum quatre exemplaires","status":"PASS"},{"name":"spectre: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"spectre: bases à 20 PV","status":"PASS"},{"name":"spectre: mains 7/8","status":"PASS"},{"name":"spectre: réserve 1/1","status":"PASS"},{"name":"biosyn: paquet de 60 cartes","status":"PASS"},{"name":"biosyn: maximum quatre exemplaires","status":"PASS"},{"name":"biosyn: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"biosyn: bases à 20 PV","status":"PASS"},{"name":"biosyn: mains 7/8","status":"PASS"},{"name":"biosyn: réserve 1/1","status":"PASS"},{"name":"nexus: paquet de 60 cartes","status":"PASS"},{"name":"nexus: maximum quatre exemplaires","status":"PASS"},{"name":"nexus: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nexus: bases à 20 PV","status":"PASS"},{"name":"nexus: mains 7/8","status":"PASS"},{"name":"nexus: réserve 1/1","status":"PASS"},{"name":"Tour suivant: capacité 2 et recharge","status":"PASS"},{"name":"Troisième tour: capacité 3 et recharge","status":"PASS"},{"name":"Rapidité: attaque au tour d’arrivée","status":"PASS"},{"name":"Sans Rapidité: ne peut attaquer au tour d’arrivée","status":"PASS"},{"name":"Une unité engagée ne peut pas attaquer","status":"PASS"},{"name":"Une unité terrestre ordinaire ne bloque pas le Vol","status":"PASS"},{"name":"Une unité Anti-aérien bloque le Vol","status":"PASS"},{"name":"Une unité avec Vol bloque le Vol","status":"PASS"},{"name":"Une unité à faible attaque sans Détection ne bloque pas Furtivité","status":"PASS"},{"name":"Une unité avec Détection bloque Furtivité","status":"PASS"},{"name":"Une unité ATQ 3+ bloque Furtivité","status":"PASS"},{"name":"Synchronisation inactive avec 0 ou 1 allié","status":"PASS"},{"name":"Synchronisation active avec 2 alliés","status":"PASS"},{"name":"Centre de commandement: +1 attaque","status":"PASS"},{"name":"Sonde d’Observation 2/2","status":"PASS"},{"name":"Agent Fantôme 2/3","status":"PASS"},{"name":"Opérateur brouilleur 2/2","status":"PASS"},{"name":"Spectre: 2 Opérateurs brouilleurs dans deck initial","status":"PASS"},{"name":"Sérialisation de partie dans stockage simulé","status":"PASS"},{"name":"Sauvegarde simulée comporte profil des deux camps et phase","status":"PASS"},{"name":"Une importation au format invalide est rejetée","status":"PASS"},{"name":"Pioche avec deck vide: PV = 0","status":"PASS"},{"name":"Épuisement du deck: partie terminée","status":"PASS"},{"name":"Épuisement du deck: victoire adverse","status":"PASS"},{"name":"Aucune erreur JavaScript pendant tests moteur","status":"PASS"},{"name":"Fichier original jamais modifié","status":"PASS"}]},{"id":"rc17-robust26","label":"Robustesse 26 tests","total":26,"passed":26,"failed":0,"notRun":0,"source":"","script":"scripts/rejeu_test_rc14_targeted.py","origin":"rejouée","cases":[{"name":"Accueil initial","status":"PASS"},{"name":"Démarrage d’une partie","status":"PASS"},{"name":"Sauvegarde valide compatible ancienne version","status":"PASS"},{"name":"Import rejeté: pile null","status":"PASS"},{"name":"Import rejeté: pile id faux","status":"PASS"},{"name":"Import rejeté: pile owner faux","status":"PASS"},{"name":"Import rejeté: attaquants sans unité","status":"PASS"},{"name":"Import rejeté: bloqueur invalide","status":"PASS"},{"name":"Import rejeté: réaction après inconnu","status":"PASS"},{"name":"Import rejeté: unités UID dupliqués","status":"PASS"},{"name":"Import rejeté: bonus de carte malformé","status":"PASS"},{"name":"Import rejeté: log null","status":"PASS"},{"name":"Import rejeté: faction inconnue","status":"PASS"},{"name":"Import rejeté: phase sans pile","status":"PASS"},{"name":"Import rejeté: decks modifiés","status":"PASS"},{"name":"Sauvegarde avec vraie réaction valide","status":"PASS"},{"name":"Commandes infos hors bouton principal","status":"PASS"},{"name":"Boutons info alignés et visibles","status":"PASS"},{"name":"Entrée ouvre la fiche de la carte","status":"PASS"},{"name":"Entrée sans sélection involontaire","status":"PASS"},{"name":"Espace ouvre la fiche de la carte","status":"PASS"},{"name":"Clavier ouvre une capacité","status":"PASS"},{"name":"Fiche unité terrain séparée","status":"PASS"},{"name":"Entrée ouvre la fiche de l’unité terrain","status":"PASS"},{"name":"Échec transaction préserve partie et stockage","status":"PASS"},{"name":"Aucune exception JS dans la page","status":"PASS"}]},{"id":"rc17-robust14","label":"Robustesse 14 tests","total":14,"passed":14,"failed":0,"notRun":0,"source":"","script":"scripts/rejeu_test_rc14_advanced.py","origin":"rejouée","cases":[{"name":"Blocage légal accepté à l’import","status":"PASS"},{"name":"Bloqueur engagé rejeté à l’import","status":"PASS"},{"name":"Import JSON tronqué refusé sans mutation","status":"PASS"},{"name":"Import valide ouvre confirmation avant commit","status":"PASS"},{"name":"Confirmation remplace la partie et les stats dans le stockage","status":"PASS"},{"name":"Rollback après erreur de rendu: mémoire+stockage+interface","status":"PASS"},{"name":"Stockage refusé: progression inchangée","status":"PASS"},{"name":"Info accessible à 320px","status":"PASS"},{"name":"Info accessible à 393px","status":"PASS"},{"name":"Info accessible à 768px","status":"PASS"},{"name":"Info accessible à 1280px","status":"PASS"},{"name":"Clic fiche n’active ni la carte ni sa consommation","status":"PASS"},{"name":"Capture du rendu de la main générée","status":"PASS"},{"name":"Aucune exception JavaScript non provoquée","status":"PASS"}]},{"id":"rc17-defense128","label":"Défense (128)","total":128,"passed":128,"failed":0,"notRun":0,"source":"","script":"scripts/test_rc15_defense.py","origin":"rejouée","cases":[{"name":"393px: conditions fixture","status":"PASS"},{"name":"393px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"393px: bandes défilables","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"393px: première attribution enregistrée","status":"PASS"},{"name":"393px: annulation désormais activée","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: réaffectation sans doublon","status":"PASS"},{"name":"393px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"393px: scroll après annulation","status":"PASS"},{"name":"393px: annulation simple laisse la première","status":"PASS"},{"name":"393px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"393px: annulation impossible à vide","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"393px: scroll après Tout effacer","status":"PASS"},{"name":"393px: défense automatique cohérente","status":"PASS"},{"name":"393px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"393px: scroll après défense auto + annulation","status":"PASS"},{"name":"393px: désélection sans suppression des blocages","status":"PASS"},{"name":"393px: scroll après désélection","status":"PASS"},{"name":"393px: confirmation affichée","status":"PASS"},{"name":"393px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"393px: scroll après annulation confirmation","status":"PASS"},{"name":"393px: résolution ferme la phase de défense","status":"PASS"},{"name":"393px: pas de bouton retour après résolution","status":"PASS"},{"name":"393px: aucune erreur JS","status":"PASS"},{"name":"320px: conditions fixture","status":"PASS"},{"name":"320px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"320px: bandes défilables","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"320px: première attribution enregistrée","status":"PASS"},{"name":"320px: annulation désormais activée","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: réaffectation sans doublon","status":"PASS"},{"name":"320px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"320px: scroll après annulation","status":"PASS"},{"name":"320px: annulation simple laisse la première","status":"PASS"},{"name":"320px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"320px: annulation impossible à vide","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"320px: scroll après Tout effacer","status":"PASS"},{"name":"320px: défense automatique cohérente","status":"PASS"},{"name":"320px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"320px: scroll après défense auto + annulation","status":"PASS"},{"name":"320px: désélection sans suppression des blocages","status":"PASS"},{"name":"320px: scroll après désélection","status":"PASS"},{"name":"320px: confirmation affichée","status":"PASS"},{"name":"320px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"320px: scroll après annulation confirmation","status":"PASS"},{"name":"320px: résolution ferme la phase de défense","status":"PASS"},{"name":"320px: pas de bouton retour après résolution","status":"PASS"},{"name":"320px: aucune erreur JS","status":"PASS"},{"name":"768px: conditions fixture","status":"PASS"},{"name":"768px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"768px: bandes défilables","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"768px: première attribution enregistrée","status":"PASS"},{"name":"768px: annulation désormais activée","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: réaffectation sans doublon","status":"PASS"},{"name":"768px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"768px: scroll après annulation","status":"PASS"},{"name":"768px: annulation simple laisse la première","status":"PASS"},{"name":"768px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"768px: annulation impossible à vide","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"768px: scroll après Tout effacer","status":"PASS"},{"name":"768px: défense automatique cohérente","status":"PASS"},{"name":"768px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"768px: scroll après défense auto + annulation","status":"PASS"},{"name":"768px: désélection sans suppression des blocages","status":"PASS"},{"name":"768px: scroll après désélection","status":"PASS"},{"name":"768px: confirmation affichée","status":"PASS"},{"name":"768px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"768px: scroll après annulation confirmation","status":"PASS"},{"name":"768px: résolution ferme la phase de défense","status":"PASS"},{"name":"768px: pas de bouton retour après résolution","status":"PASS"},{"name":"768px: aucune erreur JS","status":"PASS"},{"name":"1280px: conditions fixture","status":"PASS"},{"name":"1280px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"1280px: bandes défilables","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"1280px: première attribution enregistrée","status":"PASS"},{"name":"1280px: annulation désormais activée","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: réaffectation sans doublon","status":"PASS"},{"name":"1280px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"1280px: scroll après annulation","status":"PASS"},{"name":"1280px: annulation simple laisse la première","status":"PASS"},{"name":"1280px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"1280px: annulation impossible à vide","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"1280px: scroll après Tout effacer","status":"PASS"},{"name":"1280px: défense automatique cohérente","status":"PASS"},{"name":"1280px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"1280px: scroll après défense auto + annulation","status":"PASS"},{"name":"1280px: désélection sans suppression des blocages","status":"PASS"},{"name":"1280px: scroll après désélection","status":"PASS"},{"name":"1280px: confirmation affichée","status":"PASS"},{"name":"1280px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"1280px: scroll après annulation confirmation","status":"PASS"},{"name":"1280px: résolution ferme la phase de défense","status":"PASS"},{"name":"1280px: pas de bouton retour après résolution","status":"PASS"},{"name":"1280px: aucune erreur JS","status":"PASS"}]},{"id":"rc17-ui120","label":"Écran Qualité (120)","total":120,"passed":120,"failed":0,"notRun":0,"source":"","script":"scripts/test_quality_rc17.py","origin":"adaptée","cases":[{"name":"320/dark : page initiale OK","status":"PASS"},{"name":"320/dark : Qualité ouverte","status":"PASS"},{"name":"320/dark : bandeau rc17","status":"PASS"},{"name":"320/dark : 519/519 visibles","status":"PASS"},{"name":"320/dark : 40/40 visibles","status":"PASS"},{"name":"320/dark : 9 suites rc16","status":"PASS"},{"name":"320/dark : contenus non chargés par défaut","status":"PASS"},{"name":"320/dark : détail défense 128","status":"PASS"},{"name":"320/dark : scénarios libellés","status":"PASS"},{"name":"320/dark : rc14 déplié","status":"PASS"},{"name":"320/dark : détail rc14","status":"PASS"},{"name":"320/dark : ancien inventaire","status":"PASS"},{"name":"320/dark : historique 52","status":"PASS"},{"name":"320/dark : 10 auto-contrôles","status":"PASS"},{"name":"320/dark : aucune erreur JS","status":"PASS"},{"name":"320/light : page initiale OK","status":"PASS"},{"name":"320/light : Qualité ouverte","status":"PASS"},{"name":"320/light : bandeau rc17","status":"PASS"},{"name":"320/light : 519/519 visibles","status":"PASS"},{"name":"320/light : 40/40 visibles","status":"PASS"},{"name":"320/light : 9 suites rc16","status":"PASS"},{"name":"320/light : contenus non chargés par défaut","status":"PASS"},{"name":"320/light : détail défense 128","status":"PASS"},{"name":"320/light : scénarios libellés","status":"PASS"},{"name":"320/light : rc14 déplié","status":"PASS"},{"name":"320/light : détail rc14","status":"PASS"},{"name":"320/light : ancien inventaire","status":"PASS"},{"name":"320/light : historique 52","status":"PASS"},{"name":"320/light : 10 auto-contrôles","status":"PASS"},{"name":"320/light : aucune erreur JS","status":"PASS"},{"name":"393/dark : page initiale OK","status":"PASS"},{"name":"393/dark : Qualité ouverte","status":"PASS"},{"name":"393/dark : bandeau rc17","status":"PASS"},{"name":"393/dark : 519/519 visibles","status":"PASS"},{"name":"393/dark : 40/40 visibles","status":"PASS"},{"name":"393/dark : 9 suites rc16","status":"PASS"},{"name":"393/dark : contenus non chargés par défaut","status":"PASS"},{"name":"393/dark : détail défense 128","status":"PASS"},{"name":"393/dark : scénarios libellés","status":"PASS"},{"name":"393/dark : rc14 déplié","status":"PASS"},{"name":"393/dark : détail rc14","status":"PASS"},{"name":"393/dark : ancien inventaire","status":"PASS"},{"name":"393/dark : historique 52","status":"PASS"},{"name":"393/dark : 10 auto-contrôles","status":"PASS"},{"name":"393/dark : aucune erreur JS","status":"PASS"},{"name":"393/light : page initiale OK","status":"PASS"},{"name":"393/light : Qualité ouverte","status":"PASS"},{"name":"393/light : bandeau rc17","status":"PASS"},{"name":"393/light : 519/519 visibles","status":"PASS"},{"name":"393/light : 40/40 visibles","status":"PASS"},{"name":"393/light : 9 suites rc16","status":"PASS"},{"name":"393/light : contenus non chargés par défaut","status":"PASS"},{"name":"393/light : détail défense 128","status":"PASS"},{"name":"393/light : scénarios libellés","status":"PASS"},{"name":"393/light : rc14 déplié","status":"PASS"},{"name":"393/light : détail rc14","status":"PASS"},{"name":"393/light : ancien inventaire","status":"PASS"},{"name":"393/light : historique 52","status":"PASS"},{"name":"393/light : 10 auto-contrôles","status":"PASS"},{"name":"393/light : aucune erreur JS","status":"PASS"},{"name":"768/dark : page initiale OK","status":"PASS"},{"name":"768/dark : Qualité ouverte","status":"PASS"},{"name":"768/dark : bandeau rc17","status":"PASS"},{"name":"768/dark : 519/519 visibles","status":"PASS"},{"name":"768/dark : 40/40 visibles","status":"PASS"},{"name":"768/dark : 9 suites rc16","status":"PASS"},{"name":"768/dark : contenus non chargés par défaut","status":"PASS"},{"name":"768/dark : détail défense 128","status":"PASS"},{"name":"768/dark : scénarios libellés","status":"PASS"},{"name":"768/dark : rc14 déplié","status":"PASS"},{"name":"768/dark : détail rc14","status":"PASS"},{"name":"768/dark : ancien inventaire","status":"PASS"},{"name":"768/dark : historique 52","status":"PASS"},{"name":"768/dark : 10 auto-contrôles","status":"PASS"},{"name":"768/dark : aucune erreur JS","status":"PASS"},{"name":"768/light : page initiale OK","status":"PASS"},{"name":"768/light : Qualité ouverte","status":"PASS"},{"name":"768/light : bandeau rc17","status":"PASS"},{"name":"768/light : 519/519 visibles","status":"PASS"},{"name":"768/light : 40/40 visibles","status":"PASS"},{"name":"768/light : 9 suites rc16","status":"PASS"},{"name":"768/light : contenus non chargés par défaut","status":"PASS"},{"name":"768/light : détail défense 128","status":"PASS"},{"name":"768/light : scénarios libellés","status":"PASS"},{"name":"768/light : rc14 déplié","status":"PASS"},{"name":"768/light : détail rc14","status":"PASS"},{"name":"768/light : ancien inventaire","status":"PASS"},{"name":"768/light : historique 52","status":"PASS"},{"name":"768/light : 10 auto-contrôles","status":"PASS"},{"name":"768/light : aucune erreur JS","status":"PASS"},{"name":"1280/dark : page initiale OK","status":"PASS"},{"name":"1280/dark : Qualité ouverte","status":"PASS"},{"name":"1280/dark : bandeau rc17","status":"PASS"},{"name":"1280/dark : 519/519 visibles","status":"PASS"},{"name":"1280/dark : 40/40 visibles","status":"PASS"},{"name":"1280/dark : 9 suites rc16","status":"PASS"},{"name":"1280/dark : contenus non chargés par défaut","status":"PASS"},{"name":"1280/dark : détail défense 128","status":"PASS"},{"name":"1280/dark : scénarios libellés","status":"PASS"},{"name":"1280/dark : rc14 déplié","status":"PASS"},{"name":"1280/dark : détail rc14","status":"PASS"},{"name":"1280/dark : ancien inventaire","status":"PASS"},{"name":"1280/dark : historique 52","status":"PASS"},{"name":"1280/dark : 10 auto-contrôles","status":"PASS"},{"name":"1280/dark : aucune erreur JS","status":"PASS"},{"name":"1280/light : page initiale OK","status":"PASS"},{"name":"1280/light : Qualité ouverte","status":"PASS"},{"name":"1280/light : bandeau rc17","status":"PASS"},{"name":"1280/light : 519/519 visibles","status":"PASS"},{"name":"1280/light : 40/40 visibles","status":"PASS"},{"name":"1280/light : 9 suites rc16","status":"PASS"},{"name":"1280/light : contenus non chargés par défaut","status":"PASS"},{"name":"1280/light : détail défense 128","status":"PASS"},{"name":"1280/light : scénarios libellés","status":"PASS"},{"name":"1280/light : rc14 déplié","status":"PASS"},{"name":"1280/light : détail rc14","status":"PASS"},{"name":"1280/light : ancien inventaire","status":"PASS"},{"name":"1280/light : historique 52","status":"PASS"},{"name":"1280/light : 10 auto-contrôles","status":"PASS"},{"name":"1280/light : aucune erreur JS","status":"PASS"}]},{"id":"rc17-visual120","label":"Capacités et bouton i (120)","total":120,"passed":120,"failed":0,"notRun":0,"source":"","script":"scripts/test_visual_rc17.py","origin":"nouvelles vérifications","cases":[{"name":"320/light : phase défensive sans erreur","status":"PASS"},{"name":"320/light : 9 cartes terrain présentes","status":"PASS"},{"name":"320/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"320/light : badges visibles avec libellés","status":"PASS"},{"name":"320/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"320/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"320/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"320/light : boutons i visuellement compacts","status":"PASS"},{"name":"320/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"320/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"320/light : bouton i indépendant et nommé","status":"PASS"},{"name":"320/light : capacités ont aria-label","status":"PASS"},{"name":"320/light : aucune erreur JS","status":"PASS"},{"name":"320/dark : phase défensive sans erreur","status":"PASS"},{"name":"320/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"320/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"320/dark : badges visibles avec libellés","status":"PASS"},{"name":"320/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"320/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"320/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"320/dark : boutons i visuellement compacts","status":"PASS"},{"name":"320/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"320/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"320/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"320/dark : capacités ont aria-label","status":"PASS"},{"name":"320/dark : aucune erreur JS","status":"PASS"},{"name":"393/light : phase défensive sans erreur","status":"PASS"},{"name":"393/light : 9 cartes terrain présentes","status":"PASS"},{"name":"393/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"393/light : badges visibles avec libellés","status":"PASS"},{"name":"393/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"393/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"393/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"393/light : boutons i visuellement compacts","status":"PASS"},{"name":"393/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"393/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"393/light : bouton i indépendant et nommé","status":"PASS"},{"name":"393/light : capacités ont aria-label","status":"PASS"},{"name":"393/light : i ouvre fiche et non sélection de carte","status":"PASS"},{"name":"393/light : i ne change pas la défense","status":"PASS"},{"name":"393/light : capacité ouvre la bonne aide","status":"PASS"},{"name":"393/light : clic capacité ne change pas la défense","status":"PASS"},{"name":"393/light : i activable par Enter","status":"PASS"},{"name":"393/light : i activable par Space","status":"PASS"},{"name":"393/light : capacité activable par Enter","status":"PASS"},{"name":"393/light : capacité activable par Space","status":"PASS"},{"name":"393/light : aucune erreur JS","status":"PASS"},{"name":"393/dark : phase défensive sans erreur","status":"PASS"},{"name":"393/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"393/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"393/dark : badges visibles avec libellés","status":"PASS"},{"name":"393/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"393/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"393/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"393/dark : boutons i visuellement compacts","status":"PASS"},{"name":"393/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"393/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"393/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"393/dark : capacités ont aria-label","status":"PASS"},{"name":"393/dark : i ouvre fiche et non sélection de carte","status":"PASS"},{"name":"393/dark : i ne change pas la défense","status":"PASS"},{"name":"393/dark : capacité ouvre la bonne aide","status":"PASS"},{"name":"393/dark : clic capacité ne change pas la défense","status":"PASS"},{"name":"393/dark : i activable par Enter","status":"PASS"},{"name":"393/dark : i activable par Space","status":"PASS"},{"name":"393/dark : capacité activable par Enter","status":"PASS"},{"name":"393/dark : capacité activable par Space","status":"PASS"},{"name":"393/dark : aucune erreur JS","status":"PASS"},{"name":"768/light : phase défensive sans erreur","status":"PASS"},{"name":"768/light : 9 cartes terrain présentes","status":"PASS"},{"name":"768/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"768/light : badges visibles avec libellés","status":"PASS"},{"name":"768/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"768/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"768/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"768/light : boutons i visuellement compacts","status":"PASS"},{"name":"768/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"768/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"768/light : bouton i indépendant et nommé","status":"PASS"},{"name":"768/light : capacités ont aria-label","status":"PASS"},{"name":"768/light : aucune erreur JS","status":"PASS"},{"name":"768/dark : phase défensive sans erreur","status":"PASS"},{"name":"768/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"768/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"768/dark : badges visibles avec libellés","status":"PASS"},{"name":"768/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"768/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"768/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"768/dark : boutons i visuellement compacts","status":"PASS"},{"name":"768/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"768/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"768/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"768/dark : capacités ont aria-label","status":"PASS"},{"name":"768/dark : aucune erreur JS","status":"PASS"},{"name":"1280/light : phase défensive sans erreur","status":"PASS"},{"name":"1280/light : 9 cartes terrain présentes","status":"PASS"},{"name":"1280/light : capacités affichées sur les 2 camps","status":"PASS"},{"name":"1280/light : badges visibles avec libellés","status":"PASS"},{"name":"1280/light : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"1280/light : hitbox capacité couvre badge visible","status":"PASS"},{"name":"1280/light : aucun contrôle de capacité vide","status":"PASS"},{"name":"1280/light : boutons i visuellement compacts","status":"PASS"},{"name":"1280/light : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"1280/light : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"1280/light : bouton i indépendant et nommé","status":"PASS"},{"name":"1280/light : capacités ont aria-label","status":"PASS"},{"name":"1280/light : aucune erreur JS","status":"PASS"},{"name":"1280/dark : phase défensive sans erreur","status":"PASS"},{"name":"1280/dark : 9 cartes terrain présentes","status":"PASS"},{"name":"1280/dark : capacités affichées sur les 2 camps","status":"PASS"},{"name":"1280/dark : badges visibles avec libellés","status":"PASS"},{"name":"1280/dark : contrôles de capacité vraiment transparents","status":"PASS"},{"name":"1280/dark : hitbox capacité couvre badge visible","status":"PASS"},{"name":"1280/dark : aucun contrôle de capacité vide","status":"PASS"},{"name":"1280/dark : boutons i visuellement compacts","status":"PASS"},{"name":"1280/dark : cibles tactiles i au moins 44 px","status":"PASS"},{"name":"1280/dark : hitboxes i à intérieur des cartes","status":"PASS"},{"name":"1280/dark : bouton i indépendant et nommé","status":"PASS"},{"name":"1280/dark : capacités ont aria-label","status":"PASS"},{"name":"1280/dark : aucune erreur JS","status":"PASS"}]}]},{"id":"rc16","version":"","date":"26/11/2026","source":"TECHNOLOGIE_V2.10.0-rc.16_REFERENTIEL_TESTS.html","archive":"TECHNOLOGIE_V2.10.0-rc.16_TESTS_ET_RAPPORT.zip","environment":"Chromium automatisé · affichages 320, 393, 768 et 1280 px · thèmes clair/sombre · stockage mémoire · images omises seulement dans les copies de test","notes":"Tests joués sur la première construction de, puis vérifiés à nouveau sur le livrable final. Suites partiellement redondantes. Les tests d’interface ajoutés totalisent 120 vérifications.","suites":[{"id":"rc16-reg52","label":"Régression fonctionnelle","total":52,"passed":52,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_regression_52.py","origin":"adaptée","cases":[{"name":"Le fichier HTML démarre dans Chromium","status":"PASS"},{"name":"La version est présente","status":"PASS"},{"name":"La page d’accueil s’ouvre au démarrage","status":"PASS"},{"name":"Le bouton principal d’accueil est présent","status":"PASS"},{"name":"Les 8 entrées principales de l’accueil sont présentes","status":"PASS"},{"name":"Aucune erreur JavaScript au démarrage","status":"PASS"},{"name":"Nouvelle partie est accessible depuis l’accueil","status":"PASS"},{"name":"Guide des factions est accessible depuis l’accueil","status":"PASS"},{"name":"Encyclopédie est accessible depuis l’accueil","status":"PASS"},{"name":"Créer mon deck est accessible depuis l’accueil","status":"PASS"},{"name":"Sauvegardes est accessible depuis l’accueil","status":"PASS"},{"name":"Tutoriel est accessible depuis l’accueil","status":"PASS"},{"name":"Règles est accessible depuis l’accueil","status":"PASS"},{"name":"Réglages est accessible depuis l’accueil","status":"PASS"},{"name":"L’écran Nouvelle partie s’ouvre","status":"PASS"},{"name":"Les 6 factions jouables sont proposées","status":"PASS"},{"name":"Une faction est sélectionnée visuellement","status":"PASS"},{"name":"Deux modes de choix adversaire sont présents","status":"PASS"},{"name":"Le mode manuel affiche Faction adverse","status":"PASS"},{"name":"Le sélecteur personnalisé affiche les 6 factions","status":"PASS"},{"name":"Le select Android natif est absent","status":"PASS"},{"name":"Commencer la partie est disponible","status":"PASS"},{"name":"Le tutoriel s’ouvre","status":"PASS"},{"name":"Le tutoriel annonce 5 étapes","status":"PASS"},{"name":"L’étape 1 explique l’énergie","status":"PASS"},{"name":"L’exercice interactif peut être validé","status":"PASS"},{"name":"Étape suivante ouvre Déployer une unité","status":"PASS"},{"name":"Quitter le tutoriel est disponible","status":"PASS"},{"name":"L’Encyclopédie s’ouvre","status":"PASS"},{"name":"Les 6 filtres de faction sont présents","status":"PASS"},{"name":"La recherche de cartes est présente","status":"PASS"},{"name":"Les 4 filtres de type sont présents","status":"PASS"},{"name":"Les cartes proposent Voir la fiche","status":"PASS"},{"name":"Le Guide des 6 factions s’ouvre","status":"PASS"},{"name":"L’atelier des decks s’ouvre","status":"PASS"},{"name":"Le compteur sur 60 cartes est présent","status":"PASS"},{"name":"Recherche et filtres du deck sont présents","status":"PASS"},{"name":"Les commandes + et − sont présentes","status":"PASS"},{"name":"L’écran Sauvegardes s’ouvre","status":"PASS"},{"name":"Export et import sont proposés","status":"PASS"},{"name":"Une partie crée deux bases","status":"PASS"},{"name":"La phase principale I est affichée au départ","status":"PASS"},{"name":"Les deux réserves d’énergie sont affichées","status":"PASS"},{"name":"La main du joueur contient des cartes","status":"PASS"},{"name":"Passer au combat est disponible","status":"PASS"},{"name":"La navigation basse contient 5 boutons","status":"PASS"},{"name":"Tour, Terrain, Main, Journal, Cartes sont présents","status":"PASS"},{"name":"Cliquer une carte de main ouvre la barre d’action sans fiche automatique","status":"PASS"},{"name":"L’IA saute la défense avec 0 attaquant","status":"PASS"},{"name":"Les capacités possèdent une fiche d’information","status":"PASS"},{"name":"La liaison de blocage est recalculée pendant le scroll","status":"PASS"},{"name":"L’ouverture d’une fiche terrain reste une action dédiée","status":"PASS"}]},{"id":"rc16-nav82","label":"Navigation générale","total":82,"passed":82,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_navigation_82_53.py","origin":"adaptée","cases":[{"name":"Accueil initial présent","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en haut","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en bas","status":"PASS"},{"name":"Nouvelle partie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Guide des factions s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en haut","status":"PASS"},{"name":"Guide des factions Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en bas","status":"PASS"},{"name":"Guide des factions Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en haut","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en bas","status":"PASS"},{"name":"Encyclopédie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en haut","status":"PASS"},{"name":"Créer mon deck Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en bas","status":"PASS"},{"name":"Créer mon deck Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en haut","status":"PASS"},{"name":"Sauvegardes Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en bas","status":"PASS"},{"name":"Sauvegardes Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Tutoriel s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en haut","status":"PASS"},{"name":"Tutoriel Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en bas","status":"PASS"},{"name":"Tutoriel Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Règles s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en haut","status":"PASS"},{"name":"Règles Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en bas","status":"PASS"},{"name":"Règles Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en haut","status":"PASS"},{"name":"Réglages Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en bas","status":"PASS"},{"name":"Réglages Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie → fiche ouvre une fiche complète","status":"PASS"},{"name":"Retour aux cartes revient à l’Encyclopédie","status":"PASS"},{"name":"Fermer après retour aux cartes revient à l’Accueil","status":"PASS"},{"name":"Tutoriel étape 1 peut être validée","status":"PASS"},{"name":"Tutoriel passe à l’étape 2","status":"PASS"},{"name":"Tutoriel étape 2 propose Précédent","status":"PASS"},{"name":"Précédent revient à l’étape 1","status":"PASS"},{"name":"Fermer le Tutoriel revient à l’Accueil","status":"PASS"},{"name":"Guide propose de choisir une faction","status":"PASS"},{"name":"Choisir une faction ouvre Nouvelle partie sans perdre l’Accueil","status":"PASS"},{"name":"Fermer Nouvelle partie après le Guide revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie propose Guide & choix de faction","status":"PASS"},{"name":"Guide ouvert depuis Nouvelle partie reste au-dessus de l’Accueil","status":"PASS"},{"name":"Guide → choisir faction revient à Nouvelle partie","status":"PASS"},{"name":"Fermer revient ensuite à l’Accueil","status":"PASS"},{"name":"Une Partie active devient le contexte courant","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à la Partie","status":"PASS"},{"name":"Règles s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Règles Fermer haut revient à la Partie","status":"PASS"},{"name":"Deck builder s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Deck builder Fermer haut revient à la Partie","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à la Partie","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Réglages Fermer haut revient à la Partie","status":"PASS"},{"name":"Guide est accessible depuis la Partie","status":"PASS"},{"name":"Guide s’ouvre sans créer d’Accueil derrière","status":"PASS"},{"name":"Guide Fermer bas revient à la Partie","status":"PASS"},{"name":"Centre juridique accessible depuis la Partie","status":"PASS"},{"name":"Centre juridique s’ouvre au-dessus de la Partie","status":"PASS"},{"name":"Confidentialité accessible depuis Centre juridique","status":"PASS"},{"name":"La page Confidentialité s’ouvre","status":"PASS"},{"name":"Sous-page juridique propose Centre juridique","status":"PASS"},{"name":"Retour Centre juridique fonctionne","status":"PASS"},{"name":"Fermer Centre juridique revient à la Partie","status":"PASS"},{"name":"Bouton Accueil de la Partie ouvre explicitement l’Accueil","status":"PASS"},{"name":"Accueil propose Continuer ma partie","status":"PASS"},{"name":"Continuer ma partie revient à la Partie","status":"PASS"},{"name":"Aucune erreur JavaScript pendant l’audit","status":"PASS"},{"name":"Aucune erreur console pendant l’audit","status":"PASS"}]},{"id":"rc16-nav53","label":"Navigation Android simulée","total":53,"passed":53,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_navigation_82_53.py","origin":"adaptée","cases":[{"name":"Android étroit Accueil chargé","status":"PASS"},{"name":"Nouvelle partie ouverture mobile","status":"PASS"},{"name":"Nouvelle partie Fermer haut visible","status":"PASS"},{"name":"Nouvelle partie Fermer bas présent","status":"PASS"},{"name":"Nouvelle partie Fermer bas reste compact à droite","status":"PASS"},{"name":"Nouvelle partie retour Accueil mobile","status":"PASS"},{"name":"Guide des 6 factions ouverture mobile","status":"PASS"},{"name":"Guide des 6 factions Fermer haut visible","status":"PASS"},{"name":"Guide des 6 factions Fermer bas présent","status":"PASS"},{"name":"Guide des 6 factions Fermer bas reste compact à droite","status":"PASS"},{"name":"Guide des 6 factions retour Accueil mobile","status":"PASS"},{"name":"Collection des cartes ouverture mobile","status":"PASS"},{"name":"Collection des cartes Fermer haut visible","status":"PASS"},{"name":"Collection des cartes Fermer bas présent","status":"PASS"},{"name":"Collection des cartes Fermer bas reste compact à droite","status":"PASS"},{"name":"Collection des cartes retour Accueil mobile","status":"PASS"},{"name":"Construction de deck ouverture mobile","status":"PASS"},{"name":"Construction de deck Fermer haut visible","status":"PASS"},{"name":"Construction de deck Fermer bas présent","status":"PASS"},{"name":"Construction de deck Fermer bas reste compact à droite","status":"PASS"},{"name":"Construction de deck retour Accueil mobile","status":"PASS"},{"name":"Sauvegardes ouverture mobile","status":"PASS"},{"name":"Sauvegardes Fermer haut visible","status":"PASS"},{"name":"Sauvegardes Fermer bas présent","status":"PASS"},{"name":"Sauvegardes Fermer bas reste compact à droite","status":"PASS"},{"name":"Sauvegardes retour Accueil mobile","status":"PASS"},{"name":"Lire son énergie ouverture mobile","status":"PASS"},{"name":"Lire son énergie Fermer haut visible","status":"PASS"},{"name":"Lire son énergie Fermer bas présent","status":"PASS"},{"name":"Lire son énergie Fermer bas reste compact à droite","status":"PASS"},{"name":"Lire son énergie retour Accueil mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE ouverture mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer haut visible","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas présent","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas reste compact à droite","status":"PASS"},{"name":"Règles de TECHNOLOGIE retour Accueil mobile","status":"PASS"},{"name":"Réglages ouverture mobile","status":"PASS"},{"name":"Réglages Fermer haut visible","status":"PASS"},{"name":"Réglages Fermer bas présent","status":"PASS"},{"name":"Réglages Fermer bas reste compact à droite","status":"PASS"},{"name":"Réglages retour Accueil mobile","status":"PASS"},{"name":"Android étroit Partie active","status":"PASS"},{"name":"Partie → Collection des cartes mobile","status":"PASS"},{"name":"Collection des cartes → Partie mobile","status":"PASS"},{"name":"Partie → Règles de TECHNOLOGIE mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE → Partie mobile","status":"PASS"},{"name":"Partie → Construction de deck mobile","status":"PASS"},{"name":"Construction de deck → Partie mobile","status":"PASS"},{"name":"Partie → Nouvelle partie mobile","status":"PASS"},{"name":"Nouvelle partie → Partie mobile","status":"PASS"},{"name":"Partie → Réglages mobile","status":"PASS"},{"name":"Réglages → Partie mobile","status":"PASS"},{"name":"Aucune erreur JavaScript mobile","status":"PASS"}]},{"id":"rc16-play41","label":"Gameplay et IA","total":41,"passed":41,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_gameplay_41.py","origin":"adaptée","cases":[{"name":"01. Le moteur réel est exposé au banc de test","status":"PASS"},{"name":"02. Bases à 20 PV","status":"PASS"},{"name":"03. Main initiale 7 / 8 cartes","status":"PASS"},{"name":"04. Énergie joueur 1/1","status":"PASS"},{"name":"05. Phase initiale principale I","status":"PASS"},{"name":"06. Une dépense réduit la réserve sans toucher à la capacité","status":"PASS"},{"name":"07. Début tour suivant: capacité +1 et recharge complète","status":"PASS"},{"name":"08. Le nouveau tour pioche une carte","status":"PASS"},{"name":"09. Déployer une unité paie son coût et retire la carte","status":"PASS"},{"name":"10. Une unité normale ne peut pas attaquer le tour de son arrivée","status":"PASS"},{"name":"11. Une unité Rapidité peut attaquer immédiatement","status":"PASS"},{"name":"12. Confirmer l’attaque ouvre une fenêtre de réaction","status":"PASS"},{"name":"13. Attaque non bloquée inflige des dégâts à la base","status":"PASS"},{"name":"14. Après combat, passage en principale II","status":"PASS"},{"name":"15. L’attaquant est engagé après l’assaut","status":"PASS"},{"name":"16. Une attaque bloquée ne touche pas la base sans Percée","status":"PASS"},{"name":"17. Les dégâts simultanés peuvent détruire le bloqueur","status":"PASS"},{"name":"18. L’attaquant reçoit aussi les dégâts du bloqueur","status":"PASS"},{"name":"19. Percée transmet le surplus après le bloqueur","status":"PASS"},{"name":"20. Bunker orbital réduit les dégâts directs de 1","status":"PASS"},{"name":"21. Blindage réduit les dégâts reçus par l’unité","status":"PASS"},{"name":"22. Deux technologies sont jouables dans la pile","status":"PASS"},{"name":"23. LIFO: le Contre neutralise l’effet joué avant lui","status":"PASS"},{"name":"24. La pile est vide après résolution","status":"PASS"},{"name":"25. L’IA peut préparer Bouclier de phase face à des dégâts directs","status":"PASS"},{"name":"26. Bouclier de phase absorbe un assaut de 2 dégâts","status":"PASS"},{"name":"27. Le bouclier temporaire est remis à zéro après le combat","status":"PASS"},{"name":"28. Fin du tour joueur lance le tour IA","status":"PASS"},{"name":"29. Valider la défense ouvre la réaction de combat IA","status":"PASS"},{"name":"30. L’assaut IA inflige des dégâts si non bloqué","status":"PASS"},{"name":"31. Après le tour IA, retour automatique à principale I joueur","status":"PASS"},{"name":"32. Le joueur reçoit sa recharge de tour après le tour IA","status":"PASS"},{"name":"33. Une attaque létale met la base adverse à 0","status":"PASS"},{"name":"34. La partie passe en état finished","status":"PASS"},{"name":"35. Le gagnant est le joueur","status":"PASS"},{"name":"36. La partie n’est comptée qu’une fois","status":"PASS"},{"name":"37. Une attaque létale IA met la base joueur à 0","status":"PASS"},{"name":"38. La partie passe en état finished avec gagnant IA","status":"PASS"},{"name":"39. Piocher avec un paquet vide met la base à 0","status":"PASS"},{"name":"40. Épuisement du paquet entraîne la défaite","status":"PASS"},{"name":"41. Aucune erreur JavaScript pendant l’audit","status":"PASS"}]},{"id":"rc16-comp123","label":"Contrôles complémentaires","total":123,"passed":123,"failed":0,"notRun":0,"source":"","script":"scripts/run_tests.py","origin":"adaptée","cases":[{"name":"Images intégrées présentes dans le jeu original","status":"PASS"},{"name":"Script JavaScript exécutable détecté","status":"PASS"},{"name":"Script JavaScript 1 syntaxiquement valide","status":"PASS"},{"name":"mobile-clair: démarrage moteur","status":"PASS"},{"name":"mobile-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-clair: accueil accessible","status":"PASS"},{"name":"mobile-clair: nouvelle partie jouable","status":"PASS"},{"name":"mobile-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-clair: identité top","status":"PASS"},{"name":"mobile-clair: identité left","status":"PASS"},{"name":"mobile-clair: identité borderRadius","status":"PASS"},{"name":"mobile-clair: identité padding","status":"PASS"},{"name":"mobile-clair: identité fontSize","status":"PASS"},{"name":"mobile-clair: identité fontWeight","status":"PASS"},{"name":"mobile-clair: identité backgroundColor","status":"PASS"},{"name":"mobile-clair: identité color","status":"PASS"},{"name":"mobile-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"mobile-sombre: démarrage moteur","status":"PASS"},{"name":"mobile-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-sombre: accueil accessible","status":"PASS"},{"name":"mobile-sombre: nouvelle partie jouable","status":"PASS"},{"name":"mobile-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-sombre: identité top","status":"PASS"},{"name":"mobile-sombre: identité left","status":"PASS"},{"name":"mobile-sombre: identité borderRadius","status":"PASS"},{"name":"mobile-sombre: identité padding","status":"PASS"},{"name":"mobile-sombre: identité fontSize","status":"PASS"},{"name":"mobile-sombre: identité fontWeight","status":"PASS"},{"name":"mobile-sombre: identité backgroundColor","status":"PASS"},{"name":"mobile-sombre: identité color","status":"PASS"},{"name":"mobile-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-clair: démarrage moteur","status":"PASS"},{"name":"desktop-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-clair: accueil accessible","status":"PASS"},{"name":"desktop-clair: nouvelle partie jouable","status":"PASS"},{"name":"desktop-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-clair: identité top","status":"PASS"},{"name":"desktop-clair: identité left","status":"PASS"},{"name":"desktop-clair: identité borderRadius","status":"PASS"},{"name":"desktop-clair: identité padding","status":"PASS"},{"name":"desktop-clair: identité fontSize","status":"PASS"},{"name":"desktop-clair: identité fontWeight","status":"PASS"},{"name":"desktop-clair: identité backgroundColor","status":"PASS"},{"name":"desktop-clair: identité color","status":"PASS"},{"name":"desktop-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-sombre: démarrage moteur","status":"PASS"},{"name":"desktop-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-sombre: accueil accessible","status":"PASS"},{"name":"desktop-sombre: nouvelle partie jouable","status":"PASS"},{"name":"desktop-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-sombre: identité top","status":"PASS"},{"name":"desktop-sombre: identité left","status":"PASS"},{"name":"desktop-sombre: identité borderRadius","status":"PASS"},{"name":"desktop-sombre: identité padding","status":"PASS"},{"name":"desktop-sombre: identité fontSize","status":"PASS"},{"name":"desktop-sombre: identité fontWeight","status":"PASS"},{"name":"desktop-sombre: identité backgroundColor","status":"PASS"},{"name":"desktop-sombre: identité color","status":"PASS"},{"name":"desktop-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"Six factions jouables","status":"PASS"},{"name":"Catalogue de cartes non vide","status":"PASS"},{"name":"helios: paquet de 60 cartes","status":"PASS"},{"name":"helios: maximum quatre exemplaires","status":"PASS"},{"name":"helios: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"helios: bases à 20 PV","status":"PASS"},{"name":"helios: mains 7/8","status":"PASS"},{"name":"helios: réserve 1/1","status":"PASS"},{"name":"nyx: paquet de 60 cartes","status":"PASS"},{"name":"nyx: maximum quatre exemplaires","status":"PASS"},{"name":"nyx: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nyx: bases à 20 PV","status":"PASS"},{"name":"nyx: mains 7/8","status":"PASS"},{"name":"nyx: réserve 1/1","status":"PASS"},{"name":"synode: paquet de 60 cartes","status":"PASS"},{"name":"synode: maximum quatre exemplaires","status":"PASS"},{"name":"synode: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"synode: bases à 20 PV","status":"PASS"},{"name":"synode: mains 7/8","status":"PASS"},{"name":"synode: réserve 1/1","status":"PASS"},{"name":"spectre: paquet de 60 cartes","status":"PASS"},{"name":"spectre: maximum quatre exemplaires","status":"PASS"},{"name":"spectre: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"spectre: bases à 20 PV","status":"PASS"},{"name":"spectre: mains 7/8","status":"PASS"},{"name":"spectre: réserve 1/1","status":"PASS"},{"name":"biosyn: paquet de 60 cartes","status":"PASS"},{"name":"biosyn: maximum quatre exemplaires","status":"PASS"},{"name":"biosyn: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"biosyn: bases à 20 PV","status":"PASS"},{"name":"biosyn: mains 7/8","status":"PASS"},{"name":"biosyn: réserve 1/1","status":"PASS"},{"name":"nexus: paquet de 60 cartes","status":"PASS"},{"name":"nexus: maximum quatre exemplaires","status":"PASS"},{"name":"nexus: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nexus: bases à 20 PV","status":"PASS"},{"name":"nexus: mains 7/8","status":"PASS"},{"name":"nexus: réserve 1/1","status":"PASS"},{"name":"Tour suivant: capacité 2 et recharge","status":"PASS"},{"name":"Troisième tour: capacité 3 et recharge","status":"PASS"},{"name":"Rapidité: attaque au tour d’arrivée","status":"PASS"},{"name":"Sans Rapidité: ne peut attaquer au tour d’arrivée","status":"PASS"},{"name":"Une unité engagée ne peut pas attaquer","status":"PASS"},{"name":"Une unité terrestre ordinaire ne bloque pas le Vol","status":"PASS"},{"name":"Une unité Anti-aérien bloque le Vol","status":"PASS"},{"name":"Une unité avec Vol bloque le Vol","status":"PASS"},{"name":"Une unité à faible attaque sans Détection ne bloque pas Furtivité","status":"PASS"},{"name":"Une unité avec Détection bloque Furtivité","status":"PASS"},{"name":"Une unité ATQ 3+ bloque Furtivité","status":"PASS"},{"name":"Synchronisation inactive avec 0 ou 1 allié","status":"PASS"},{"name":"Synchronisation active avec 2 alliés","status":"PASS"},{"name":"Centre de commandement: +1 attaque","status":"PASS"},{"name":"Sonde d’Observation 2/2","status":"PASS"},{"name":"Agent Fantôme 2/3","status":"PASS"},{"name":"Opérateur brouilleur 2/2","status":"PASS"},{"name":"Spectre: 2 Opérateurs brouilleurs dans deck initial","status":"PASS"},{"name":"Sérialisation de partie dans stockage simulé","status":"PASS"},{"name":"Sauvegarde simulée comporte profil des deux camps et phase","status":"PASS"},{"name":"Une importation au format invalide est rejetée","status":"PASS"},{"name":"Pioche avec deck vide: PV = 0","status":"PASS"},{"name":"Épuisement du deck: partie terminée","status":"PASS"},{"name":"Épuisement du deck: victoire adverse","status":"PASS"},{"name":"Aucune erreur JavaScript pendant tests moteur","status":"PASS"},{"name":"Fichier original jamais modifié","status":"PASS"}]},{"id":"rc16-26","label":"Robustesse rejouée sur","total":26,"passed":26,"failed":0,"notRun":0,"source":"","script":"scripts/rejeu_test_rc14_targeted.py","origin":"","cases":[{"name":"Accueil initial","status":"PASS"},{"name":"Démarrage d’une partie","status":"PASS"},{"name":"Sauvegarde valide compatible ancienne version","status":"PASS"},{"name":"Import rejeté: pile null","status":"PASS"},{"name":"Import rejeté: pile id faux","status":"PASS"},{"name":"Import rejeté: pile owner faux","status":"PASS"},{"name":"Import rejeté: attaquants sans unité","status":"PASS"},{"name":"Import rejeté: bloqueur invalide","status":"PASS"},{"name":"Import rejeté: réaction après inconnu","status":"PASS"},{"name":"Import rejeté: unités UID dupliqués","status":"PASS"},{"name":"Import rejeté: bonus de carte malformé","status":"PASS"},{"name":"Import rejeté: log null","status":"PASS"},{"name":"Import rejeté: faction inconnue","status":"PASS"},{"name":"Import rejeté: phase sans pile","status":"PASS"},{"name":"Import rejeté: decks modifiés","status":"PASS"},{"name":"Sauvegarde avec vraie réaction valide","status":"PASS"},{"name":"Commandes infos hors bouton principal","status":"PASS"},{"name":"Boutons info alignés et visibles","status":"PASS"},{"name":"Entrée ouvre la fiche de la carte","status":"PASS"},{"name":"Entrée sans sélection involontaire","status":"PASS"},{"name":"Espace ouvre la fiche de la carte","status":"PASS"},{"name":"Clavier ouvre une capacité","status":"PASS"},{"name":"Fiche unité terrain séparée","status":"PASS"},{"name":"Entrée ouvre la fiche de l’unité terrain","status":"PASS"},{"name":"Échec transaction préserve partie et stockage","status":"PASS"},{"name":"Aucune exception JS dans la page","status":"PASS"}]},{"id":"rc16-14","label":"Robustesse avancée rejouée sur","total":14,"passed":14,"failed":0,"notRun":0,"source":"","script":"scripts/rejeu_test_rc14_advanced.py","origin":"","cases":[{"name":"Blocage légal accepté à l’import","status":"PASS"},{"name":"Bloqueur engagé rejeté à l’import","status":"PASS"},{"name":"Import JSON tronqué refusé sans mutation","status":"PASS"},{"name":"Import valide ouvre confirmation avant commit","status":"PASS"},{"name":"Confirmation remplace la partie et les stats dans le stockage","status":"PASS"},{"name":"Rollback après erreur de rendu: mémoire+stockage+interface","status":"PASS"},{"name":"Stockage refusé: progression inchangée","status":"PASS"},{"name":"Info accessible à 320px","status":"PASS"},{"name":"Info accessible à 393px","status":"PASS"},{"name":"Info accessible à 768px","status":"PASS"},{"name":"Info accessible à 1280px","status":"PASS"},{"name":"Clic fiche n’active ni la carte ni sa consommation","status":"PASS"},{"name":"Capture du rendu de la main générée","status":"PASS"},{"name":"Aucune exception JavaScript non provoquée","status":"PASS"}]},{"id":"rc16-def128","label":"Défense, scroll et annulation","total":128,"passed":128,"failed":0,"notRun":0,"source":"","script":"scripts/test_rc15_defense.py","origin":"","cases":[{"name":"393px: conditions fixture","status":"PASS"},{"name":"393px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"393px: bandes défilables","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"393px: première attribution enregistrée","status":"PASS"},{"name":"393px: annulation désormais activée","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: réaffectation sans doublon","status":"PASS"},{"name":"393px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"393px: scroll après annulation","status":"PASS"},{"name":"393px: annulation simple laisse la première","status":"PASS"},{"name":"393px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"393px: annulation impossible à vide","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"393px: scroll après Tout effacer","status":"PASS"},{"name":"393px: défense automatique cohérente","status":"PASS"},{"name":"393px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"393px: scroll après défense auto + annulation","status":"PASS"},{"name":"393px: désélection sans suppression des blocages","status":"PASS"},{"name":"393px: scroll après désélection","status":"PASS"},{"name":"393px: confirmation affichée","status":"PASS"},{"name":"393px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"393px: scroll après annulation confirmation","status":"PASS"},{"name":"393px: résolution ferme la phase de défense","status":"PASS"},{"name":"393px: pas de bouton retour après résolution","status":"PASS"},{"name":"393px: aucune erreur JS","status":"PASS"},{"name":"320px: conditions fixture","status":"PASS"},{"name":"320px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"320px: bandes défilables","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"320px: première attribution enregistrée","status":"PASS"},{"name":"320px: annulation désormais activée","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: réaffectation sans doublon","status":"PASS"},{"name":"320px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"320px: scroll après annulation","status":"PASS"},{"name":"320px: annulation simple laisse la première","status":"PASS"},{"name":"320px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"320px: annulation impossible à vide","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"320px: scroll après Tout effacer","status":"PASS"},{"name":"320px: défense automatique cohérente","status":"PASS"},{"name":"320px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"320px: scroll après défense auto + annulation","status":"PASS"},{"name":"320px: désélection sans suppression des blocages","status":"PASS"},{"name":"320px: scroll après désélection","status":"PASS"},{"name":"320px: confirmation affichée","status":"PASS"},{"name":"320px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"320px: scroll après annulation confirmation","status":"PASS"},{"name":"320px: résolution ferme la phase de défense","status":"PASS"},{"name":"320px: pas de bouton retour après résolution","status":"PASS"},{"name":"320px: aucune erreur JS","status":"PASS"},{"name":"768px: conditions fixture","status":"PASS"},{"name":"768px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"768px: bandes défilables","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"768px: première attribution enregistrée","status":"PASS"},{"name":"768px: annulation désormais activée","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: réaffectation sans doublon","status":"PASS"},{"name":"768px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"768px: scroll après annulation","status":"PASS"},{"name":"768px: annulation simple laisse la première","status":"PASS"},{"name":"768px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"768px: annulation impossible à vide","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"768px: scroll après Tout effacer","status":"PASS"},{"name":"768px: défense automatique cohérente","status":"PASS"},{"name":"768px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"768px: scroll après défense auto + annulation","status":"PASS"},{"name":"768px: désélection sans suppression des blocages","status":"PASS"},{"name":"768px: scroll après désélection","status":"PASS"},{"name":"768px: confirmation affichée","status":"PASS"},{"name":"768px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"768px: scroll après annulation confirmation","status":"PASS"},{"name":"768px: résolution ferme la phase de défense","status":"PASS"},{"name":"768px: pas de bouton retour après résolution","status":"PASS"},{"name":"768px: aucune erreur JS","status":"PASS"},{"name":"1280px: conditions fixture","status":"PASS"},{"name":"1280px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"1280px: bandes défilables","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"1280px: première attribution enregistrée","status":"PASS"},{"name":"1280px: annulation désormais activée","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: réaffectation sans doublon","status":"PASS"},{"name":"1280px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"1280px: scroll après annulation","status":"PASS"},{"name":"1280px: annulation simple laisse la première","status":"PASS"},{"name":"1280px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"1280px: annulation impossible à vide","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"1280px: scroll après Tout effacer","status":"PASS"},{"name":"1280px: défense automatique cohérente","status":"PASS"},{"name":"1280px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"1280px: scroll après défense auto + annulation","status":"PASS"},{"name":"1280px: désélection sans suppression des blocages","status":"PASS"},{"name":"1280px: scroll après désélection","status":"PASS"},{"name":"1280px: confirmation affichée","status":"PASS"},{"name":"1280px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"1280px: scroll après annulation confirmation","status":"PASS"},{"name":"1280px: résolution ferme la phase de défense","status":"PASS"},{"name":"1280px: pas de bouton retour après résolution","status":"PASS"},{"name":"1280px: aucune erreur JS","status":"PASS"}]},{"id":"rc16-ui120","label":"Référentiel Qualité interface","total":120,"passed":120,"failed":0,"notRun":0,"source":"","script":"scripts/test_quality_rc16.py","origin":"","cases":[{"name":"320/dark : page initiale OK","status":"PASS"},{"name":"320/dark : Qualité ouverte","status":"PASS"},{"name":"320/dark : bandeau rc16","status":"PASS"},{"name":"320/dark : 519/519 visibles","status":"PASS"},{"name":"320/dark : 40/40 visibles","status":"PASS"},{"name":"320/dark : 9 suites rc16","status":"PASS"},{"name":"320/dark : contenus non chargés par défaut","status":"PASS"},{"name":"320/dark : détail défense 128","status":"PASS"},{"name":"320/dark : scénarios libellés","status":"PASS"},{"name":"320/dark : rc14 déplié","status":"PASS"},{"name":"320/dark : détail rc14","status":"PASS"},{"name":"320/dark : ancien inventaire","status":"PASS"},{"name":"320/dark : historique 52","status":"PASS"},{"name":"320/dark : 10 auto-contrôles","status":"PASS"},{"name":"320/dark : aucune erreur JS","status":"PASS"},{"name":"320/light : page initiale OK","status":"PASS"},{"name":"320/light : Qualité ouverte","status":"PASS"},{"name":"320/light : bandeau rc16","status":"PASS"},{"name":"320/light : 519/519 visibles","status":"PASS"},{"name":"320/light : 40/40 visibles","status":"PASS"},{"name":"320/light : 9 suites rc16","status":"PASS"},{"name":"320/light : contenus non chargés par défaut","status":"PASS"},{"name":"320/light : détail défense 128","status":"PASS"},{"name":"320/light : scénarios libellés","status":"PASS"},{"name":"320/light : rc14 déplié","status":"PASS"},{"name":"320/light : détail rc14","status":"PASS"},{"name":"320/light : ancien inventaire","status":"PASS"},{"name":"320/light : historique 52","status":"PASS"},{"name":"320/light : 10 auto-contrôles","status":"PASS"},{"name":"320/light : aucune erreur JS","status":"PASS"},{"name":"393/dark : page initiale OK","status":"PASS"},{"name":"393/dark : Qualité ouverte","status":"PASS"},{"name":"393/dark : bandeau rc16","status":"PASS"},{"name":"393/dark : 519/519 visibles","status":"PASS"},{"name":"393/dark : 40/40 visibles","status":"PASS"},{"name":"393/dark : 9 suites rc16","status":"PASS"},{"name":"393/dark : contenus non chargés par défaut","status":"PASS"},{"name":"393/dark : détail défense 128","status":"PASS"},{"name":"393/dark : scénarios libellés","status":"PASS"},{"name":"393/dark : rc14 déplié","status":"PASS"},{"name":"393/dark : détail rc14","status":"PASS"},{"name":"393/dark : ancien inventaire","status":"PASS"},{"name":"393/dark : historique 52","status":"PASS"},{"name":"393/dark : 10 auto-contrôles","status":"PASS"},{"name":"393/dark : aucune erreur JS","status":"PASS"},{"name":"393/light : page initiale OK","status":"PASS"},{"name":"393/light : Qualité ouverte","status":"PASS"},{"name":"393/light : bandeau rc16","status":"PASS"},{"name":"393/light : 519/519 visibles","status":"PASS"},{"name":"393/light : 40/40 visibles","status":"PASS"},{"name":"393/light : 9 suites rc16","status":"PASS"},{"name":"393/light : contenus non chargés par défaut","status":"PASS"},{"name":"393/light : détail défense 128","status":"PASS"},{"name":"393/light : scénarios libellés","status":"PASS"},{"name":"393/light : rc14 déplié","status":"PASS"},{"name":"393/light : détail rc14","status":"PASS"},{"name":"393/light : ancien inventaire","status":"PASS"},{"name":"393/light : historique 52","status":"PASS"},{"name":"393/light : 10 auto-contrôles","status":"PASS"},{"name":"393/light : aucune erreur JS","status":"PASS"},{"name":"768/dark : page initiale OK","status":"PASS"},{"name":"768/dark : Qualité ouverte","status":"PASS"},{"name":"768/dark : bandeau rc16","status":"PASS"},{"name":"768/dark : 519/519 visibles","status":"PASS"},{"name":"768/dark : 40/40 visibles","status":"PASS"},{"name":"768/dark : 9 suites rc16","status":"PASS"},{"name":"768/dark : contenus non chargés par défaut","status":"PASS"},{"name":"768/dark : détail défense 128","status":"PASS"},{"name":"768/dark : scénarios libellés","status":"PASS"},{"name":"768/dark : rc14 déplié","status":"PASS"},{"name":"768/dark : détail rc14","status":"PASS"},{"name":"768/dark : ancien inventaire","status":"PASS"},{"name":"768/dark : historique 52","status":"PASS"},{"name":"768/dark : 10 auto-contrôles","status":"PASS"},{"name":"768/dark : aucune erreur JS","status":"PASS"},{"name":"768/light : page initiale OK","status":"PASS"},{"name":"768/light : Qualité ouverte","status":"PASS"},{"name":"768/light : bandeau rc16","status":"PASS"},{"name":"768/light : 519/519 visibles","status":"PASS"},{"name":"768/light : 40/40 visibles","status":"PASS"},{"name":"768/light : 9 suites rc16","status":"PASS"},{"name":"768/light : contenus non chargés par défaut","status":"PASS"},{"name":"768/light : détail défense 128","status":"PASS"},{"name":"768/light : scénarios libellés","status":"PASS"},{"name":"768/light : rc14 déplié","status":"PASS"},{"name":"768/light : détail rc14","status":"PASS"},{"name":"768/light : ancien inventaire","status":"PASS"},{"name":"768/light : historique 52","status":"PASS"},{"name":"768/light : 10 auto-contrôles","status":"PASS"},{"name":"768/light : aucune erreur JS","status":"PASS"},{"name":"1280/dark : page initiale OK","status":"PASS"},{"name":"1280/dark : Qualité ouverte","status":"PASS"},{"name":"1280/dark : bandeau rc16","status":"PASS"},{"name":"1280/dark : 519/519 visibles","status":"PASS"},{"name":"1280/dark : 40/40 visibles","status":"PASS"},{"name":"1280/dark : 9 suites rc16","status":"PASS"},{"name":"1280/dark : contenus non chargés par défaut","status":"PASS"},{"name":"1280/dark : détail défense 128","status":"PASS"},{"name":"1280/dark : scénarios libellés","status":"PASS"},{"name":"1280/dark : rc14 déplié","status":"PASS"},{"name":"1280/dark : détail rc14","status":"PASS"},{"name":"1280/dark : ancien inventaire","status":"PASS"},{"name":"1280/dark : historique 52","status":"PASS"},{"name":"1280/dark : 10 auto-contrôles","status":"PASS"},{"name":"1280/dark : aucune erreur JS","status":"PASS"},{"name":"1280/light : page initiale OK","status":"PASS"},{"name":"1280/light : Qualité ouverte","status":"PASS"},{"name":"1280/light : bandeau rc16","status":"PASS"},{"name":"1280/light : 519/519 visibles","status":"PASS"},{"name":"1280/light : 40/40 visibles","status":"PASS"},{"name":"1280/light : 9 suites rc16","status":"PASS"},{"name":"1280/light : contenus non chargés par défaut","status":"PASS"},{"name":"1280/light : détail défense 128","status":"PASS"},{"name":"1280/light : scénarios libellés","status":"PASS"},{"name":"1280/light : rc14 déplié","status":"PASS"},{"name":"1280/light : détail rc14","status":"PASS"},{"name":"1280/light : ancien inventaire","status":"PASS"},{"name":"1280/light : historique 52","status":"PASS"},{"name":"1280/light : 10 auto-contrôles","status":"PASS"},{"name":"1280/light : aucune erreur JS","status":"PASS"}]}]},{"id":"rc15","version":"","date":"26/11/2026","source":"TECHNOLOGIE_V2.10.0-rc.15_DEFENSE_DEFILEMENT_ANNULATION.html","archive":"TECHNOLOGIE_V2.10.0-rc.15_TESTS_ET_RAPPORT.zip","environment":"Chromium automatisé · affichages bureau et mobile simulés · stockage mémoire · images retirées uniquement des copies temporaires de test","notes":"Résultats exécutés sur. Les familles peuvent recouvrir des comportements identiques: 519 vérifications ne signifient pas 519 scénarios indépendants.","suites":[{"id":"rc15-reg52","label":"Régression fonctionnelle (historique adapté)","total":52,"passed":52,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_regression_52.py","origin":"","cases":[{"name":"Le fichier HTML démarre dans Chromium","status":"PASS"},{"name":"La version est présente","status":"PASS"},{"name":"La page d’accueil s’ouvre au démarrage","status":"PASS"},{"name":"Le bouton principal d’accueil est présent","status":"PASS"},{"name":"Les 8 entrées principales de l’accueil sont présentes","status":"PASS"},{"name":"Aucune erreur JavaScript au démarrage","status":"PASS"},{"name":"Nouvelle partie est accessible depuis l’accueil","status":"PASS"},{"name":"Guide des factions est accessible depuis l’accueil","status":"PASS"},{"name":"Encyclopédie est accessible depuis l’accueil","status":"PASS"},{"name":"Créer mon deck est accessible depuis l’accueil","status":"PASS"},{"name":"Sauvegardes est accessible depuis l’accueil","status":"PASS"},{"name":"Tutoriel est accessible depuis l’accueil","status":"PASS"},{"name":"Règles est accessible depuis l’accueil","status":"PASS"},{"name":"Réglages est accessible depuis l’accueil","status":"PASS"},{"name":"L’écran Nouvelle partie s’ouvre","status":"PASS"},{"name":"Les 6 factions jouables sont proposées","status":"PASS"},{"name":"Une faction est sélectionnée visuellement","status":"PASS"},{"name":"Deux modes de choix adversaire sont présents","status":"PASS"},{"name":"Le mode manuel affiche Faction adverse","status":"PASS"},{"name":"Le sélecteur personnalisé affiche les 6 factions","status":"PASS"},{"name":"Le select Android natif est absent","status":"PASS"},{"name":"Commencer la partie est disponible","status":"PASS"},{"name":"Le tutoriel s’ouvre","status":"PASS"},{"name":"Le tutoriel annonce 5 étapes","status":"PASS"},{"name":"L’étape 1 explique l’énergie","status":"PASS"},{"name":"L’exercice interactif peut être validé","status":"PASS"},{"name":"Étape suivante ouvre Déployer une unité","status":"PASS"},{"name":"Quitter le tutoriel est disponible","status":"PASS"},{"name":"L’Encyclopédie s’ouvre","status":"PASS"},{"name":"Les 6 filtres de faction sont présents","status":"PASS"},{"name":"La recherche de cartes est présente","status":"PASS"},{"name":"Les 4 filtres de type sont présents","status":"PASS"},{"name":"Les cartes proposent Voir la fiche","status":"PASS"},{"name":"Le Guide des 6 factions s’ouvre","status":"PASS"},{"name":"L’atelier des decks s’ouvre","status":"PASS"},{"name":"Le compteur sur 60 cartes est présent","status":"PASS"},{"name":"Recherche et filtres du deck sont présents","status":"PASS"},{"name":"Les commandes + et − sont présentes","status":"PASS"},{"name":"L’écran Sauvegardes s’ouvre","status":"PASS"},{"name":"Export et import sont proposés","status":"PASS"},{"name":"Une partie crée deux bases","status":"PASS"},{"name":"La phase principale I est affichée au départ","status":"PASS"},{"name":"Les deux réserves d’énergie sont affichées","status":"PASS"},{"name":"La main du joueur contient des cartes","status":"PASS"},{"name":"Passer au combat est disponible","status":"PASS"},{"name":"La navigation basse contient 5 boutons","status":"PASS"},{"name":"Tour, Terrain, Main, Journal, Cartes sont présents","status":"PASS"},{"name":"Cliquer une carte de main ouvre la barre d’action sans fiche automatique","status":"PASS"},{"name":"L’IA saute la défense avec 0 attaquant","status":"PASS"},{"name":"Les capacités possèdent une fiche d’information","status":"PASS"},{"name":"La liaison de blocage est recalculée pendant le scroll","status":"PASS"},{"name":"L’ouverture d’une fiche terrain reste une action dédiée","status":"PASS"}]},{"id":"rc15-nav82","label":"Navigation générale","total":82,"passed":82,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_navigation_82_53.py","origin":"","cases":[{"name":"Accueil initial présent","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en haut","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie possède ✕ Fermer en bas","status":"PASS"},{"name":"Nouvelle partie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Guide des factions s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en haut","status":"PASS"},{"name":"Guide des factions Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Guide des factions possède ✕ Fermer en bas","status":"PASS"},{"name":"Guide des factions Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en haut","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie possède ✕ Fermer en bas","status":"PASS"},{"name":"Encyclopédie Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en haut","status":"PASS"},{"name":"Créer mon deck Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Créer mon deck possède ✕ Fermer en bas","status":"PASS"},{"name":"Créer mon deck Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en haut","status":"PASS"},{"name":"Sauvegardes Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Sauvegardes possède ✕ Fermer en bas","status":"PASS"},{"name":"Sauvegardes Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Tutoriel s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en haut","status":"PASS"},{"name":"Tutoriel Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Tutoriel possède ✕ Fermer en bas","status":"PASS"},{"name":"Tutoriel Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Règles s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en haut","status":"PASS"},{"name":"Règles Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Règles possède ✕ Fermer en bas","status":"PASS"},{"name":"Règles Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en haut","status":"PASS"},{"name":"Réglages Fermer haut revient à l’Accueil","status":"PASS"},{"name":"Réglages possède ✕ Fermer en bas","status":"PASS"},{"name":"Réglages Fermer bas revient à l’Accueil","status":"PASS"},{"name":"Encyclopédie → fiche ouvre une fiche complète","status":"PASS"},{"name":"Retour aux cartes revient à l’Encyclopédie","status":"PASS"},{"name":"Fermer après retour aux cartes revient à l’Accueil","status":"PASS"},{"name":"Tutoriel étape 1 peut être validée","status":"PASS"},{"name":"Tutoriel passe à l’étape 2","status":"PASS"},{"name":"Tutoriel étape 2 propose Précédent","status":"PASS"},{"name":"Précédent revient à l’étape 1","status":"PASS"},{"name":"Fermer le Tutoriel revient à l’Accueil","status":"PASS"},{"name":"Guide propose de choisir une faction","status":"PASS"},{"name":"Choisir une faction ouvre Nouvelle partie sans perdre l’Accueil","status":"PASS"},{"name":"Fermer Nouvelle partie après le Guide revient à l’Accueil","status":"PASS"},{"name":"Nouvelle partie propose Guide & choix de faction","status":"PASS"},{"name":"Guide ouvert depuis Nouvelle partie reste au-dessus de l’Accueil","status":"PASS"},{"name":"Guide → choisir faction revient à Nouvelle partie","status":"PASS"},{"name":"Fermer revient ensuite à l’Accueil","status":"PASS"},{"name":"Une Partie active devient le contexte courant","status":"PASS"},{"name":"Encyclopédie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Encyclopédie Fermer haut revient à la Partie","status":"PASS"},{"name":"Règles s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Règles Fermer haut revient à la Partie","status":"PASS"},{"name":"Deck builder s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Deck builder Fermer haut revient à la Partie","status":"PASS"},{"name":"Nouvelle partie s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Nouvelle partie Fermer haut revient à la Partie","status":"PASS"},{"name":"Réglages s’ouvre au-dessus de la Partie sans Accueil","status":"PASS"},{"name":"Réglages Fermer haut revient à la Partie","status":"PASS"},{"name":"Guide est accessible depuis la Partie","status":"PASS"},{"name":"Guide s’ouvre sans créer d’Accueil derrière","status":"PASS"},{"name":"Guide Fermer bas revient à la Partie","status":"PASS"},{"name":"Centre juridique accessible depuis la Partie","status":"PASS"},{"name":"Centre juridique s’ouvre au-dessus de la Partie","status":"PASS"},{"name":"Confidentialité accessible depuis Centre juridique","status":"PASS"},{"name":"La page Confidentialité s’ouvre","status":"PASS"},{"name":"Sous-page juridique propose Centre juridique","status":"PASS"},{"name":"Retour Centre juridique fonctionne","status":"PASS"},{"name":"Fermer Centre juridique revient à la Partie","status":"PASS"},{"name":"Bouton Accueil de la Partie ouvre explicitement l’Accueil","status":"PASS"},{"name":"Accueil propose Continuer ma partie","status":"PASS"},{"name":"Continuer ma partie revient à la Partie","status":"PASS"},{"name":"Aucune erreur JavaScript pendant l’audit","status":"PASS"},{"name":"Aucune erreur console pendant l’audit","status":"PASS"}]},{"id":"rc15-nav53","label":"Navigation Android simulée","total":53,"passed":53,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_navigation_82_53.py","origin":"","cases":[{"name":"Android étroit Accueil chargé","status":"PASS"},{"name":"Nouvelle partie ouverture mobile","status":"PASS"},{"name":"Nouvelle partie Fermer haut visible","status":"PASS"},{"name":"Nouvelle partie Fermer bas présent","status":"PASS"},{"name":"Nouvelle partie Fermer bas reste compact à droite","status":"PASS"},{"name":"Nouvelle partie retour Accueil mobile","status":"PASS"},{"name":"Guide des 6 factions ouverture mobile","status":"PASS"},{"name":"Guide des 6 factions Fermer haut visible","status":"PASS"},{"name":"Guide des 6 factions Fermer bas présent","status":"PASS"},{"name":"Guide des 6 factions Fermer bas reste compact à droite","status":"PASS"},{"name":"Guide des 6 factions retour Accueil mobile","status":"PASS"},{"name":"Collection des cartes ouverture mobile","status":"PASS"},{"name":"Collection des cartes Fermer haut visible","status":"PASS"},{"name":"Collection des cartes Fermer bas présent","status":"PASS"},{"name":"Collection des cartes Fermer bas reste compact à droite","status":"PASS"},{"name":"Collection des cartes retour Accueil mobile","status":"PASS"},{"name":"Construction de deck ouverture mobile","status":"PASS"},{"name":"Construction de deck Fermer haut visible","status":"PASS"},{"name":"Construction de deck Fermer bas présent","status":"PASS"},{"name":"Construction de deck Fermer bas reste compact à droite","status":"PASS"},{"name":"Construction de deck retour Accueil mobile","status":"PASS"},{"name":"Sauvegardes ouverture mobile","status":"PASS"},{"name":"Sauvegardes Fermer haut visible","status":"PASS"},{"name":"Sauvegardes Fermer bas présent","status":"PASS"},{"name":"Sauvegardes Fermer bas reste compact à droite","status":"PASS"},{"name":"Sauvegardes retour Accueil mobile","status":"PASS"},{"name":"Lire son énergie ouverture mobile","status":"PASS"},{"name":"Lire son énergie Fermer haut visible","status":"PASS"},{"name":"Lire son énergie Fermer bas présent","status":"PASS"},{"name":"Lire son énergie Fermer bas reste compact à droite","status":"PASS"},{"name":"Lire son énergie retour Accueil mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE ouverture mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer haut visible","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas présent","status":"PASS"},{"name":"Règles de TECHNOLOGIE Fermer bas reste compact à droite","status":"PASS"},{"name":"Règles de TECHNOLOGIE retour Accueil mobile","status":"PASS"},{"name":"Réglages ouverture mobile","status":"PASS"},{"name":"Réglages Fermer haut visible","status":"PASS"},{"name":"Réglages Fermer bas présent","status":"PASS"},{"name":"Réglages Fermer bas reste compact à droite","status":"PASS"},{"name":"Réglages retour Accueil mobile","status":"PASS"},{"name":"Android étroit Partie active","status":"PASS"},{"name":"Partie → Collection des cartes mobile","status":"PASS"},{"name":"Collection des cartes → Partie mobile","status":"PASS"},{"name":"Partie → Règles de TECHNOLOGIE mobile","status":"PASS"},{"name":"Règles de TECHNOLOGIE → Partie mobile","status":"PASS"},{"name":"Partie → Construction de deck mobile","status":"PASS"},{"name":"Construction de deck → Partie mobile","status":"PASS"},{"name":"Partie → Nouvelle partie mobile","status":"PASS"},{"name":"Nouvelle partie → Partie mobile","status":"PASS"},{"name":"Partie → Réglages mobile","status":"PASS"},{"name":"Réglages → Partie mobile","status":"PASS"},{"name":"Aucune erreur JavaScript mobile","status":"PASS"}]},{"id":"rc15-play41","label":"Gameplay et IA","total":41,"passed":41,"failed":0,"notRun":0,"source":"","script":"scripts/historique/test_gameplay_41.py","origin":"","cases":[{"name":"01. Le moteur réel est exposé au banc de test","status":"PASS"},{"name":"02. Bases à 20 PV","status":"PASS"},{"name":"03. Main initiale 7 / 8 cartes","status":"PASS"},{"name":"04. Énergie joueur 1/1","status":"PASS"},{"name":"05. Phase initiale principale I","status":"PASS"},{"name":"06. Une dépense réduit la réserve sans toucher à la capacité","status":"PASS"},{"name":"07. Début tour suivant: capacité +1 et recharge complète","status":"PASS"},{"name":"08. Le nouveau tour pioche une carte","status":"PASS"},{"name":"09. Déployer une unité paie son coût et retire la carte","status":"PASS"},{"name":"10. Une unité normale ne peut pas attaquer le tour de son arrivée","status":"PASS"},{"name":"11. Une unité Rapidité peut attaquer immédiatement","status":"PASS"},{"name":"12. Confirmer l’attaque ouvre une fenêtre de réaction","status":"PASS"},{"name":"13. Attaque non bloquée inflige des dégâts à la base","status":"PASS"},{"name":"14. Après combat, passage en principale II","status":"PASS"},{"name":"15. L’attaquant est engagé après l’assaut","status":"PASS"},{"name":"16. Une attaque bloquée ne touche pas la base sans Percée","status":"PASS"},{"name":"17. Les dégâts simultanés peuvent détruire le bloqueur","status":"PASS"},{"name":"18. L’attaquant reçoit aussi les dégâts du bloqueur","status":"PASS"},{"name":"19. Percée transmet le surplus après le bloqueur","status":"PASS"},{"name":"20. Bunker orbital réduit les dégâts directs de 1","status":"PASS"},{"name":"21. Blindage réduit les dégâts reçus par l’unité","status":"PASS"},{"name":"22. Deux technologies sont jouables dans la pile","status":"PASS"},{"name":"23. LIFO: le Contre neutralise l’effet joué avant lui","status":"PASS"},{"name":"24. La pile est vide après résolution","status":"PASS"},{"name":"25. L’IA peut préparer Bouclier de phase face à des dégâts directs","status":"PASS"},{"name":"26. Bouclier de phase absorbe un assaut de 2 dégâts","status":"PASS"},{"name":"27. Le bouclier temporaire est remis à zéro après le combat","status":"PASS"},{"name":"28. Fin du tour joueur lance le tour IA","status":"PASS"},{"name":"29. Valider la défense ouvre la réaction de combat IA","status":"PASS"},{"name":"30. L’assaut IA inflige des dégâts si non bloqué","status":"PASS"},{"name":"31. Après le tour IA, retour automatique à principale I joueur","status":"PASS"},{"name":"32. Le joueur reçoit sa recharge de tour après le tour IA","status":"PASS"},{"name":"33. Une attaque létale met la base adverse à 0","status":"PASS"},{"name":"34. La partie passe en état finished","status":"PASS"},{"name":"35. Le gagnant est le joueur","status":"PASS"},{"name":"36. La partie n’est comptée qu’une fois","status":"PASS"},{"name":"37. Une attaque létale IA met la base joueur à 0","status":"PASS"},{"name":"38. La partie passe en état finished avec gagnant IA","status":"PASS"},{"name":"39. Piocher avec un paquet vide met la base à 0","status":"PASS"},{"name":"40. Épuisement du paquet entraîne la défaite","status":"PASS"},{"name":"41. Aucune erreur JavaScript pendant l’audit","status":"PASS"}]},{"id":"rc15-comp123","label":"Contrôles complémentaires","total":123,"passed":123,"failed":0,"notRun":0,"source":"","script":"scripts/run_tests.py","origin":", adapté","cases":[{"name":"Images intégrées présentes dans le jeu original","status":"PASS"},{"name":"Script JavaScript exécutable détecté","status":"PASS"},{"name":"Script JavaScript 1 syntaxiquement valide","status":"PASS"},{"name":"mobile-clair: démarrage moteur","status":"PASS"},{"name":"mobile-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-clair: accueil accessible","status":"PASS"},{"name":"mobile-clair: nouvelle partie jouable","status":"PASS"},{"name":"mobile-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-clair: identité top","status":"PASS"},{"name":"mobile-clair: identité left","status":"PASS"},{"name":"mobile-clair: identité borderRadius","status":"PASS"},{"name":"mobile-clair: identité padding","status":"PASS"},{"name":"mobile-clair: identité fontSize","status":"PASS"},{"name":"mobile-clair: identité fontWeight","status":"PASS"},{"name":"mobile-clair: identité backgroundColor","status":"PASS"},{"name":"mobile-clair: identité color","status":"PASS"},{"name":"mobile-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"mobile-sombre: démarrage moteur","status":"PASS"},{"name":"mobile-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"mobile-sombre: accueil accessible","status":"PASS"},{"name":"mobile-sombre: nouvelle partie jouable","status":"PASS"},{"name":"mobile-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"mobile-sombre: identité top","status":"PASS"},{"name":"mobile-sombre: identité left","status":"PASS"},{"name":"mobile-sombre: identité borderRadius","status":"PASS"},{"name":"mobile-sombre: identité padding","status":"PASS"},{"name":"mobile-sombre: identité fontSize","status":"PASS"},{"name":"mobile-sombre: identité fontWeight","status":"PASS"},{"name":"mobile-sombre: identité backgroundColor","status":"PASS"},{"name":"mobile-sombre: identité color","status":"PASS"},{"name":"mobile-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-clair: démarrage moteur","status":"PASS"},{"name":"desktop-clair: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-clair: accueil accessible","status":"PASS"},{"name":"desktop-clair: nouvelle partie jouable","status":"PASS"},{"name":"desktop-clair: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-clair: identité top","status":"PASS"},{"name":"desktop-clair: identité left","status":"PASS"},{"name":"desktop-clair: identité borderRadius","status":"PASS"},{"name":"desktop-clair: identité padding","status":"PASS"},{"name":"desktop-clair: identité fontSize","status":"PASS"},{"name":"desktop-clair: identité fontWeight","status":"PASS"},{"name":"desktop-clair: identité backgroundColor","status":"PASS"},{"name":"desktop-clair: identité color","status":"PASS"},{"name":"desktop-clair: aucun plantage après affichage des unités","status":"PASS"},{"name":"desktop-sombre: démarrage moteur","status":"PASS"},{"name":"desktop-sombre: aucune erreur JavaScript au chargement","status":"PASS"},{"name":"desktop-sombre: accueil accessible","status":"PASS"},{"name":"desktop-sombre: nouvelle partie jouable","status":"PASS"},{"name":"desktop-sombre: PRÊTE et ENG. visibles","status":"PASS"},{"name":"desktop-sombre: identité top","status":"PASS"},{"name":"desktop-sombre: identité left","status":"PASS"},{"name":"desktop-sombre: identité borderRadius","status":"PASS"},{"name":"desktop-sombre: identité padding","status":"PASS"},{"name":"desktop-sombre: identité fontSize","status":"PASS"},{"name":"desktop-sombre: identité fontWeight","status":"PASS"},{"name":"desktop-sombre: identité backgroundColor","status":"PASS"},{"name":"desktop-sombre: identité color","status":"PASS"},{"name":"desktop-sombre: aucun plantage après affichage des unités","status":"PASS"},{"name":"Six factions jouables","status":"PASS"},{"name":"Catalogue de cartes non vide","status":"PASS"},{"name":"helios: paquet de 60 cartes","status":"PASS"},{"name":"helios: maximum quatre exemplaires","status":"PASS"},{"name":"helios: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"helios: bases à 20 PV","status":"PASS"},{"name":"helios: mains 7/8","status":"PASS"},{"name":"helios: réserve 1/1","status":"PASS"},{"name":"nyx: paquet de 60 cartes","status":"PASS"},{"name":"nyx: maximum quatre exemplaires","status":"PASS"},{"name":"nyx: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nyx: bases à 20 PV","status":"PASS"},{"name":"nyx: mains 7/8","status":"PASS"},{"name":"nyx: réserve 1/1","status":"PASS"},{"name":"synode: paquet de 60 cartes","status":"PASS"},{"name":"synode: maximum quatre exemplaires","status":"PASS"},{"name":"synode: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"synode: bases à 20 PV","status":"PASS"},{"name":"synode: mains 7/8","status":"PASS"},{"name":"synode: réserve 1/1","status":"PASS"},{"name":"spectre: paquet de 60 cartes","status":"PASS"},{"name":"spectre: maximum quatre exemplaires","status":"PASS"},{"name":"spectre: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"spectre: bases à 20 PV","status":"PASS"},{"name":"spectre: mains 7/8","status":"PASS"},{"name":"spectre: réserve 1/1","status":"PASS"},{"name":"biosyn: paquet de 60 cartes","status":"PASS"},{"name":"biosyn: maximum quatre exemplaires","status":"PASS"},{"name":"biosyn: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"biosyn: bases à 20 PV","status":"PASS"},{"name":"biosyn: mains 7/8","status":"PASS"},{"name":"biosyn: réserve 1/1","status":"PASS"},{"name":"nexus: paquet de 60 cartes","status":"PASS"},{"name":"nexus: maximum quatre exemplaires","status":"PASS"},{"name":"nexus: cartes appartenant à la faction ou communes","status":"PASS"},{"name":"nexus: bases à 20 PV","status":"PASS"},{"name":"nexus: mains 7/8","status":"PASS"},{"name":"nexus: réserve 1/1","status":"PASS"},{"name":"Tour suivant: capacité 2 et recharge","status":"PASS"},{"name":"Troisième tour: capacité 3 et recharge","status":"PASS"},{"name":"Rapidité: attaque au tour d’arrivée","status":"PASS"},{"name":"Sans Rapidité: ne peut attaquer au tour d’arrivée","status":"PASS"},{"name":"Une unité engagée ne peut pas attaquer","status":"PASS"},{"name":"Une unité terrestre ordinaire ne bloque pas le Vol","status":"PASS"},{"name":"Une unité Anti-aérien bloque le Vol","status":"PASS"},{"name":"Une unité avec Vol bloque le Vol","status":"PASS"},{"name":"Une unité à faible attaque sans Détection ne bloque pas Furtivité","status":"PASS"},{"name":"Une unité avec Détection bloque Furtivité","status":"PASS"},{"name":"Une unité ATQ 3+ bloque Furtivité","status":"PASS"},{"name":"Synchronisation inactive avec 0 ou 1 allié","status":"PASS"},{"name":"Synchronisation active avec 2 alliés","status":"PASS"},{"name":"Centre de commandement: +1 attaque","status":"PASS"},{"name":"Sonde d’Observation 2/2","status":"PASS"},{"name":"Agent Fantôme 2/3","status":"PASS"},{"name":"Opérateur brouilleur 2/2","status":"PASS"},{"name":"Spectre: 2 Opérateurs brouilleurs dans deck initial","status":"PASS"},{"name":"Sérialisation de partie dans stockage simulé","status":"PASS"},{"name":"Sauvegarde simulée comporte profil des deux camps et phase","status":"PASS"},{"name":"Une importation au format invalide est rejetée","status":"PASS"},{"name":"Pioche avec deck vide: PV = 0","status":"PASS"},{"name":"Épuisement du deck: partie terminée","status":"PASS"},{"name":"Épuisement du deck: victoire adverse","status":"PASS"},{"name":"Aucune erreur JavaScript pendant tests moteur","status":"PASS"},{"name":"Fichier original jamais modifié","status":"PASS"}]},{"id":"rc15-robust26","label":"Robustesse rejouée","total":26,"passed":26,"failed":0,"notRun":0,"source":"","script":"scripts/rejeu_test_rc14_targeted.py","origin":"","cases":[{"name":"Accueil initial","status":"PASS"},{"name":"Démarrage d’une partie","status":"PASS"},{"name":"Sauvegarde valide compatible ancienne version","status":"PASS"},{"name":"Import rejeté: pile null","status":"PASS"},{"name":"Import rejeté: pile id faux","status":"PASS"},{"name":"Import rejeté: pile owner faux","status":"PASS"},{"name":"Import rejeté: attaquants sans unité","status":"PASS"},{"name":"Import rejeté: bloqueur invalide","status":"PASS"},{"name":"Import rejeté: réaction après inconnu","status":"PASS"},{"name":"Import rejeté: unités UID dupliqués","status":"PASS"},{"name":"Import rejeté: bonus de carte malformé","status":"PASS"},{"name":"Import rejeté: log null","status":"PASS"},{"name":"Import rejeté: faction inconnue","status":"PASS"},{"name":"Import rejeté: phase sans pile","status":"PASS"},{"name":"Import rejeté: decks modifiés","status":"PASS"},{"name":"Sauvegarde avec vraie réaction valide","status":"PASS"},{"name":"Commandes infos hors bouton principal","status":"PASS"},{"name":"Boutons info alignés et visibles","status":"PASS"},{"name":"Entrée ouvre la fiche de la carte","status":"PASS"},{"name":"Entrée sans sélection involontaire","status":"PASS"},{"name":"Espace ouvre la fiche de la carte","status":"PASS"},{"name":"Clavier ouvre une capacité","status":"PASS"},{"name":"Fiche unité terrain séparée","status":"PASS"},{"name":"Entrée ouvre la fiche de l’unité terrain","status":"PASS"},{"name":"Échec transaction préserve partie et stockage","status":"PASS"},{"name":"Aucune exception JS dans la page","status":"PASS"}]},{"id":"rc15-adv14","label":"Robustesse avancée rejouée","total":14,"passed":14,"failed":0,"notRun":0,"source":"","script":"scripts/rejeu_test_rc14_advanced.py","origin":"","cases":[{"name":"Blocage légal accepté à l’import","status":"PASS"},{"name":"Bloqueur engagé rejeté à l’import","status":"PASS"},{"name":"Import JSON tronqué refusé sans mutation","status":"PASS"},{"name":"Import valide ouvre confirmation avant commit","status":"PASS"},{"name":"Confirmation remplace la partie et les stats dans le stockage","status":"PASS"},{"name":"Rollback après erreur de rendu: mémoire+stockage+interface","status":"PASS"},{"name":"Stockage refusé: progression inchangée","status":"PASS"},{"name":"Info accessible à 320px","status":"PASS"},{"name":"Info accessible à 393px","status":"PASS"},{"name":"Info accessible à 768px","status":"PASS"},{"name":"Info accessible à 1280px","status":"PASS"},{"name":"Clic fiche n’active ni la carte ni sa consommation","status":"PASS"},{"name":"Capture du rendu de la main générée","status":"PASS"},{"name":"Aucune exception JavaScript non provoquée","status":"PASS"}]},{"id":"rc15-defense128","label":"Défense, scroll et annulation","total":128,"passed":128,"failed":0,"notRun":0,"source":"","script":"scripts/test_rc15_defense.py","origin":"","cases":[{"name":"393px: conditions fixture","status":"PASS"},{"name":"393px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"393px: bandes défilables","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"393px: première attribution enregistrée","status":"PASS"},{"name":"393px: annulation désormais activée","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: réaffectation sans doublon","status":"PASS"},{"name":"393px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"393px: scroll après annulation","status":"PASS"},{"name":"393px: annulation simple laisse la première","status":"PASS"},{"name":"393px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"393px: annulation impossible à vide","status":"PASS"},{"name":"393px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"393px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"393px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"393px: scroll après Tout effacer","status":"PASS"},{"name":"393px: défense automatique cohérente","status":"PASS"},{"name":"393px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"393px: scroll après défense auto + annulation","status":"PASS"},{"name":"393px: désélection sans suppression des blocages","status":"PASS"},{"name":"393px: scroll après désélection","status":"PASS"},{"name":"393px: confirmation affichée","status":"PASS"},{"name":"393px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"393px: scroll après annulation confirmation","status":"PASS"},{"name":"393px: résolution ferme la phase de défense","status":"PASS"},{"name":"393px: pas de bouton retour après résolution","status":"PASS"},{"name":"393px: aucune erreur JS","status":"PASS"},{"name":"320px: conditions fixture","status":"PASS"},{"name":"320px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"320px: bandes défilables","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"320px: première attribution enregistrée","status":"PASS"},{"name":"320px: annulation désormais activée","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: réaffectation sans doublon","status":"PASS"},{"name":"320px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"320px: scroll après annulation","status":"PASS"},{"name":"320px: annulation simple laisse la première","status":"PASS"},{"name":"320px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"320px: annulation impossible à vide","status":"PASS"},{"name":"320px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"320px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"320px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"320px: scroll après Tout effacer","status":"PASS"},{"name":"320px: défense automatique cohérente","status":"PASS"},{"name":"320px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"320px: scroll après défense auto + annulation","status":"PASS"},{"name":"320px: désélection sans suppression des blocages","status":"PASS"},{"name":"320px: scroll après désélection","status":"PASS"},{"name":"320px: confirmation affichée","status":"PASS"},{"name":"320px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"320px: scroll après annulation confirmation","status":"PASS"},{"name":"320px: résolution ferme la phase de défense","status":"PASS"},{"name":"320px: pas de bouton retour après résolution","status":"PASS"},{"name":"320px: aucune erreur JS","status":"PASS"},{"name":"768px: conditions fixture","status":"PASS"},{"name":"768px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"768px: bandes défilables","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"768px: première attribution enregistrée","status":"PASS"},{"name":"768px: annulation désormais activée","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: réaffectation sans doublon","status":"PASS"},{"name":"768px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"768px: scroll après annulation","status":"PASS"},{"name":"768px: annulation simple laisse la première","status":"PASS"},{"name":"768px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"768px: annulation impossible à vide","status":"PASS"},{"name":"768px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"768px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"768px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"768px: scroll après Tout effacer","status":"PASS"},{"name":"768px: défense automatique cohérente","status":"PASS"},{"name":"768px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"768px: scroll après défense auto + annulation","status":"PASS"},{"name":"768px: désélection sans suppression des blocages","status":"PASS"},{"name":"768px: scroll après désélection","status":"PASS"},{"name":"768px: confirmation affichée","status":"PASS"},{"name":"768px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"768px: scroll après annulation confirmation","status":"PASS"},{"name":"768px: résolution ferme la phase de défense","status":"PASS"},{"name":"768px: pas de bouton retour après résolution","status":"PASS"},{"name":"768px: aucune erreur JS","status":"PASS"},{"name":"1280px: conditions fixture","status":"PASS"},{"name":"1280px: bouton annuler désactivé avant attribution","status":"PASS"},{"name":"1280px: bandes défilables","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 0","status":"PASS"},{"name":"1280px: première attribution enregistrée","status":"PASS"},{"name":"1280px: annulation désormais activée","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 1","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 1","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 0","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: réaffectation sans doublon","status":"PASS"},{"name":"1280px: annuler réaffectation restaure l’ancienne cible","status":"PASS"},{"name":"1280px: scroll après annulation","status":"PASS"},{"name":"1280px: annulation simple laisse la première","status":"PASS"},{"name":"1280px: annulations successives vident tout et désactivent","status":"PASS"},{"name":"1280px: annulation impossible à vide","status":"PASS"},{"name":"1280px: scroll après sélection bloqueur 2","status":"PASS"},{"name":"1280px: scroll après attribution sur attaquant 2","status":"PASS"},{"name":"1280px: tout effacer vide les attributions et l’historique","status":"PASS"},{"name":"1280px: scroll après Tout effacer","status":"PASS"},{"name":"1280px: défense automatique cohérente","status":"PASS"},{"name":"1280px: annulation de la dernière attribution auto uniquement","status":"PASS"},{"name":"1280px: scroll après défense auto + annulation","status":"PASS"},{"name":"1280px: désélection sans suppression des blocages","status":"PASS"},{"name":"1280px: scroll après désélection","status":"PASS"},{"name":"1280px: confirmation affichée","status":"PASS"},{"name":"1280px: annulation de confirmation conserve la phase","status":"PASS"},{"name":"1280px: scroll après annulation confirmation","status":"PASS"},{"name":"1280px: résolution ferme la phase de défense","status":"PASS"},{"name":"1280px: pas de bouton retour après résolution","status":"PASS"},{"name":"1280px: aucune erreur JS","status":"PASS"}]}]},{"id":"rc14","version":"","date":"25/11/2026","source":"TECHNOLOGIE_V2.10.0-rc.14_CORRECTIONS_AUDIT.html","archive":"TECHNOLOGIE_V2.10.0-rc.14_TESTS_ET_RAPPORT.zip","environment":"Chromium automatisé · affichages mobile et bureau simulés · stockage mémoire","notes":"Historique des 40 tests ciblés d’origine. Ils ont également été rejoués dans la campagne.","suites":[{"id":"rc14-26","label":"Tests ciblés: import et accessibilité","total":26,"passed":26,"failed":0,"notRun":0,"source":"","script":"scripts/test_rc14_targeted.py","origin":"","cases":[{"name":"Accueil initial","status":"PASS"},{"name":"Démarrage d’une partie","status":"PASS"},{"name":"Sauvegarde valide compatible ancienne version","status":"PASS"},{"name":"Import rejeté: pile null","status":"PASS"},{"name":"Import rejeté: pile id faux","status":"PASS"},{"name":"Import rejeté: pile owner faux","status":"PASS"},{"name":"Import rejeté: attaquants sans unité","status":"PASS"},{"name":"Import rejeté: bloqueur invalide","status":"PASS"},{"name":"Import rejeté: réaction après inconnu","status":"PASS"},{"name":"Import rejeté: unités UID dupliqués","status":"PASS"},{"name":"Import rejeté: bonus de carte malformé","status":"PASS"},{"name":"Import rejeté: log null","status":"PASS"},{"name":"Import rejeté: faction inconnue","status":"PASS"},{"name":"Import rejeté: phase sans pile","status":"PASS"},{"name":"Import rejeté: decks modifiés","status":"PASS"},{"name":"Sauvegarde avec vraie réaction valide","status":"PASS"},{"name":"Commandes infos hors bouton principal","status":"PASS"},{"name":"Boutons info alignés et visibles","status":"PASS"},{"name":"Entrée ouvre la fiche de la carte","status":"PASS"},{"name":"Entrée sans sélection involontaire","status":"PASS"},{"name":"Espace ouvre la fiche de la carte","status":"PASS"},{"name":"Clavier ouvre une capacité","status":"PASS"},{"name":"Fiche unité terrain séparée","status":"PASS"},{"name":"Entrée ouvre la fiche de l’unité terrain","status":"PASS"},{"name":"Échec transaction préserve partie et stockage","status":"PASS"},{"name":"Aucune exception JS dans la page","status":"PASS"}]},{"id":"rc14-14","label":"Tests avancés: sauvegardes et accessibilité","total":14,"passed":14,"failed":0,"notRun":0,"source":"","script":"scripts/test_rc14_advanced.py","origin":"","cases":[{"name":"Blocage légal accepté à l’import","status":"PASS"},{"name":"Bloqueur engagé rejeté à l’import","status":"PASS"},{"name":"Import JSON tronqué refusé sans mutation","status":"PASS"},{"name":"Import valide ouvre confirmation avant commit","status":"PASS"},{"name":"Confirmation remplace la partie et les stats dans le stockage","status":"PASS"},{"name":"Rollback après erreur de rendu: mémoire+stockage+interface","status":"PASS"},{"name":"Stockage refusé: progression inchangée","status":"PASS"},{"name":"Info accessible à 320px","status":"PASS"},{"name":"Info accessible à 393px","status":"PASS"},{"name":"Info accessible à 768px","status":"PASS"},{"name":"Info accessible à 1280px","status":"PASS"},{"name":"Clic fiche n’active ni la carte ni sa consommation","status":"PASS"},{"name":"Capture du rendu de la main générée","status":"PASS"},{"name":"Aucune exception JavaScript non provoquée","status":"PASS"}]}]}];
function qualityRecentSuiteDetails(suiteId){
  const run=TECH_QUALITY_RECENT_RUNS.find(r=>r.suites.some(s=>s.id===suiteId));
  const suite=run&&run.suites.find(s=>s.id===suiteId);
  const area=run&&document.getElementById('qualityRecentDetails'+run.id);
  if(!suite||!area)return;
  // Les intitulés de scénarios proviennent des JSON des bancs QA ; ils sont échappés avant insertion HTML.
  const failed=suite.failed||0;
  area.innerHTML=`<h3>${escape(suite.label)} — ${suite.passed}/${suite.total} réussis</h3>
    <p class="tiny">Référence testée : ${escape(run.version)} · ${escape(run.date)} · ${escape(run.environment)}</p>
    <p class="tiny">Script source (archive externe) : <code>${escape(suite.script)}</code> · ${failed} échec(s) · ${suite.notRun} non exécuté(s). Ces résultats sont archivés et ne sont pas rejoués lors de leur consultation.</p>
    <ol class="quality-case-list">${suite.cases.map(c=>`<li><span class="${c.status==='PASS'?'quality-pass':'quality-fail'}">${escape(c.status)}</span> · ${escape(c.name)}</li>`).join('')}</ol>`;
  area.hidden=false;
  area.scrollIntoView({block:'nearest',behavior:'instant'});
}
function qualityRecentMarkup(){
  return TECH_QUALITY_RECENT_RUNS.map(r=>{
    const total=r.suites.reduce((n,s)=>n+s.total,0),passed=r.suites.reduce((n,s)=>n+s.passed,0),
      failed=r.suites.reduce((n,s)=>n+s.failed,0),notRun=r.suites.reduce((n,s)=>n+s.notRun,0);
    return `<details class="quality-section quality-run" ${r.id===TECH_QUALITY_RECENT_RUNS[0]?.id?'open':''}>
       <summary><strong>${escape(r.version)}</strong> · ${passed}/${total} réussis · ${escape(r.date)}</summary>
       <div class="quality-run-meta"><span class="quality-state">ARCHIVE · TESTS DÉJÀ EXÉCUTÉS</span><p>${passed} réussis · ${failed} échoués · ${notRun} non exécutés</p>
       <p>Environnement : ${escape(r.environment)}</p><p>Fichier testé : <code>${escape(r.source)}</code></p>
       <p>Preuves / scripts dans l’archive séparée : <code>${escape(r.archive)}</code></p><p>${escape(r.notes)}</p></div>
       <div class="quality-suite-grid">${r.suites.map(s=>`<button type="button" class="quality-suite-btn" data-act="qualityrecent" data-id="${escape(s.id)}" aria-controls="qualityRecentDetails-${escape(r.id)}"><strong>${escape(s.label)}</strong><span>${s.passed}/${s.total} réussis · ${s.failed} échec · ${s.notRun} non exécuté</span></button>`).join('')}</div>
       <div class="quality-suite-results" id="qualityRecentDetails-${escape(r.id)}" hidden aria-live="polite"></div>
    </details>`;
  }).join('');
}
function qualitySuiteDetails(id){
 const suite=TECH_QUALITY_REPORTS.find(q=>q.id===id),area=$('qualitySuiteDetails');
 if(!suite||!area)return;
 area.innerHTML=`<h3>${escape(suite.label)} — ${suite.passed}/${suite.total}</h3><p class="tiny">Résultats consignés dans le banc QA externe. L’ouverture de cet inventaire ne rejoue pas ces tests.</p><ol class="quality-case-list">${suite.cases.map(c=>`<li><span class="${c[1]==='PASS'?'quality-pass':'quality-fail'}">${escape(c[1])}</span> · ${escape(c[0])}</li>`).join('')}</ol>`;
 area.hidden=false;area.scrollIntoView({block:'nearest',behavior:'instant'});
}
function openQualityLegacy(){
 const groups=TECH_QUALITY_REPORTS;
 const historic=groups.filter(g=>g.category==='historique');
 const counts=historic.reduce((sum,g)=>sum+g.passed,0);
 const html=`<div class="quality-page">
 <div class="kicker">DOCUMENTATION INTERNE · QUALITÉ LOGICIELLE</div><h1>Qualité & développement</h1>
 <p class="quality-intro">Référentiel de maintenance de TECHNOLOGIE : historique des campagnes, scénarios consultables, bonnes pratiques et diagnostics locaux. Accessible hors ligne.</p>
 <div class="quality-callout"><strong></strong><span>Les campagnes jusqu’à rc.18 sont archivées ; une archive historique ne signifie pas que tous ses tests ont été exécutés sur cette version. Consulter les résultats archivés ne rejoue aucun test et ne modifie pas la partie.</span></div>
 <details class="quality-section" open><summary>Conformité</summary>
 <p class="quality-note"><strong></strong>. <strong>Campagne : 10/10 tests V01–V10 réussis</strong> (Chromium automatisé et contrôle du paquet ; rapport joint). Les contrôles ne sont pas relancés à chaque ouverture du jeu. V04 et V10 exigent le banc externe.</p>
 <ol class="quality-case-list">${[
 'Accueil, combat et réglages cohérents',
 'Titre HTML conforme',
 'Page Qualité conforme',
 'Nom du fichier livré et version déclarée',
 'Aucune version obsolète présentée comme courante',
 'Historique des campagnes préservé',
 'Version stable après restauration JSON',
 'Version stable après changement de thème',
 'Version stable après navigation',
 "Blocage de livraison en cas d'incohérence"
 ].map(label=>`<li><span class="quality-pass">PASS</span> · ${escape(label)}</li>`).join('')}</ol>
 <p class="quality-note">Voir le rapport rc.24 fourni avec le jeu pour les résultats et les limites. Ces tests ne sont pas exécutés automatiquement par cette page.</p></details>
 <div class="quality-kpis"><div><strong>815/815</strong><span>Vérifications de rc.18 (dont 176 nouveaux contrôles du bouton ⓘ)</span></div><div><strong>759/759</strong><span>Vérifications de rc.17 (archivées)</span></div><div><strong>519/519</strong><span>Vérifications de rc.15 (archivées)</span></div></div>
 <details class="quality-section" open><summary>Campagnes récentes — par version, avec scénarios détaillés</summary>
 <p class="quality-note">Les campagnes ci-dessous affichent exactement leurs résultats archivés, dates et environnements. « Non exécuté » signifie non lancé au sein de la campagne concernée, pas absence de tests pour toutes les versions. Les familles se recoupent : ne pas additionner ces résultats comme des tests indépendants.</p>
 ${qualityRecentMarkup()}
 <p class="quality-note">Audit (25/11/2026) : 228/228 scénarios historiques adaptés et 123/123 contrôles complémentaires, rapport conservé séparément. La contient la référence historique reconstituée. Les rapports et scripts ne sont pas inclus dans le HTML, mais dans les archives QA associées.</p>
 </details>
 <details class="quality-section"><summary>Inventaire historique antérieur — V2.9.51 et contrôles associés</summary>
 <p class="quality-note">${counts} scénarios dans les quatre suites historiques (52 régression, 82 navigation, 53 navigation Android simulée, 41 gameplay). Des contrôles complémentaires d’époques différentes figurent aussi ci-dessous, parfois avec des libellés de version ou des attentes périmées. Ce sont des archives, <strong>pas</strong> une validation de la version courante.</p>
 <div class="quality-suite-grid">${groups.map(q=>`<button type="button" class="quality-suite-btn" data-act="qualitysuite" data-id="${escape(q.id)}" aria-controls="qualitySuiteDetails"><strong>${escape(q.label)}</strong><span>${q.passed}/${q.total} réussis · ${q.failed} échec</span></button>`).join('')}</div>
 <div id="qualitySuiteDetails" class="quality-suite-results" hidden aria-live="polite"></div>
 </details>
 <details class="quality-section" open><summary>Tutoriels interactifs — contrôles intégrés rc.37f</summary>
 <p class="quality-note"><strong>Deux niveaux de preuve sont séparés volontairement.</strong> Les contrôles locaux peuvent être rejoués ici et restent en lecture seule. La recette Playwright/Android est affichée comme archive externe avec sa date, son fichier et son empreinte ; la consulter ne la rejoue pas.</p>
 <h3>Contrôles locaux du centre — exécutable ici</h3>
 <p>Ces diagnostics vérifient la structure des 6 modules, leur lanceur, la séparation de la progression et de la sauvegarde, le point d’entrée unique, les styles de guidage et les 238 médias. Ils ne démarrent aucun tutoriel.</p>
 <button type="button" class="btn primary" data-act="qualitytrainingcheck">▶ Lancer 12 contrôles tutoriels</button><div id="qualityTrainingCheckResults" aria-live="polite"></div>
 <h3>Dernière recette automatisée externe</h3>${tutorialExternalQualityMarkup()}</details>
 <details class="quality-section" open><summary>Auto-vérification locale générale — exécutable ici</summary>
 <p>Ces dix diagnostics historiques vérifient la cohérence du catalogue, des decks et des éléments d’interface, sans modifier la partie ni les sauvegardes. Ils restent séparés de la nouvelle suite tutoriels pour préserver le référentiel 10/10 existant.</p>
 <button type="button" class="btn primary" data-act="qualitycheck">▶ Lancer 10 contrôles rapides</button><div id="qualityCheckResults" aria-live="polite"></div></details>
 <details class="quality-section"><summary>Cycle de vie du logiciel — 8 étapes</summary><ol class="quality-cycle">${TECH_QUALITY_CYCLE.map(x=>`<li><strong>${escape(x[0])}</strong><p>${escape(x[1])}</p></li>`).join('')}</ol><p class="tiny">Processus itératif : l’amélioration repasse par l’analyse, la conception, le développement et les tests.</p></details>
 <details class="quality-section"><summary>Bonnes pratiques — procédure de modification</summary><ol class="quality-cycle">${TECH_QUALITY_WORKFLOW.map(x=>`<li>${escape(x)}</li>`).join('')}</ol><h3>Critères de fin de tâche</h3><p>Changement compris, critères d’acceptation satisfaits, aucune régression détectée dans le périmètre testé, rapport conservé, limites documentées et contrôle utilisateur réalisé quand nécessaire.</p></details>
 <details class="quality-section"><summary>Limites, dette technique et recette sur appareil</summary><ul class="quality-cycle"><li>Les vues Chromium simulées ne remplacent pas une recette sur Android réel (tactile, Retour, TalkBack).</li><li>Les sauvegardes doivent être vérifiées en stockage réel : import, export, reprise et quota local.</li><li>Les tests de gameplay ne mesurent pas l’équilibrage statistique des six factions.</li><li>Les sources historiques incluent des essais partiellement redondants ou des scénarios reconstitués.</li><li>Les résultats archivés ne se mettent pas automatiquement à jour lorsque le jeu évolue.</li><li>Tout nouveau rapport doit citer la version, le fichier exact, les tests joués, la date, l’environnement et les limites.</li></ul></details>
 <p class="quality-footer-note">Documentation de projet — pas une certification de qualité ou de sécurité. Le code de test et les rapports détaillés restent fournis séparément.</p>
 </div>`;
 openPageModal(html);$('modal').dataset.kind='quality';
}

function qualityCheckNow(){const area=$('qualityCheckResults');if(area)area.innerHTML=qualityResultsMarkup(qualityDiagnostics())}
function qualityTrainingCheckNow(){const area=$('qualityTrainingCheckResults');if(area)area.innerHTML=trainingQualityResultsMarkup(trainingQualityDiagnostics())}

/* — Centre des tutoriels interactifs. Progression indépendante de la sauvegarde de partie. */
const TRAINING_PROGRESS_KEY='technologie_training_progress_v1';
let trainingProgressMemory={};
const TRAINING_MODULES=[
 {id:'first-steps',n:1,icon:'🎓',title:'Premiers pas',desc:'Base, énergie, main et déploiement d’une unité.',available:true,action:'trainingstart'},
 {id:'attack',n:2,icon:'⚔',title:'Attaquer',desc:'Phase d’attaque, choix de l’attaquant, confirmation et dégâts.',available:true,action:'attacktrainingstart'},
 {id:'defense',n:3,icon:'🛡',title:'Se défendre',desc:'Blocage, attribution des défenseurs et résolution du combat.',available:true,action:'defensetrainingstart'},
 {id:'abilities',n:4,icon:'✦',title:'Capacités des cartes',desc:'Reconnaître Blindage, Rapidité, Détection et comprendre quand elles agissent.',available:true,action:'abilitiestrainingstart'},
 {id:'technology',n:5,icon:'⚡',title:'Technologies et ressources',desc:'Comprendre la réserve d’énergie, payer une technologie, choisir sa cible et constater son effet.',available:true,action:'technologytrainingstart'},
 {id:'full-game',n:6,icon:'◎',title:'Partie complète',desc:'Cycle avancé: principale I → attaque → principale II → fin du tour → défense adverse → tour suivant.',available:true,action:'fullgametrainingstart',advanced:true}
];
function loadTrainingProgress(){
 let raw={...trainingProgressMemory};try{const parsed=JSON.parse(localStorage.getItem(TRAINING_PROGRESS_KEY)||'{}');if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))raw={...raw,...parsed}}catch{}
 const clean={};for(const m of TRAINING_MODULES){const v=raw[m.id];if(v==='started'||v==='completed')clean[m.id]=v}trainingProgressMemory=clean;return {...clean};
}
function trainingProgressStatus(id){return loadTrainingProgress()[id]||'unseen'}
function setTrainingProgress(id,status){
 if(!TRAINING_MODULES.some(m=>m.id===id)||!['started','completed'].includes(status))return;
 const progress=loadTrainingProgress(),rank={unseen:0,started:1,completed:2},current=progress[id]||'unseen';
 if(rank[status]<=rank[current])return;
 progress[id]=status;trainingProgressMemory={...progress};localStorage.setItem(TRAINING_PROGRESS_KEY,JSON.stringify(progress));
}
function trainingStatusLabel(status){return status==='completed'?'✓ Terminé':status==='started'?'◐ Commencé':'○ À découvrir'}
function trainingModuleButtonLabel(module,status){if(!module.available)return 'Bientôt';if(status==='completed')return 'Rejouer';if(status==='started')return 'Recommencer';return 'Démarrer'}
function launchTrainingModule(id){
 const module=TRAINING_MODULES.find(m=>m.id===id);if(!module)return;
 if(!module.available){toast('Ce tutoriel sera disponible dans une prochaine étape.');return}
 if(module.action==='trainingstart')return trainingStart();
 if(module.action==='attacktrainingstart')return attackTrainingStart();
 if(module.action==='defensetrainingstart')return defenseTrainingStart();
 if(module.action==='abilitiestrainingstart')return abilitiesTrainingStart();
 if(module.action==='technologytrainingstart')return technologyTrainingStart();
 if(module.action==='fullgametrainingstart')return fullGameTrainingStart();
}
function openTrainingHub(){
 const progress=loadTrainingProgress();
 const available=TRAINING_MODULES.filter(m=>m.available),completed=available.filter(m=>progress[m.id]==='completed').length;
 const recommended=available.find(m=>progress[m.id]!=='completed')||null;
 const nextPlanned=TRAINING_MODULES.find(m=>!m.available)||null;
 const recommendation=recommended
  ?`<div class="training-hub-recommend"><strong>Parcours recommandé</strong><p>${progress[recommended.id]==='started'?'Vous avez commencé ce module. Vous pouvez le relancer sans toucher à votre partie sauvegardée.':'Commencez par le prochain module conseillé; vous restez libre d’ouvrir directement un autre tutoriel disponible.'}</p><button type="button" class="btn gold training-hub-continue" data-act="trainingmodule" data-id="${recommended.id}">▶ ${progress[recommended.id]==='started'?'Reprendre depuis le début':'Continuer'} : ${escape(recommended.title)}</button></div>`
  :`<div class="training-hub-recommend"><strong>✓ Tutoriels disponibles terminés</strong><p>${nextPlanned?`Prochaine étape prévue : <b>${escape(nextPlanned.title)}</b>.`:'Tous les tutoriels sont terminés.'}</p></div>`;
 const cards=TRAINING_MODULES.map(m=>{
  const status=progress[m.id]||'unseen';
  return `<article class="training-hub-card" data-available="${m.available?'true':'false'}"><div class="training-hub-copy"><span class="training-hub-num" aria-hidden="true">${m.icon}</span><div><h2>${m.n}. ${escape(m.title)}${m.advanced?'· Avancé':''}</h2><p>${escape(m.desc)}</p><div class="training-hub-meta"><span class="training-hub-status" data-status="${status}">${trainingStatusLabel(status)}</span>${m.available?'':`<span class="training-hub-availability">En préparation</span>`}</div></div></div><button type="button" class="btn ${m.available?'':'sm'}" data-act="trainingmodule" data-id="${m.id}" ${m.available?'':'disabled aria-disabled="true"'}>${trainingModuleButtonLabel(m,status)}</button></article>`;
 }).join('');
 openPageModal(`<div class="training-hub" role="region" aria-labelledby="trainingHubTitle"><div class="training-hub-head"><div class="kicker">CENTRE D’APPRENTISSAGE</div><h1 id="trainingHubTitle">🎓 Tutoriel interactif</h1><p class="training-hub-lead">Des exercices courts et indépendants sur le vrai plateau. Votre partie habituelle reste préservée pendant les tutoriels.</p><div class="training-hub-progress"><span>${completed}/${available.length} tutoriels disponibles terminés</span><span>${TRAINING_MODULES.length} modules disponibles</span></div></div>${recommendation}<div class="training-hub-list" aria-label="Liste des tutoriels">${cards}</div><p class="training-hub-note">Les 6 modules sont indépendants : vous pouvez les lancer ou les rejouer dans l’ordre de votre choix. Le module 6 rassemble les phases déjà apprises dans un cycle complet.</p></div>`);
 const panel=modalPanel();if(panel){panel.classList.add('training-hub-modal');panel.setAttribute('aria-label','Centre des tutoriels interactifs')}
}

function openHome(){
  ux1MobileCancel();ux1Unpack();ux1UpdateToggle();
  hideTurnNotice();homeNavigation=true;buildingHome=true;
  const ongoing=!!game,finished=ongoing&&game.phase==='finished';
  const name=ongoing?FA[game.p.fid]?.short||game.p.fid:'',opp=ongoing?FA[game.a.fid]?.short||game.a.fid:'';
  const resume=ongoing&&!finished?`${escape(name)} contre ${escape(opp)} · Tour ${game.turn}`:'';
  const finishedNote=finished?`${escape(name)} contre ${escape(opp)} · Partie terminée`:'';
  const primaryAction=finished
   ?`<button type="button" class="home-resume home-new-primary" data-act="new"><span>⚔ Commencer une nouvelle partie<small>${finishedNote}</small></span><span aria-hidden="true">➜</span></button>`
   :ongoing
    ?`<button type="button" class="home-resume" data-act="resume"><span>▶ Continuer ma partie<small>${resume}</small></span><span aria-hidden="true">➜</span></button>`
    :`<button type="button" class="home-resume home-new-primary" data-act="new"><span>⚔ Commencer une nouvelle partie<small>Choisissez votre faction et votre adversaire</small></span><span aria-hidden="true">➜</span></button>`;
  openModal(`<div class="home-hero"><div class="home-kicker">CONQUÊTE DE L’ÉNERGIE</div><div class="home-title">TECHNO<span>LOGIE</span></div><div class="home-subtitle">Six civilisations, une conquête. Préparez votre stratégie, découvrez vos unités et prenez le commandement.</div><div class="home-pills"><span class="home-pill">◈ 6 factions</span><span class="home-pill">⚔ ${globalCollectionCounts().unit} unités</span><span class="home-pill">⌁ Hors ligne</span></div></div><div class="home-content">${primaryAction}<div class="home-caption">EXPLORER LE JEU</div><div class="home-menu"><button type="button" data-act="new" class="${finished?'home-menu-primary':''}"><span class="home-menu-ico">⚔</span><span><strong>Nouvelle partie</strong><small>${finished?'La partie précédente est terminée':'Sélectionner votre armée'}</small></span></button><button type="button" data-act="guide"><span class="home-menu-ico">📖</span><span><strong>Guide des factions</strong><small>Stratégies, difficultés, capacités</small></span></button><button type="button" data-act="codex"><span class="home-menu-ico">📚</span><span><strong>Encyclopédie</strong><small>${globalCollectionCounts().unit} unités + ${globalCollectionCounts().common} cartes communes</small></span></button><button type="button" data-act="builder"><span class="home-menu-ico">🛠</span><span><strong>Créer mon deck</strong><small>Composer une armée de ${DECK_SIZE} cartes</small></span></button><button type="button" data-act="backup"><span class="home-menu-ico">💾</span><span><strong>Sauvegardes</strong><small>Exporter et importer une partie</small></span></button><button type="button" data-act="discovery"><span class="home-menu-ico">🧭</span><span><strong>Découvrir le jeu</strong><small>Guide illustré en 6 étapes</small></span></button><button type="button" data-act="traininghub"><span class="home-menu-ico">🎓</span><span><strong>Tutoriel interactif</strong><small>Centre d’apprentissage · 6 modules disponibles</small></span></button><button type="button" data-act="rules"><span class="home-menu-ico">📜</span><span><strong>Règles complètes</strong><small>Manuel organisé par rubriques</small></span></button><button type="button" data-act="settings"><span class="home-menu-ico">⚙</span><span><strong>Réglages</strong><small>Apparence, confort, texte, contraste</small></span></button></div><p class="home-message">${finished?'La partie précédente est terminée. Lancez une nouvelle partie quand vous êtes prêt.':ongoing?'Votre partie actuelle est conservée lorsque vous consultez les menus. Seul le démarrage effectif d’une nouvelle partie la remplace.':'Aucune partie 45 cartes en cours dans ce navigateur. Choisissez votre faction ou ouvrez Sauvegardes pour importer un fichier. Si vous attendiez une progression, vérifiez votre navigateur et votre profil.'}</p></div><div class="home-info-tools" role="group" aria-label="Informations et outils"><div class="home-info-tools-heading">INFORMATIONS &amp; OUTILS</div><div class="home-info-tools-links"><button type="button" class="home-info-tools-link" data-act="unitcolors"><span aria-hidden="true">🎨</span><span>Couleurs des unités</span></button><span class="home-info-tools-separator" aria-hidden="true">·</span><button type="button" class="home-info-tools-link" data-act="quality"><span aria-hidden="true">🧪</span><span>Qualité &amp; développement</span></button></div></div><div class="home-footer"><span>🏆 ${saved.stats.win} victoires · ${saved.stats.loss} défaites</span><span>${GAME_VERSION_LABEL} · Charte artistique · Disponible sans connexion</span></div>`);
  const el=modalPanel();if(el){el.classList.add('home-modal');el.setAttribute('aria-label','Accueil TECHNOLOGIE');el.removeAttribute('aria-labelledby');} $('modal').dataset.kind='home';buildingHome=false;syncNavigationLayers();
}


/* TECHNOLOGIE : pedagogical help only. All examples are simulated and use original artwork. */
const TECH31_DISCOVERY=[
 {title:'Votre mission',icon:'◎',lede:'Faites tomber la base adverse à 0 PV.',copy:'Chaque base commence avec 20 PV. Si vous ne pouvez plus piocher, vous perdez aussi. Le reste s’apprend en jouant.'},
 {title:'Lire une carte',icon:'▣',lede:'Une carte vous indique son coût et ce qu’elle peut faire.',copy:'Le coût ⚡ indique l’énergie à dépenser. Les unités montrent leur attaque ⚔ et leur résistance ♥. Touchez « i » en partie pour consulter une fiche.'},
 {title:'Gérer son énergie',icon:'⚡',lede:'Votre énergie sert à jouer des cartes.',copy:'Au premier tour, votre capacité permanente est de 1 ⚡. Elle augmente de 1 au début de vos tours suivants, puis la réserve se recharge. L’énergie inutilisée ne s’accumule pas.'},
 {title:'Les phases du tour',icon:'↻',lede:'Un tour avance en quatre phases.',copy:'Vous jouez des cartes en phase principale I, déclarez vos attaques, puis pouvez encore jouer des cartes en phase principale II avant de terminer le tour.'},
 {title:'Passer à l’attaque',icon:'⚔',lede:'Vos unités prêtes peuvent attaquer.',copy:'Choisissez vos attaquants. Sauf Rapidité, une unité déployée ce tour ne peut pas attaquer. Les attaquants non bloqués infligent des dégâts à la base adverse.'},
 {title:'Bloquer et résoudre',icon:'🛡',lede:'Le défenseur protège sa base avec ses unités.',copy:'Affectez un ou plusieurs bloqueurs admissibles à un attaquant. Les dégâts sont simultanés. Certaines capacités, comme Vol et Furtivité, restreignent les blocages.'}
];
let tech31DiscoveryIndex=0;
function tech31Art(id){const card=C[id];return card?directArtwork(card):'';}
function tech31MiniCard(id,label=''){
 const c=C[id];if(!c)return '';
 const isUnit=c.kind==='unit';
 return `<figure class="tech31-mini-card"><div class="tech31-mini-art">${tech31Art(id)}</div><figcaption><strong>${escape(c.name)}</strong><small>⚡ ${c.cost}${isUnit?` · ⚔ ${c.atk} · ♥ ${c.hp}`:''}</small>${label?`<span>${escape(label)}</span>`:''}</figcaption></figure>`;
}
function tech31DiscoveryVisual(i){
 switch(i){
  case 0:return `<div class="tech31-visual-base"><span class="tech31-base-icon">♥ 20</span><strong>Votre base</strong></div><div class="tech31-scene-arrow" aria-hidden="true">⇢</div>${tech31MiniCard('h1','Votre unité')}<div class="tech31-scene-arrow" aria-hidden="true">⇢</div><div class="tech31-visual-base enemy"><span class="tech31-base-icon">♥ 20</span><strong>Base adverse</strong></div>`;
  case 1:return `<div class="tech31-anatomy">${tech31MiniCard('h1')}<div class="tech31-anatomy-labels"><span><b>⚡ 1</b> Coût de déploiement</span><span><b>⚔ 1</b> Force d’attaque</span><span><b>♥ 2</b> Résistance de l’unité</span><span><b>ⓘ</b> Fiche et capacités</span></div></div>`;
  case 2:return `<div class="tech31-energy-track"><div class="tech31-reserve"><small>Énergie disponible</small><strong>⚡ 2 / 2</strong></div><div class="tech31-scene-arrow" aria-hidden="true">− 2 ⚡ ⇢</div>${tech31MiniCard('t2')}<div class="tech31-reserve after"><small>Après utilisation</small><strong>⚡ 0 / 2</strong></div></div>`;
  case 3:return `<div class="tech31-phases"><span><b>1</b> Principale I</span><span class="tech31-phase-arrow">→</span><span><b>2</b> Attaque</span><span class="tech31-phase-arrow">→</span><span><b>3</b> Principale II</span><span class="tech31-phase-arrow">→</span><span><b>4</b> Fin de tour</span></div>`;
  case 4:return `${tech31MiniCard('h1','Attaquant prêt')}<div class="tech31-scene-arrow" aria-hidden="true">⚔ ⇢</div><div class="tech31-visual-base enemy"><span class="tech31-base-icon">♥ 20</span><strong>Base adverse</strong><small>Si l’attaque n’est pas bloquée</small></div>`;
  case 5:return `${tech31MiniCard('sp3','Attaquant adverse')}<div class="tech31-scene-arrow" aria-hidden="true">⇠ 🛡</div>${tech31MiniCard('h1','Bloqueur possible')}<div class="tech31-visual-base"><span class="tech31-base-icon">♥ 20</span><strong>Base protégée</strong></div>`;
  default:return '';
 }
}
function openDiscovery(index=0){
 tech31DiscoveryIndex=Math.max(0,Math.min(TECH31_DISCOVERY.length-1,Number(index)||0));
 const i=tech31DiscoveryIndex,t=TECH31_DISCOVERY[i];
 const nav=TECH31_DISCOVERY.map((step,j)=>`<button class="tech31-step ${j===i?'current':''}" type="button" data-act="discoverystep" data-i="${j}" aria-current="${j===i?'step':'false'}" aria-label="Étape ${j+1}: ${escape(step.title)}">${j+1}</button>`).join('');
 openPageModal(`<section class="tech31-discovery" aria-label="Guide illustré pour débutants"><div class="kicker">DÉCOUVRIR LE JEU · ${i+1} / ${TECH31_DISCOVERY.length}</div><h1>${t.icon} ${escape(t.title)}</h1><nav class="tech31-steps" aria-label="Étapes du guide">${nav}</nav><p class="tech31-lede">${escape(t.lede)}</p><div class="tech31-discovery-visual" role="group" aria-label="Illustration de l’étape ${i+1}">${tech31DiscoveryVisual(i)}</div><p class="tech31-discovery-copy">${escape(t.copy)}</p><p class="tech31-disclaimer">Illustrations et cartes du jeu. Exemple pédagogique simplifié, sans effet sur une partie enregistrée.</p><div class="home-tutorial-actions" data-footer-actions>${i?`<button class="btn" type="button" data-act="discoverystep" data-i="${i-1}">← Précédent</button>`:''}${i<TECH31_DISCOVERY.length-1?`<button class="btn gold" type="button" data-act="discoverystep" data-i="${i+1}">Suivant →</button>`:`<button class="btn gold" type="button" data-act="tutorial">🎓 Passer au tutoriel</button>`}<button type="button" class="btn" data-act="rules">Règles complètes</button></div></section>`);
 const panel=modalPanel();if(panel)panel.classList.add('tech31-discovery-modal');
 $('modal').dataset.kind='discovery';
}
/* An interactive scene that uses the actual game art. It does NOT call gameplay functions. */
function tech31PracticeVisual(i,done){
 const click=(id,desc)=>`<button type="button" class="tech31-practice-card" data-act="practiceact" ${done?'disabled':''} aria-label="${escape(desc)}">${tech31MiniCard(id)}</button>`;
 const pill=(title,val)=>`<span class="tech31-practice-value"><small>${title}</small><strong>${val}</strong></span>`;
 const arrow='<span class="tech31-scene-arrow" aria-hidden="true">⇢</span>';
 switch(i){
  case 0:return `<div class="tech31-practice-row">${pill('Réserve au début',done?'⚡ 1 / 1':'⚡ 1 / 1')}<button type="button" class="tech31-practice-energy" data-act="practiceact" ${done?'disabled':''}>⚡ Examiner<br>ma réserve</button>${tech31MiniCard('h1','Coût: 1 ⚡')}</div>`;
  case 1:return `<div class="tech31-practice-row">${pill('Énergie',done?'⚡ 0 / 1':'⚡ 1 / 1')}${click('h1','Déployer le Fantassin orbital')}${arrow}${pill('Terrain',done?'✓ Fantassin déployé':'Attente de déploiement')}</div>`;
  case 2:return `<div class="tech31-practice-row">${pill('Tour',2)}${click('h1','Déclarer le Fantassin orbital attaquant')}${arrow}${pill('Base adverse','♥ 20')}</div>`;
  case 3:return `<div class="tech31-practice-row">${tech31MiniCard('sp3','Attaquant adverse')}${arrow}${click('h1','Affecter le Fantassin orbital comme bloqueur')}${pill('Statut',done?'✓ Bloqueur affecté':'À défendre')}</div>`;
  case 4:return `<div class="tech31-practice-row">${pill('Énergie',done?'⚡ 0 / 2':'⚡ 2 / 2')}${click('t2','Utiliser Nano-réparation')}${arrow}${pill('Base alliée',done?'♥ 20':'♥ 16')}</div>`;
  default:return '';
 }
}

const HOME_TUTORIAL=[
 {title:'Lire son énergie',icon:'⚡',body:'Vous disposez d’une réserve d’énergie rechargée au début de chaque tour, avec une capacité maximale qui augmente de 1. Une carte coûte un certain nombre de ⚡.',tip:'Vérifiez l’énergie disponible avant de jouer une carte.'},
 {title:'Déployer une unité',icon:'▣',body:'Pendant la phase principale, vous pouvez payer le coût d’une unité pour la placer sur le terrain. Sauf Rapidité, elle ne peut normalement pas attaquer immédiatement.',tip:'Les cartes restent sur le terrain après leur déploiement.'},
 {title:'Déclarer une attaque',icon:'⚔',body:'Les unités prêtes peuvent être déclarées attaquantes. Le défenseur choisit ensuite comment bloquer. Les unités non bloquées peuvent infliger leurs dégâts à la base adverse.',tip:'Attaquer avec toutes les unités n’est pas toujours le meilleur choix.'},
 {title:'Choisir un bloqueur',icon:'🛡',body:'Lors de la défense, sélectionnez une unité alliée apte à bloquer une unité attaquante. Certaines capacités comme Vol, Anti-aérien, Furtivité et Détection influencent les blocages.',tip:'Un bloqueur peut éviter les dégâts à la base, mais les deux unités peuvent subir des dégâts.'},
 {title:'Utiliser une technologie',icon:'✚',body:'Les technologies déclenchent des effets: soins, bonus ou effets instantanés. Nano-réparation coûte 2 ⚡ et restaure jusqu’à 4 PV à la base ou 4 points de résistance à une unité.',tip:'Les technologies instantanées s’inscrivent dans une pile résolue du dernier effet annoncé au premier.'}
];
const PRACTICE_ACTIONS=[
 {scene:'<span class="practice-chip">⚡ Réserve 1 / 1</span><span class="practice-chip">Coût de la carte : 1 ⚡</span>',task:'Consultez votre réserve pour savoir ce que vous pouvez déployer.',button:'⚡ Examiner ma réserve',success:'Vous avez 1 énergie disponible: une carte coûtant 1 peut être jouée.'},
 {scene:'<span class="practice-chip">⚡ 1 / 1</span><span class="practice-chip practice-unit">▣ Fantassin orbital · coût 1</span>',task:'Déployez le Fantassin orbital sur le terrain.',button:'▣ Déployer le Fantassin orbital',success:'Le Fantassin orbital arrive sur le terrain et la réserve passe à 0 / 1.'},
 {scene:'<span class="practice-chip">TOUR 2</span><span class="practice-chip practice-unit">⚔ Fantassin orbital prêt</span><span class="practice-chip practice-opponent">Base adverse ♥ 20</span>',task:'Choisissez un attaquant prêt pour déclarer votre assaut.',button:'⚔ Déclarer l’attaque',success:'L’attaque est déclarée. Les bloqueurs seront déterminés avant les dégâts.'},
 {scene:'<span class="practice-chip practice-opponent">⚔ Ennemi en attaque</span><span class="practice-chip practice-unit">🛡 Défenseur disponible</span>',task:'Affectez votre unité défensive à l’attaquant adverse.',button:'🛡 Assigner le bloqueur',success:'Le bloqueur intercepte l’attaquant. Un blocage n’assure pas la survie des unités.'},
 {scene:'<span class="practice-chip">⚡ Réserve 2 / 2</span><span class="practice-chip practice-tech">✚ Nano-réparation · 2 ⚡</span><span class="practice-chip">Base alliée ♥ 16</span>',task:'Sélectionnez Nano-réparation pour restaurer des PV.',button:'✚ Utiliser Nano-réparation',success:'La base reçoit ses soins, sans dépasser son maximum de PV. En vraie partie, les cibles et les technologies instantanées peuvent compter.'}
];
let practiceStep=0,practicePassed=new Set();


/* — initiation sur le vrai plateau, étapes 1–3. */
let fieldTraining=null;
function trainingScroller(el){const wrap=el?.closest?.('.wrap');return wrap&&wrap.scrollHeight>wrap.clientHeight+1&&['auto','scroll'].includes(getComputedStyle(wrap).overflowY)?wrap:null}
function trainingScrollBy(el,delta){if(!delta)return;const sc=trainingScroller(el);if(sc)sc.scrollTop+=delta;else window.scrollBy({top:delta,behavior:'instant'})}
function trainingFitDelta(target,panelBottom){
  const safeTop=8,topLimit=Math.min(window.innerHeight*.48,Math.max(safeTop,panelBottom||0)+42);
  const navBox=document.querySelector('.quicknav')?.getBoundingClientRect();
  const bottomLimit=navBox&&navBox.height>0&&navBox.top>0?navBox.top-10:window.innerHeight-Math.max(64,Math.min(120,window.innerHeight*.14));
  const rect=target.getBoundingClientRect(),avail=Math.max(1,bottomLimit-topLimit);let delta=0;
  if(rect.height>avail){const minTop=Math.max(safeTop,panelBottom||0)+8;if(rect.top<minTop)delta=rect.top-minTop;else if(rect.bottom>bottomLimit)delta=rect.bottom-bottomLimit;}
  else if(rect.top<topLimit)delta=rect.top-topLimit;
  else if(rect.bottom>bottomLimit)delta=rect.bottom-bottomLimit;
  return {delta,topLimit,bottomLimit};
}
function trainingFocus(){
  document.querySelectorAll('.tech37c-focus').forEach(el=>el.classList.remove('tech37c-focus'));
  if(!fieldTraining||fieldTraining.step>=3)return;
  const n=fieldTraining.step;
  const selector=n===0?'#basesSection >.base-summary[data-act="base"]':n===1?'#energySection >.treasury:first-child': n===2&&ui.pick===0?'[data-act="playselected"]':'#handSection [data-act="hand"][data-i="0"]';
  const target=document.querySelector(selector);
  if(!target)return;
  target.classList.add('tech37c-focus');

  // Le panneau sticky reste visible en haut : réserver sa hauteur + l'indicateur « Touchez ici ».
  const panel=document.getElementById('tech37-training');
  const panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect ? Math.max(safeTop,panelRect.bottom) : 85;
  const firstFit=trainingFitDelta(target,panelBottom);
  const topLimit=firstFit.topLimit,bottomLimit=firstFit.bottomLimit;
  document.documentElement.style.setProperty('-tech37-training-offset',`${Math.ceil(topLimit)}px`);
  const settle=(round=0)=>{
    if(!fieldTraining||!target.isConnected)return;
    const p=document.getElementById('tech37-training')?.getBoundingClientRect();
    const fit=trainingFitDelta(target,p?Math.max(safeTop,p.bottom):0);
    if(Math.abs(fit.delta)>1&&round<5){trainingScrollBy(target,fit.delta);requestAnimationFrame(()=>settle(round+1));}
  };
  const r=target.getBoundingClientRect();
  if(r.top<topLimit||r.bottom>bottomLimit){
    target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
    requestAnimationFrame(()=>settle(0));
  }
}
function trainingPanel(){
  if(!fieldTraining)return;
  let panel=document.getElementById('tech37-training');
  if(!panel){panel=document.createElement('aside');panel.id='tech37-training';panel.setAttribute('role','region');panel.setAttribute('aria-label','Tutoriel sur le terrain');document.querySelector('#game')?.before(panel)}
  const steps=[
    ['Découvrir le terrain','Touchez votre base, en haut du plateau.'],
    ['Comprendre l’énergie','Touchez votre réserve d’énergie.'],
    ['Déployer une unité',ui.pick===0?'Appuyez sur « Poser » pour déployer le Fantassin orbital.':'Sélectionnez le Fantassin orbital indiqué dans votre main.']
  ];
  const n=fieldTraining.step,done=n>=3;
  if(done)setTrainingProgress('first-steps','completed');
  panel.innerHTML=`<div class="tech37-head"><strong>🎓 Tutoriel interactif · ${done?'Terminé':`Étape ${n+1}/3`}</strong><button type="button" data-act="${done?'trainingfinish':'trainingexit'}">${done?'Terminer':'Quitter'}</button></div><p>${done?'Bravo ! Vous avez découvert le terrain, vérifié votre énergie et déployé une véritable unité.':`<b>${steps[n][0]}</b> — ${steps[n][1]}`}</p><small>Partie temporaire : votre sauvegarde habituelle est préservée. ${done?'Vous pouvez quitter pour la retrouver.':'Les autres commandes sont suspendues pendant cet exercice.'}</small>`;
  document.body.dataset.trainingStep=done?'done':String(n);
  trainingFocus();
}
function trainingExit(){
  if(!fieldTraining)return;
  const old=fieldTraining;fieldTraining=null;
  document.body.removeAttribute('data-training-step');
  document.querySelectorAll('.tech37c-focus').forEach(el=>el.classList.remove('tech37c-focus'));
  document.getElementById('tech37-training')?.remove();
  game=old.game;ui=old.ui;chosen=old.chosen;
  show();openHome();openTrainingHub();
}
function trainingStart(){
  if(fieldTraining||fieldAttackTraining||fieldDefenseTraining||fieldAbilityTraining||fieldTechnologyTraining)return;
  setTrainingProgress('first-steps','started');
  const previous={game,ui,chosen,step:0};
  fieldTraining=previous;
  chosen='helios';
  openGame();
  hideTurnNotice();
  // Préparation reproductible : une unité réellement définie dans le catalogue et coûtant 1.
  const unitId=Object.keys(C).find(id=>C[id]?.kind==='unit'&&C[id]?.cost===1&&C[id]?.faction==='helios')
    ||Object.keys(C).find(id=>C[id]?.kind==='unit'&&C[id]?.cost===1);
  if(!unitId){trainingExit();toast('Aucune unité de coût 1 disponible pour cet exercice.');return}
  game.p.hand[0]=unitId;
  game.p.gold=1;game.p.goldMax=1;
  ui.pick=null;ui.multiPicks=[];
  show();trainingPanel();
}
document.addEventListener('click',function trainingCapture(e){
  const b=e.target.closest?.('[data-act]');
  if(b?.dataset.act==='trainingfinish'){e.preventDefault();e.stopImmediatePropagation();if(fieldTraining?.step>=3)trainingExit();return}
  if(b?.dataset.act==='trainingexit'){e.preventDefault();e.stopImmediatePropagation();trainingExit();return}
  if(b?.dataset.act==='trainingstart'){e.preventDefault();e.stopImmediatePropagation();trainingStart();return}
  if(!fieldTraining)return;
  const n=fieldTraining.step;
  if(n>=3){e.preventDefault();e.stopImmediatePropagation();return}
  if(n===0&&e.target.closest?.('#basesSection >.base-summary[data-act="base"]')){e.preventDefault();e.stopImmediatePropagation();fieldTraining.step=1;trainingPanel();return}
  if(n===1&&e.target.closest?.('#energySection >.treasury:first-child')){e.preventDefault();e.stopImmediatePropagation();fieldTraining.step=2;trainingPanel();return}
  if(n===2&&b?.dataset.act==='hand'&&Number(b.dataset.i)===0){setTimeout(()=>{if(fieldTraining&&fieldTraining.step===2)trainingPanel()},0);return;}
  if(n===2&&b?.dataset.act==='playselected'&&ui.pick===0){
    // L'action passe par le véritable moteur. On vérifie le résultat après exécution.
    const before=game.p.units.length;
    setTimeout(()=>{if(fieldTraining&&game.p.units.length>before){fieldTraining.step=3;trainingPanel()}},0);
    return;
  }
  e.preventDefault();e.stopImmediatePropagation();
  toast('Suivez d’abord la consigne du tutoriel.');
},true);

/* — Tutoriel interactif 2 : attaque sur le vrai plateau. Module autonome : il réutilise le moteur de combat réel, protège la partie sauvegardée et restaure la préférence de confirmation d'attaque à la sortie. */
let fieldAttackTraining=null;
function attackTrainingTarget(){
  if(!fieldAttackTraining)return null;
  const n=fieldAttackTraining.step;
  if(n===0)return document.querySelector('[data-act="combat"]');
  if(n===1)return document.querySelector(`[data-act="unit"][data-team="p"][data-uid="${fieldAttackTraining.attackerUid}"]`);
  if(n===2)return document.querySelector('[data-act="attack"]');
  if(n===3)return document.querySelector('#modal [data-act="confirmattack"]');
  if(n===4)return document.querySelector('[data-act="resolveReact"]');
  return null;
}
let attackTrainingCueFrame=0;
function attackTrainingClearFocus(){
  document.querySelectorAll('.tech37c-focus').forEach(el=>el.classList.remove('tech37c-focus'));
  document.querySelectorAll('.tech37c-focus-card').forEach(el=>{
    el.classList.remove('tech37c-focus-card');
    el.querySelector(':scope >.tech37-attack-focus-ring')?.remove();
  });
  document.getElementById('tech37-attack-cue')?.remove();
}
function attackTrainingPlaceCue(target){
  if(!fieldAttackTraining||fieldAttackTraining.step!==1||!target?.isConnected)return;
  let cue=document.getElementById('tech37-attack-cue');
  if(!cue){
    cue=document.createElement('span');cue.id='tech37-attack-cue';cue.textContent='Touchez ici ↓';cue.setAttribute('aria-hidden','true');
    document.body.appendChild(cue);
  }
  const r=target.getBoundingClientRect(),panel=document.getElementById('tech37-training');
  const panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):safeTop;
  const cr=cue.getBoundingClientRect();
  const left=Math.max(8,Math.min(window.innerWidth-cr.width-8,r.left+r.width/2-cr.width/2));
  const top=Math.max(panelBottom+6,r.top+10);
  cue.style.left=`${Math.round(left)}px`;cue.style.top=`${Math.round(top)}px`;
}
function attackTrainingScheduleCue(){
  if(attackTrainingCueFrame)return;
  attackTrainingCueFrame=requestAnimationFrame(()=>{
    attackTrainingCueFrame=0;
    if(!fieldAttackTraining||fieldAttackTraining.step!==1){document.getElementById('tech37-attack-cue')?.remove();return}
    const target=attackTrainingTarget();if(target?.classList.contains('tech37c-focus-card'))attackTrainingPlaceCue(target);
  });
}
window.addEventListener('resize',attackTrainingScheduleCue,{passive:true});
document.addEventListener('scroll',attackTrainingScheduleCue,true);
function attackTrainingFocus(){
  attackTrainingClearFocus();
  if(!fieldAttackTraining||fieldAttackTraining.step>=5)return;
  const target=attackTrainingTarget();
  if(!target)return;
  const cardTarget=fieldAttackTraining.step===1&&!!target.closest('.battlefield')&&target.matches('.terrain-card.attack-ready');
  if(cardTarget){
    target.classList.add('tech37c-focus-card');
    const ring=document.createElement('span');ring.className='tech37-attack-focus-ring';ring.setAttribute('aria-hidden','true');target.appendChild(ring);
  }else target.classList.add('tech37c-focus');
  const panel=document.getElementById('tech37-training');
  const panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect ? Math.max(safeTop,panelRect.bottom) : 85;
  const topLimit=Math.min(window.innerHeight*.48,panelBottom+42);
  const bottomLimit=window.innerHeight-Math.max(64,Math.min(120,window.innerHeight*.14));
  document.documentElement.style.setProperty('-tech37-training-offset',`${Math.ceil(topLimit)}px`);
  const wrap=target.closest('.wrap');
  const scroller=wrap&&wrap.scrollHeight>wrap.clientHeight+1&&getComputedStyle(wrap).overflowY!=='visible'?wrap:null;
  const scrollByDelta=delta=>{if(!delta)return;if(scroller)scroller.scrollTop+=delta;else window.scrollBy({top:delta,behavior:'instant'})};
  const settle=(round=0)=>{
    if(!fieldAttackTraining||!target.isConnected)return;
    const p=document.getElementById('tech37-training')?.getBoundingClientRect();
    const pBottom=p?Math.max(safeTop,p.bottom):safeTop;
    const curTop=Math.min(window.innerHeight*.48,pBottom+42);
    const curBottom=window.innerHeight-Math.max(64,Math.min(120,window.innerHeight*.14));
    const rect=target.getBoundingClientRect();
    let delta=0;
    if(rect.top<curTop)delta=rect.top-curTop;
    else if(rect.bottom>curBottom)delta=rect.bottom-curBottom;
    if(Math.abs(delta)>1&&round<5){scrollByDelta(delta);requestAnimationFrame(()=>settle(round+1));return;}
    if(cardTarget&&fieldAttackTraining.step===1)requestAnimationFrame(()=>attackTrainingPlaceCue(target));
  };
  const r=target.getBoundingClientRect();
  if(r.top<topLimit||r.bottom>bottomLimit){
    target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
    requestAnimationFrame(()=>settle(0));
  }else if(cardTarget)requestAnimationFrame(()=>attackTrainingPlaceCue(target));
}
function attackTrainingPanel(){
  if(!fieldAttackTraining)return;
  let panel=document.getElementById('tech37-training');
  if(!panel){
    panel=document.createElement('aside');panel.id='tech37-training';panel.setAttribute('role','region');
    panel.setAttribute('aria-label','Tutoriel interactif 2 Attaquer');document.querySelector('#game')?.before(panel);
  }
  const unitName=escape(fieldAttackTraining.unitName||'unité');
  const steps=[
    ['Entrer en phase d’attaque','Appuyez sur « Passer au combat ».'],
    ['Choisir un attaquant',`Touchez ${unitName} pour le déclarer attaquant.`],
    ['Valider l’assaut','Appuyez sur « Attaquer (1) ». Sans bloqueur, votre unité visera automatiquement la base adverse.'],
    ['Confirmer',`Vérifiez le récapitulatif puis appuyez sur « Confirmer ».`],
    ['Résoudre les dégâts','Aucun bloqueur ne s’interpose. Appuyez sur « Passer sans technologie » pour appliquer les dégâts à la base adverse.']
  ];
  const n=fieldAttackTraining.step,done=n>=5;
  if(done)setTrainingProgress('attack','completed');
  const damage=fieldAttackTraining.damageDealt||0;
  panel.innerHTML=`<div class="tech37-head"><strong>⚔ Tutoriel interactif 2 — Attaquer · ${done?'Terminé':`Étape ${n+1}/5`}</strong><button type="button" data-act="${done?'attacktrainingfinish':'attacktrainingexit'}">${done?'Terminer':'Quitter'}</button></div><p>${done?`Bravo ! Vous avez déclaré un attaquant, confirmé l’assaut et infligé <b>${damage}</b> dégât${damage>1?'s':''} à la base adverse.`:`<b>${steps[n][0]}</b> — ${steps[n][1]}`}</p><small>Partie temporaire : votre sauvegarde habituelle est préservée. ${done?'Vous pouvez quitter pour la retrouver.':'Les autres commandes sont suspendues pendant cet exercice.'}</small>`;
  document.body.dataset.trainingStep=done?'attack-done':`attack-${n}`;
  if(n===3){
    const option=$('modal')?.querySelector('.attack-confirm-option');if(option)option.style.display='none';
    const hint=$('modal')?.querySelector('.attack-dialog.hint');if(hint)hint.hidden=true;
  }
  requestAnimationFrame(attackTrainingFocus);
}
function attackTrainingExit(){
  if(!fieldAttackTraining)return;
  const old=fieldAttackTraining;fieldAttackTraining=null;
  document.body.removeAttribute('data-training-step');
  attackTrainingClearFocus();
  document.getElementById('tech37-training')?.remove();
  hideModal();
  game=old.game;ui=old.ui;chosen=old.chosen;
  show();openHome();openTrainingHub();
}
function attackTrainingStart(){
  if(fieldAttackTraining||fieldTraining||fieldDefenseTraining||fieldAbilityTraining)return;
  setTrainingProgress('attack','started');
  const previous={game,ui,chosen,step:0,attackerUid:null,unitName:'',enemyHpBefore:20,damageDealt:0};
  fieldAttackTraining=previous;
  chosen='helios';
  openGame();hideTurnNotice();hideModal();
  const unitId=Object.keys(C).find(id=>C[id]?.kind==='unit'&&C[id]?.cost===1&&C[id]?.faction==='helios')
    ||Object.keys(C).find(id=>C[id]?.kind==='unit'&&C[id]?.cost===1);
  if(!unitId){attackTrainingExit();toast('Aucune unité adaptée disponible pour cet exercice.');return}
  // Situation reproductible : une unité déjà présente depuis un tour, aucun défenseur ni réaction adverse.
  game.p.units=[];game.p.hand=[];game.a.units=[];game.a.hand=[];game.a.gold=0;game.a.goldMax=Math.max(0,game.a.goldMax||0);
  game.p.turns=Math.max(2,game.p.turns||0);game.phase='main1';game.reaction=null;game.stack=[];game.emptyAttackConfirmed=false;
  const attacker=mkUnit(unitId,game.p);attacker.entered=Math.max(0,game.p.turns-1);attacker.exhaust=false;
  game.p.units.push(attacker);game.p.gold=0;game.p.goldMax=Math.max(1,game.p.goldMax||1);
  ui.pick=null;ui.cardReady=false;ui.multiPicks=[];ui.attackers=[];ui.blockUnit=null;ui.blocks={};ui.blockHistory=[];ui.unitPick=null;
  previous.attackerUid=attacker.uid;previous.unitName=C[unitId]?.name||'unité';previous.enemyHpBefore=game.a.hp;
  show();attackTrainingPanel();
}
document.addEventListener('click',function attackTrainingCapture(e){
  const b=e.target.closest?.('[data-act]');
  if(b?.dataset.act==='attacktrainingstart'){e.preventDefault();e.stopImmediatePropagation();attackTrainingStart();return}
  if(b?.dataset.act==='attacktrainingfinish'){e.preventDefault();e.stopImmediatePropagation();if(fieldAttackTraining?.step>=5)attackTrainingExit();return}
  if(b?.dataset.act==='attacktrainingexit'){e.preventDefault();e.stopImmediatePropagation();attackTrainingExit();return}
  if(!fieldAttackTraining)return;
  const n=fieldAttackTraining.step;
  if(n>=5){e.preventDefault();e.stopImmediatePropagation();return}
  if(n===0&&b?.dataset.act==='combat'){
    setTimeout(()=>{if(fieldAttackTraining&&game.phase==='select_attack'){fieldAttackTraining.step=1;attackTrainingPanel()}},0);return;
  }
  if(n===1&&b?.dataset.act==='unit'&&b.dataset.team==='p'&&Number(b.dataset.uid)===fieldAttackTraining.attackerUid){
    setTimeout(()=>{if(fieldAttackTraining&&ui.attackers.includes(fieldAttackTraining.attackerUid)){fieldAttackTraining.step=2;attackTrainingPanel()}},0);return;
  }
  if(n===2&&b?.dataset.act==='attack'){
    e.preventDefault();e.stopImmediatePropagation();askAttackConfirmation(true);
    setTimeout(()=>{if(fieldAttackTraining&&$('modal')?.dataset.kind==='attackConfirm'){fieldAttackTraining.step=3;attackTrainingPanel()}},0);return;
  }
  if(n===3&&b?.dataset.act==='confirmattack'){
    setTimeout(()=>{if(fieldAttackTraining&&game.phase==='reaction'){fieldAttackTraining.step=4;attackTrainingPanel()}},0);return;
  }
  if(n===4&&b?.dataset.act==='resolveReact'){
    const before=game.a.hp;
    setTimeout(()=>{
      if(fieldAttackTraining&&game.phase==='main2'&&game.a.hp<before){
        fieldAttackTraining.damageDealt=Math.max(0,fieldAttackTraining.enemyHpBefore-game.a.hp);
        fieldAttackTraining.step=5;attackTrainingPanel();
      }
    },0);return;
  }
  e.preventDefault();e.stopImmediatePropagation();
  toast('Suivez d’abord la consigne du tutoriel.');
},true);

/* — Tutoriel interactif 3 : défense sur le vrai plateau. Situation reproductible : un attaquant adverse, un défenseur allié, aucune réaction en main. Le moteur réel gère l'attribution du blocage, la confirmation et la résolution du combat. */
let fieldDefenseTraining=null;
function defenseTrainingTarget(){
  if(!fieldDefenseTraining)return null;
  const n=fieldDefenseTraining.step;
  if(n===0)return document.querySelector(`[data-act="unit"][data-team="p"][data-uid="${fieldDefenseTraining.defenderUid}"]`);
  if(n===1)return document.querySelector(`[data-act="unit"][data-team="a"][data-uid="${fieldDefenseTraining.attackerUid}"]`);
  if(n===2)return document.querySelector('[data-act="resolve"]');
  if(n===3)return document.querySelector('#modal [data-act="confirmdefense"]');
  if(n===4)return document.querySelector('[data-act="resolveReact"]');
  return null;
}
let defenseTrainingCueFrame=0;
function defenseTrainingClearFocus(){
  document.querySelectorAll('.tech37c-focus').forEach(el=>el.classList.remove('tech37c-focus'));
  document.querySelectorAll('.tech37-defense-focus-card').forEach(el=>{
    el.classList.remove('tech37-defense-focus-card');
    el.querySelector(':scope >.tech37-defense-focus-ring')?.remove();
  });
  document.getElementById('tech37-defense-cue')?.remove();
}
function defenseTrainingPlaceCue(target){
  if(!fieldDefenseTraining||![0,1].includes(fieldDefenseTraining.step)||!target?.isConnected)return;
  let cue=document.getElementById('tech37-defense-cue');
  if(!cue){
    cue=document.createElement('span');cue.id='tech37-defense-cue';cue.textContent='Touchez ici ↓';cue.setAttribute('aria-hidden','true');
    document.body.appendChild(cue);
  }
  const r=target.getBoundingClientRect(),panel=document.getElementById('tech37-training');
  const panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):safeTop;
  const cr=cue.getBoundingClientRect();
  const left=Math.max(8,Math.min(window.innerWidth-cr.width-8,r.left+r.width/2-cr.width/2));
  const top=Math.max(panelBottom+6,r.top+10);
  cue.style.left=`${Math.round(left)}px`;cue.style.top=`${Math.round(top)}px`;
}
function defenseTrainingScheduleCue(){
  if(defenseTrainingCueFrame)return;
  defenseTrainingCueFrame=requestAnimationFrame(()=>{
    defenseTrainingCueFrame=0;
    if(!fieldDefenseTraining||![0,1].includes(fieldDefenseTraining.step)){document.getElementById('tech37-defense-cue')?.remove();return}
    const target=defenseTrainingTarget();if(target?.classList.contains('tech37-defense-focus-card'))defenseTrainingPlaceCue(target);
  });
}
window.addEventListener('resize',defenseTrainingScheduleCue,{passive:true});
document.addEventListener('scroll',defenseTrainingScheduleCue,true);
function defenseTrainingFocus(){
  defenseTrainingClearFocus();
  if(!fieldDefenseTraining||fieldDefenseTraining.step>=5)return;
  const target=defenseTrainingTarget();
  if(!target)return;
  const cardTarget=fieldDefenseTraining.step<=1&&!!target.closest('.battlefield')&&target.matches('.terrain-card');
  if(cardTarget){
    target.classList.add('tech37-defense-focus-card');
    const ring=document.createElement('span');ring.className='tech37-defense-focus-ring';ring.setAttribute('aria-hidden','true');target.appendChild(ring);
  }else target.classList.add('tech37c-focus');
  const panel=document.getElementById('tech37-training');
  const panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):85;
  const topLimit=Math.min(window.innerHeight*.48,panelBottom+42);
  const navTop=document.querySelector('.quicknav')?.getBoundingClientRect().top;
  const bottomLimit=Number.isFinite(navTop)?navTop-10:window.innerHeight-Math.max(64,Math.min(120,window.innerHeight*.14));
  document.documentElement.style.setProperty('-tech37-training-offset',`${Math.ceil(topLimit)}px`);
  const settle=(round=0)=>{
    if(!fieldDefenseTraining||!target.isConnected)return;
    const p=document.getElementById('tech37-training')?.getBoundingClientRect();
    const fit=trainingFitDelta(target,p?Math.max(safeTop,p.bottom):0);
    if(Math.abs(fit.delta)>1&&round<5){
      trainingScrollBy(target,fit.delta);
      requestAnimationFrame(()=>settle(round+1));
      return;
    }
    if(cardTarget)requestAnimationFrame(()=>defenseTrainingPlaceCue(target));
  };
  const r=target.getBoundingClientRect();
  if(r.top<topLimit||r.bottom>bottomLimit){
    target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
    requestAnimationFrame(()=>settle(0));
  }else settle(0);
}
function defenseTrainingPanel(){
  if(!fieldDefenseTraining)return;
  let panel=document.getElementById('tech37-training');
  if(!panel){
    panel=document.createElement('aside');panel.id='tech37-training';panel.setAttribute('role','region');
    panel.setAttribute('aria-label','Tutoriel interactif 3 Se défendre');document.querySelector('#game')?.before(panel);
  }
  const defenderName=escape(fieldDefenseTraining.defenderName||'votre unité');
  const attackerName=escape(fieldDefenseTraining.attackerName||'l’attaquant adverse');
  const steps=[
    ['Choisir un défenseur',`Touchez ${defenderName}. Il deviendra l’unité prête à bloquer.`],
    ['Attribuer le blocage',`Touchez ${attackerName}. Votre défenseur interceptera cet attaquant.`],
    ['Valider les blocages','Appuyez sur « Valider votre défense ». En cas d’erreur, « Annuler la dernière attribution » permet de revenir en arrière.'],
    ['Confirmer',`Vérifiez le récapitulatif: 1 attaquant, 1 bloqué, 0 vers la base, puis appuyez sur « Confirmer ».`],
    ['Résoudre le combat','Appuyez sur « Passer sans technologie » pour appliquer le combat entre les deux unités.']
  ];
  const n=fieldDefenseTraining.step,done=n>=5;
  if(done)setTrainingProgress('defense','completed');
  const baseDamage=fieldDefenseTraining.baseDamage||0;
  panel.innerHTML=`<div class="tech37-head"><strong>🛡 Tutoriel interactif 3 — Se défendre · ${done?'Terminé':`Étape ${n+1}/5`}</strong><button type="button" data-act="${done?'defensetrainingfinish':'defensetrainingexit'}">${done?'Terminer':'Quitter'}</button></div><p>${done?`Bravo ! Vous avez attribué un bloqueur et protégé votre base : <b>${baseDamage}</b> dégât${baseDamage>1?'s':''} reçu${baseDamage>1?'s':''} par la base.`:`<b>${steps[n][0]}</b> — ${steps[n][1]}`}</p><small>Partie temporaire : votre sauvegarde habituelle est préservée. ${done?'Vous pouvez quitter pour la retrouver.':'Les autres commandes sont suspendues pendant cet exercice.'}</small>`;
  document.body.dataset.trainingStep=done?'defense-done':`defense-${n}`;
  if(n===3){
    const option=$('modal')?.querySelector('.attack-confirm-option');if(option)option.style.display='none';
    const hint=$('modal')?.querySelector('.attack-dialog.hint');if(hint)hint.hidden=true;
  }
  requestAnimationFrame(defenseTrainingFocus);
  if(n===0)setTimeout(()=>{if(fieldDefenseTraining?.step===0)defenseTrainingFocus()},650);
}
function defenseTrainingExit(){
  if(!fieldDefenseTraining)return;
  const old=fieldDefenseTraining;fieldDefenseTraining=null;
  document.body.removeAttribute('data-training-step');
  defenseTrainingClearFocus();
  document.getElementById('tech37-training')?.remove();
  hideModal();
  game=old.game;ui=old.ui;chosen=old.chosen;
  show();openHome();openTrainingHub();
}
function defenseTrainingStart(){
  if(fieldDefenseTraining||fieldTraining||fieldAttackTraining||fieldAbilityTraining)return;
  setTrainingProgress('defense','started');
  const previous={game,ui,chosen,step:0,defenderUid:null,attackerUid:null,defenderName:'',attackerName:'',baseHpBefore:20,baseDamage:0};
  fieldDefenseTraining=previous;
  chosen='helios';
  openGame();hideTurnNotice();hideModal();
  const defenderId=C.h1?.kind==='unit'?'h1':Object.keys(C).find(id=>C[id]?.kind==='unit'&&!C[id]?.ability?.includes('flying'));
  const attackerId=C.n1?.kind==='unit'?'n1':Object.keys(C).find(id=>C[id]?.kind==='unit'&&!C[id]?.ability?.includes('flying')&&!C[id]?.ability?.includes('stealth'));
  if(!defenderId||!attackerId){defenseTrainingExit();toast('Aucune paire d’unités adaptée disponible pour cet exercice.');return}
  // Situation contrôlée : un défenseur allié, un attaquant adverse, aucune réaction disponible.
  game.p.fid='helios';game.a.fid='nyx';
  game.p.units=[];game.a.units=[];game.p.hand=[];game.a.hand=[];game.p.mods=[];game.a.mods=[];
  game.p.hp=20;game.a.hp=20;game.p.shield=0;game.a.shield=0;
  game.p.gold=0;game.a.gold=0;game.p.goldMax=Math.max(1,game.p.goldMax||1);game.a.goldMax=Math.max(1,game.a.goldMax||1);
  game.p.turns=Math.max(2,game.p.turns||0);game.a.turns=Math.max(2,game.a.turns||0);
  const defender=mkUnit(defenderId,game.p);defender.entered=Math.max(0,game.p.turns-1);defender.exhaust=false;
  const attacker=mkUnit(attackerId,game.a);attacker.entered=Math.max(0,game.a.turns-1);attacker.exhaust=false;
  game.p.units.push(defender);game.a.units.push(attacker);
  game.phase='block';game.aiStage='defense';game.pendingAttack=[attacker.uid];game.reaction=null;game.stack=[];game.emptyAttackConfirmed=false;
  ui.pick=null;ui.cardReady=false;ui.multiPicks=[];ui.attackers=[];ui.blockUnit=null;ui.blocks={};ui.blockHistory=[];ui.unitPick=null;
  previous.defenderUid=defender.uid;previous.attackerUid=attacker.uid;
  previous.defenderName=C[defenderId]?.name||'votre unité';previous.attackerName=C[attackerId]?.name||'l’attaquant adverse';previous.baseHpBefore=game.p.hp;
  show();defenseTrainingPanel();
}
document.addEventListener('click',function defenseTrainingCapture(e){
  const b=e.target.closest?.('[data-act]');
  if(b?.dataset.act==='defensetrainingstart'){e.preventDefault();e.stopImmediatePropagation();defenseTrainingStart();return}
  if(b?.dataset.act==='defensetrainingfinish'){e.preventDefault();e.stopImmediatePropagation();if(fieldDefenseTraining?.step>=5)defenseTrainingExit();return}
  if(b?.dataset.act==='defensetrainingexit'){e.preventDefault();e.stopImmediatePropagation();defenseTrainingExit();return}
  if(!fieldDefenseTraining)return;
  const n=fieldDefenseTraining.step;
  if(n>=5){e.preventDefault();e.stopImmediatePropagation();return}
  if(n===0&&b?.dataset.act==='unit'&&b.dataset.team==='p'&&Number(b.dataset.uid)===fieldDefenseTraining.defenderUid){
    setTimeout(()=>{if(fieldDefenseTraining&&ui.blockUnit===fieldDefenseTraining.defenderUid){clearTimeout(toast.time);$('toast')?.classList.add('hidden');fieldDefenseTraining.step=1;defenseTrainingPanel()}},0);return;
  }
  if(n===1&&b?.dataset.act==='unit'&&b.dataset.team==='a'&&Number(b.dataset.uid)===fieldDefenseTraining.attackerUid){
    setTimeout(()=>{if(fieldDefenseTraining&&(ui.blocks?.[fieldDefenseTraining.attackerUid]||[]).includes(fieldDefenseTraining.defenderUid)){fieldDefenseTraining.step=2;defenseTrainingPanel()}},0);return;
  }
  if(n===2&&b?.dataset.act==='undoblock'){
    setTimeout(()=>{if(fieldDefenseTraining&&!(ui.blocks?.[fieldDefenseTraining.attackerUid]||[]).includes(fieldDefenseTraining.defenderUid)){fieldDefenseTraining.step=0;defenseTrainingPanel()}},0);return;
  }
  if(n===2&&b?.dataset.act==='resolve'){
    e.preventDefault();e.stopImmediatePropagation();askDefenseConfirmation(true);
    setTimeout(()=>{if(fieldDefenseTraining&&$('modal')?.dataset.kind==='defenseConfirm'){fieldDefenseTraining.step=3;defenseTrainingPanel()}},0);return;
  }
  if(n===3&&b?.dataset.act==='canceldefense'){
    setTimeout(()=>{if(fieldDefenseTraining){fieldDefenseTraining.step=2;defenseTrainingPanel()}},0);return;
  }
  if(n===3&&b?.dataset.act==='confirmdefense'){
    setTimeout(()=>{if(fieldDefenseTraining&&game.phase==='reaction'&&game.reaction?.after==='ai_combat'){fieldDefenseTraining.step=4;defenseTrainingPanel()}},0);return;
  }
  if(n===4&&b?.dataset.act==='resolveReact'){
    setTimeout(()=>{
      if(fieldDefenseTraining&&game.phase==='main1'){
        fieldDefenseTraining.baseDamage=Math.max(0,fieldDefenseTraining.baseHpBefore-game.p.hp);
        fieldDefenseTraining.step=5;defenseTrainingPanel();
      }
    },0);return;
  }
  e.preventDefault();e.stopImmediatePropagation();
  toast('Suivez d’abord la consigne du tutoriel.');
},true);


/* — Tutoriel interactif 4 : Capacités des cartes. Objectif pédagogique limité : apprendre à reconnaître un badge de capacité, l'ouvrir et lire sa règle exacte. Les descriptions centrales existantes ne sont ni copiées ni modifiées : la fenêtre standard showAbilityInfo() reste la source. */
let fieldAbilityTraining=null;
const ABILITY_TRAINING_STEPS=[
 {ability:'haste',cardId:'s12',cardName:'Pilote neuronal',label:'Rapidité'},
 {ability:'armor',cardId:'s2',cardName:'Garde Photonique',label:'Blindage'},
 {ability:'detect',cardId:'s11',cardName:'Technicien quantique',label:'Détection'}
];
function abilitiesTrainingCurrent(){return fieldAbilityTraining ? ABILITY_TRAINING_STEPS[fieldAbilityTraining.step]||null : null}
function abilitiesTrainingControl(step=abilitiesTrainingCurrent()){
 if(!step)return null;
 return [...document.querySelectorAll('.hand-slot > button.card-ability-control[data-act="abilityinfo"]')]
  .find(btn=>btn.dataset.ability===step.ability)||null;
}
function abilitiesTrainingMarker(step=abilitiesTrainingCurrent()){
 const control=abilitiesTrainingControl(step),slot=control?.closest('.hand-slot');if(!slot)return null;
 return slot.classList.contains('ux1c-abilities')?control:[...slot.querySelectorAll('[data-ability-marker]')].find(x=>x.dataset.abilityMarker===step.ability)||null;
}
let abilitiesTrainingCueFrame=0;
function abilitiesTrainingClearFocus(){
 document.querySelectorAll('.tech37c-focus').forEach(el=>el.classList.remove('tech37c-focus'));
 document.querySelectorAll('.tech37-ability-control-focus').forEach(el=>el.classList.remove('tech37-ability-control-focus'));
 document.getElementById('tech37-ability-cue')?.remove();
}
function abilitiesTrainingPlaceCue(control){
 if(!fieldAbilityTraining||fieldAbilityTraining.step>=ABILITY_TRAINING_STEPS.length||fieldAbilityTraining.awaitingClose||!control?.isConnected)return;
 let cue=document.getElementById('tech37-ability-cue');
 if(!cue){cue=document.createElement('span');cue.id='tech37-ability-cue';cue.textContent='Touchez ici ↓';cue.setAttribute('aria-hidden','true');document.body.appendChild(cue)}
 const r=control.getBoundingClientRect(),panel=document.getElementById('tech37-training'),panelRect=panel?.getBoundingClientRect();
 const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
 const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):safeTop;
 const cr=cue.getBoundingClientRect();
 let left=Math.max(8,Math.min(window.innerWidth-cr.width-8,r.left+r.width/2-cr.width/2));
 let top=r.top+(r.height-cr.height)/2;
 const rightLeft=r.right+8,leftLeft=r.left-8-cr.width;
 if(rightLeft+cr.width<=window.innerWidth-8)left=rightLeft;
 else if(leftLeft>=8)left=leftLeft;
 else top=Math.max(panelBottom+6,r.top-cr.height-7);
 top=Math.max(panelBottom+6,Math.min(window.innerHeight-cr.height-8,top));
 cue.style.left=`${Math.round(left)}px`;cue.style.top=`${Math.round(top)}px`;
}
function abilitiesTrainingScheduleCue(){
 if(abilitiesTrainingCueFrame)return;
 abilitiesTrainingCueFrame=requestAnimationFrame(()=>{
   abilitiesTrainingCueFrame=0;
   if(!fieldAbilityTraining||fieldAbilityTraining.step>=ABILITY_TRAINING_STEPS.length||fieldAbilityTraining.awaitingClose){document.getElementById('tech37-ability-cue')?.remove();return}
   const control=abilitiesTrainingControl();if(control?.classList.contains('tech37-ability-control-focus'))abilitiesTrainingPlaceCue(control);
 });
}
window.addEventListener('resize',abilitiesTrainingScheduleCue,{passive:true});
document.addEventListener('scroll',abilitiesTrainingScheduleCue,true);
function abilitiesTrainingFocus(){
 abilitiesTrainingClearFocus();
 if(!fieldAbilityTraining||fieldAbilityTraining.step>=ABILITY_TRAINING_STEPS.length||fieldAbilityTraining.awaitingClose)return;
 const control=abilitiesTrainingControl(),marker=abilitiesTrainingMarker();if(!control||!marker)return;
 const panel=document.getElementById('tech37-training'),panelRect=panel?.getBoundingClientRect();
 const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
 const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):85;
 const topLimit=Math.min(window.innerHeight*.48,panelBottom+42);
 const bottomLimit=window.innerHeight-Math.max(64,Math.min(120,window.innerHeight*.14));
 document.documentElement.style.setProperty('-tech37-training-offset',`${Math.ceil(topLimit)}px`);
 if(control.closest('.ux1c-abilities')){const sc=control.closest('.creatures,#handSection'),sr=sc?.getBoundingClientRect(),initial=control.getBoundingClientRect();if(sr&&(initial.left<sr.left+2||initial.right>sr.right-2))control.closest('.hand-slot').scrollIntoView({block:'nearest',inline:'start',behavior:'instant'});const wrap=control.closest('.wrap'),wr=wrap?.getBoundingClientRect(),low=panelBottom+8,high=Math.min(window.innerHeight-8,wr?.bottom||window.innerHeight)-8;const cr=control.getBoundingClientRect();if(cr.top<low||cr.bottom>high){const delta=cr.top+cr.height/2-(low+high)/2;if(wrap&&wrap.scrollHeight>wrap.clientHeight+1&&['auto','scroll'].includes(getComputedStyle(wrap).overflowY))wrap.scrollBy({top:delta,behavior:'instant'});else window.scrollBy({top:delta,behavior:'instant'});}control.classList.add('tech37-ability-control-focus');requestAnimationFrame(()=>abilitiesTrainingPlaceCue(control));return;}
 const slot=marker.closest('.hand-slot')||marker,r=slot.getBoundingClientRect();
 if(r.top<topLimit||r.bottom>bottomLimit||r.left<8||r.right>window.innerWidth-8){
   marker.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
   const after=marker.getBoundingClientRect();
   if(after.top<topLimit){trainingScrollBy(marker,after.top-topLimit);}
   else if(after.bottom>bottomLimit){trainingScrollBy(marker,after.bottom-bottomLimit);}
 }
 control.classList.add('tech37-ability-control-focus');
 requestAnimationFrame(()=>abilitiesTrainingPlaceCue(control));
}
function abilitiesTrainingPanel(){
 if(!fieldAbilityTraining)return;
 let panel=document.getElementById('tech37-training');
 if(!panel){panel=document.createElement('aside');panel.id='tech37-training';panel.setAttribute('role','region');panel.setAttribute('aria-label','Tutoriel interactif 4 Capacités des cartes');document.querySelector('#game')?.before(panel)}
 const n=fieldAbilityTraining.step,done=n>=ABILITY_TRAINING_STEPS.length,step=ABILITY_TRAINING_STEPS[n];
 if(done)setTrainingProgress('abilities','completed');
 const text=done
  ?'Bravo ! Vous savez maintenant repérer une capacité et ouvrir sa règle exacte. Les autres capacités se consultent de la même façon.'
  :`<b>${escape(step.label)}</b> — Touchez le bouton « ${escape(step.label)} » sous la carte ${escape(step.cardName)}, lisez sa règle puis appuyez sur « Reprendre le combat ».`;
 panel.innerHTML=`<div class="tech37-head"><strong>✦ Tutoriel interactif 4 — Capacités des cartes · ${done?'Terminé':`Étape ${n+1}/${ABILITY_TRAINING_STEPS.length}`}</strong><button type="button" data-act="${done?'abilitiestrainingfinish':'abilitiestrainingexit'}">${done?'Terminer':'Quitter'}</button></div><p>${text}</p><small>Partie temporaire : votre sauvegarde habituelle est préservée. ${done?'Vous pouvez quitter pour la retrouver.':'Les descriptions affichées sont celles du jeu et ne sont pas modifiées par ce tutoriel.'}</small>`;
 document.body.dataset.trainingStep=done?'abilities-done':`abilities-${n}`;
 requestAnimationFrame(abilitiesTrainingFocus);
}
function abilitiesTrainingExit(){
 if(!fieldAbilityTraining)return;
 const old=fieldAbilityTraining;fieldAbilityTraining=null;
 document.body.removeAttribute('data-training-step');document.documentElement.style.removeProperty('-tech37-training-offset');
 abilitiesTrainingClearFocus();document.getElementById('tech37-training')?.remove();hideModal();
 game=old.game;ui=old.ui;chosen=old.chosen;show();openHome();openTrainingHub();
}
function abilitiesTrainingStart(){
 if(fieldTraining||fieldAttackTraining||fieldDefenseTraining||fieldAbilityTraining||fieldTechnologyTraining)return;
 const missing=ABILITY_TRAINING_STEPS.find(x=>!C[x.cardId]||!String(C[x.cardId].ability||'').split(',').includes(x.ability));
 if(missing){toast('Une carte pédagogique requise pour ce tutoriel est indisponible.');return}
 setTrainingProgress('abilities','started');
 fieldAbilityTraining={game,ui,chosen,step:0,awaitingClose:false};
 chosen='synode';openGame();hideTurnNotice();hideModal();
 game.p.fid='synode';game.a.fid='nyx';game.p.hand=ABILITY_TRAINING_STEPS.map(x=>x.cardId);game.a.hand=[];
 game.p.units=[];game.a.units=[];game.p.mods=[];game.a.mods=[];game.phase='main1';game.reaction=null;game.stack=[];
 game.p.gold=6;game.p.goldMax=6;game.a.gold=0;game.a.goldMax=Math.max(1,game.a.goldMax||1);
 ui.pick=null;ui.cardReady=false;ui.multiPicks=[];ui.attackers=[];ui.blockUnit=null;ui.blocks={};ui.blockHistory=[];ui.unitPick=null;
 show();abilitiesTrainingPanel();
}
document.addEventListener('click',function abilitiesTrainingCapture(e){
 const b=e.target.closest?.('[data-act]');
 if(b?.dataset.act==='abilitiestrainingstart'){e.preventDefault();e.stopImmediatePropagation();abilitiesTrainingStart();return}
 if(b?.dataset.act==='abilitiestrainingfinish'){e.preventDefault();e.stopImmediatePropagation();if(fieldAbilityTraining?.step>=ABILITY_TRAINING_STEPS.length)abilitiesTrainingExit();return}
 if(b?.dataset.act==='abilitiestrainingexit'){e.preventDefault();e.stopImmediatePropagation();abilitiesTrainingExit();return}
 if(!fieldAbilityTraining)return;
 if(fieldAbilityTraining.step>=ABILITY_TRAINING_STEPS.length){e.preventDefault();e.stopImmediatePropagation();return}
 const step=abilitiesTrainingCurrent();
 if(b?.dataset.act==='abilityinfo'&&b.dataset.ability===step?.ability){
   fieldAbilityTraining.awaitingClose=true;abilitiesTrainingClearFocus();
   // Laisser le gestionnaire standard ouvrir la fenêtre showAbilityInfo() avec la description centrale inchangée.
   return;
 }
 if(b?.dataset.act==='close'&&fieldAbilityTraining.awaitingClose&&$('modal')?.dataset.kind==='abilityInfo'){
   e.preventDefault();e.stopImmediatePropagation();const keyboardActivation=e.detail===0;fieldAbilityTraining.awaitingClose=false;hideModal();fieldAbilityTraining.step+=1;abilitiesTrainingPanel();if(keyboardActivation)requestAnimationFrame(()=>{const next=abilitiesTrainingControl()||document.querySelector('[data-act=abilitiestrainingfinish]');if(next)ux1cFocus(next)});return;
 }
 e.preventDefault();e.stopImmediatePropagation();toast('Touchez d’abord la capacité indiquée par le tutoriel.');
},true);


/* — Tutoriel interactif 5 : Technologies et ressources. Une vraie technologie ciblée est utilisée sur le vrai plateau temporaire. Les règles, coûts et descriptions centrales restent ceux du moteur du jeu. */
let fieldTechnologyTraining=null;
const TECHNOLOGY_TRAINING_CARD='t1'; // Frappe orbitale · 3 ⚡ · 4 dégâts à une unité adverse.
const TECHNOLOGY_TRAINING_TARGET='n5'; // Hydre Mécanique · 4 PV : effet visible et déterministe.
let technologyTrainingCueFrame=0;
function technologyTrainingEnergy(){return document.querySelector('#energySection >.treasury:first-child')}
function technologyTrainingControl(){
  if(!fieldTechnologyTraining)return null;
  switch(fieldTechnologyTraining.step){
    case 0:return technologyTrainingEnergy();
    case 1:return document.querySelector('#handSection [data-act="hand"][data-i="0"]');
    case 2:return document.querySelector('[data-act="playselected"]');
    case 3:return document.querySelector(`[data-act="unit"][data-team="a"][data-uid="${fieldTechnologyTraining.targetUid}"]`);
    case 4:return technologyTrainingEnergy();
    default:return null;
  }
}
function technologyTrainingClearFocus(){
  document.querySelectorAll('.tech37-technology-focus').forEach(el=>el.classList.remove('tech37-technology-focus'));
  document.getElementById('tech37-technology-cue')?.remove();
}
function technologyTrainingPlaceCue(control){
  if(!fieldTechnologyTraining||fieldTechnologyTraining.step>=5||!control?.isConnected)return;
  let cue=document.getElementById('tech37-technology-cue');
  if(!cue){cue=document.createElement('span');cue.id='tech37-technology-cue';cue.textContent='Touchez ici ↓';cue.setAttribute('aria-hidden','true');document.body.appendChild(cue)}
  const r=control.getBoundingClientRect(),panel=document.getElementById('tech37-training'),panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):safeTop;
  const cr=cue.getBoundingClientRect();
  const isCard=control.matches('.card'),isTreasury=control.matches('.treasury');
  let left=Math.max(8,Math.min(window.innerWidth-cr.width-8,r.left+r.width/2-cr.width/2)),top;
  if(isCard){top=Math.max(panelBottom+6,r.top+10);}
  else if(isTreasury){top=r.bottom+4;if(top+cr.height>window.innerHeight-72)top=Math.max(panelBottom+6,r.top+10);}
  else{left=Math.max(8,Math.min(window.innerWidth-cr.width-8,r.right-cr.width-4));top=Math.max(panelBottom+6,r.top-13);}
  cue.style.left=`${Math.round(left)}px`;cue.style.top=`${Math.round(top)}px`;
}
function technologyTrainingScheduleCue(){
  if(technologyTrainingCueFrame)return;
  technologyTrainingCueFrame=requestAnimationFrame(()=>{
    technologyTrainingCueFrame=0;
    if(!fieldTechnologyTraining||fieldTechnologyTraining.step>=5){document.getElementById('tech37-technology-cue')?.remove();return}
    const control=technologyTrainingControl();if(control?.classList.contains('tech37-technology-focus'))technologyTrainingPlaceCue(control);
  });
}
window.addEventListener('resize',technologyTrainingScheduleCue,{passive:true});
document.addEventListener('scroll',technologyTrainingScheduleCue,true);
function technologyTrainingFocus(){
  technologyTrainingClearFocus();
  if(!fieldTechnologyTraining||fieldTechnologyTraining.step>=5)return;
  const target=technologyTrainingControl();if(!target)return;
  const panel=document.getElementById('tech37-training'),panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):85;
  const topLimit=Math.min(window.innerHeight*.48,panelBottom+42);
  const navTop=document.querySelector('.quicknav')?.getBoundingClientRect().top;
  const bottomLimit=Number.isFinite(navTop)?navTop-10:window.innerHeight-Math.max(64,Math.min(120,window.innerHeight*.14));
  document.documentElement.style.setProperty('-tech37-training-offset',`${Math.ceil(topLimit)}px`);
  const settle=(round=0)=>{
    if(!fieldTechnologyTraining||!target.isConnected)return;
    const p=document.getElementById('tech37-training')?.getBoundingClientRect();
    const fit=trainingFitDelta(target,p?Math.max(safeTop,p.bottom):0);
    if(Math.abs(fit.delta)>1&&round<5){trainingScrollBy(target,fit.delta);requestAnimationFrame(()=>settle(round+1));return}
    target.classList.add('tech37-technology-focus');requestAnimationFrame(()=>technologyTrainingPlaceCue(target));
  };
  const r=target.getBoundingClientRect();
  if(r.left<8||r.right>window.innerWidth-8)target.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});
  const after=target.getBoundingClientRect();
  if(after.top<topLimit||after.bottom>bottomLimit){target.scrollIntoView({block:'center',inline:'center',behavior:'instant'});requestAnimationFrame(()=>settle(0))}
  else settle(0);
}
function technologyTrainingPanel(){
  if(!fieldTechnologyTraining)return;
  let panel=document.getElementById('tech37-training');
  if(!panel){panel=document.createElement('aside');panel.id='tech37-training';panel.setAttribute('role','region');panel.setAttribute('aria-label','Tutoriel interactif 5 Technologies et ressources');document.querySelector('#game')?.before(panel)}
  const n=fieldTechnologyTraining.step,done=n>=5,c=C[TECHNOLOGY_TRAINING_CARD],target=C[TECHNOLOGY_TRAINING_TARGET];
  if(done)setTrainingProgress('technology','completed');
  const remaining=fieldTechnologyTraining.remainingEnergy;
  const steps=[
    ['Lire la réserve',`Touchez votre réserve d’énergie. Elle affiche l’énergie <b>disponible / maximum</b> ; ici 4 / 4 ⚡.`],
    ['Choisir une technologie',`Touchez <b>${escape(c.name)}</b>. Son coût est de <b>${c.cost} ⚡</b>.`],
    ['Vérifier le coût',`Appuyez sur « Utiliser ». Le bandeau indique le coût et l’énergie qui restera avant de choisir la cible.`],
    ['Choisir la cible',`Touchez <b>${escape(target.name)}</b>. Règle de ${escape(c.name)} : « ${escape(c.text)} »`],
    ['Observer la dépense',`Touchez à nouveau votre réserve. Elle est passée de <b>4 / 4</b> à <b>${remaining??1} / 4 ⚡</b> : l’énergie disponible baisse, pas la capacité maximale.`]
  ];
  const doneText=`Bravo ! Vous avez payé ${c.cost} ⚡, utilisé ${escape(c.name)} et constaté la dépense. Au début de votre prochain tour, la réserve se recharge entièrement et sa capacité maximale augmente de +1.`;
  panel.innerHTML=`<div class="tech37-head"><strong>⚡ Tutoriel interactif 5 — Technologies et ressources · ${done?'Terminé':`Étape ${n+1}/5`}</strong><button type="button" data-act="${done?'technologytrainingfinish':'technologytrainingexit'}">${done?'Terminer':'Quitter'}</button></div><p>${done?doneText:`<b>${steps[n][0]}</b> — ${steps[n][1]}`}</p><small>Partie temporaire : votre sauvegarde habituelle est préservée. ${done?'Vous pouvez quitter pour la retrouver.':'Les coûts, effets et règles affichés sont ceux du jeu.'}</small>`;
  document.body.dataset.trainingStep=done?'technology-done':`technology-${n}`;
  requestAnimationFrame(technologyTrainingFocus);
  // Sur PC, le bandeau d’action peut terminer son propre recentrage après le rerendu.
  // Revalider une fois la position de la cible stabilisée évite tout focus hors écran.
  if(n===3)setTimeout(()=>{if(fieldTechnologyTraining?.step===3)technologyTrainingFocus()},360);
}
function technologyTrainingExit(){
  if(!fieldTechnologyTraining)return;
  const old=fieldTechnologyTraining;fieldTechnologyTraining=null;
  document.body.removeAttribute('data-training-step');document.documentElement.style.removeProperty('-tech37-training-offset');
  technologyTrainingClearFocus();document.getElementById('tech37-training')?.remove();hideModal();
  game=old.game;ui=old.ui;chosen=old.chosen;show();openHome();openTrainingHub();
}
function technologyTrainingStart(){
  if(fieldTraining||fieldAttackTraining||fieldDefenseTraining||fieldAbilityTraining||fieldTechnologyTraining)return;
  const tech=C[TECHNOLOGY_TRAINING_CARD],targetCard=C[TECHNOLOGY_TRAINING_TARGET];
  if(!tech||tech.kind!=='tech'||tech.effect!=='strike'||!targetCard||targetCard.kind!=='unit'){toast('Les cartes pédagogiques requises pour ce tutoriel sont indisponibles.');return}
  setTrainingProgress('technology','started');
  const previous={game,ui,chosen,step:0,targetUid:null,remainingEnergy:null,targetDestroyed:false};fieldTechnologyTraining=previous;
  chosen='helios';openGame();hideTurnNotice();hideModal();
  game.p.fid='helios';game.a.fid='nyx';game.p.hand=[TECHNOLOGY_TRAINING_CARD];game.a.hand=[];
  game.p.units=[];game.a.units=[];game.p.mods=[];game.a.mods=[];game.p.hp=20;game.a.hp=20;game.p.shield=0;game.a.shield=0;
  game.phase='main1';game.reaction=null;game.stack=[];game.p.gold=4;game.p.goldMax=4;game.a.gold=0;game.a.goldMax=Math.max(1,game.a.goldMax||1);
  game.p.turns=Math.max(4,game.p.turns||0);game.a.turns=Math.max(2,game.a.turns||0);
  const enemy=mkUnit(TECHNOLOGY_TRAINING_TARGET,game.a);enemy.entered=Math.max(0,game.a.turns-1);enemy.exhaust=false;game.a.units.push(enemy);previous.targetUid=enemy.uid;
  ui.pick=null;ui.cardReady=false;ui.multiPicks=[];ui.attackers=[];ui.blockUnit=null;ui.blocks={};ui.blockHistory=[];ui.unitPick=null;
  show();technologyTrainingPanel();
}
document.addEventListener('click',function technologyTrainingCapture(e){
  const b=e.target.closest?.('[data-act]'),energy=e.target.closest?.('#energySection >.treasury:first-child');
  if(b?.dataset.act==='technologytrainingstart'){e.preventDefault();e.stopImmediatePropagation();technologyTrainingStart();return}
  if(b?.dataset.act==='technologytrainingfinish'){e.preventDefault();e.stopImmediatePropagation();if(fieldTechnologyTraining?.step>=5)technologyTrainingExit();return}
  if(b?.dataset.act==='technologytrainingexit'){e.preventDefault();e.stopImmediatePropagation();technologyTrainingExit();return}
  if(!fieldTechnologyTraining)return;
  const n=fieldTechnologyTraining.step;if(n>=5){e.preventDefault();e.stopImmediatePropagation();return}
  if(n===0&&energy){e.preventDefault();e.stopImmediatePropagation();fieldTechnologyTraining.step=1;technologyTrainingPanel();return}
  if(n===1&&b?.dataset.act==='hand'&&Number(b.dataset.i)===0){
    setTimeout(()=>{if(fieldTechnologyTraining&&ui.pick===0){fieldTechnologyTraining.step=2;technologyTrainingPanel()}},0);return;
  }
  if(n===2&&b?.dataset.act==='playselected'){
    setTimeout(()=>{if(fieldTechnologyTraining&&ui.pick===0&&ui.cardReady===true){fieldTechnologyTraining.step=3;technologyTrainingPanel()}},0);return;
  }
  if(n===3&&b?.dataset.act==='unit'&&b.dataset.team==='a'&&Number(b.dataset.uid)===fieldTechnologyTraining.targetUid){
    setTimeout(()=>{
      if(!fieldTechnologyTraining)return;
      const targetStillExists=game.a.units.some(u=>u.uid===fieldTechnologyTraining.targetUid);
      if(!targetStillExists&&game.phase==='main1'){clearTimeout(toast.time);$('toast')?.classList.add('hidden');fieldTechnologyTraining.targetDestroyed=true;fieldTechnologyTraining.remainingEnergy=avail(game.p);fieldTechnologyTraining.step=4;technologyTrainingPanel()}
    },0);return;
  }
  if(n===4&&energy){
    e.preventDefault();e.stopImmediatePropagation();fieldTechnologyTraining.remainingEnergy=avail(game.p);
    if(fieldTechnologyTraining.remainingEnergy===1&&goldCapacity(game.p)===4&&fieldTechnologyTraining.targetDestroyed){fieldTechnologyTraining.step=5;technologyTrainingPanel()}
    else toast('La dépense attendue n’est pas encore visible: suivez les étapes dans l’ordre.');
    return;
  }
  e.preventDefault();e.stopImmediatePropagation();toast('Suivez d’abord la consigne du tutoriel.');
},true);

/* — Tutoriel interactif 6 : Partie complète · Avancé. Objectif : enchaîner un cycle réel sans réenseigner tous les micro-gestes : principale I → attaque → principale II → fin du tour → attaque adverse → défense → nouvelle principale I. Le plateau temporaire est déterministe ; le moteur réel gère confirmations, dégâts, blocages et transitions. */
let fieldFullGameTraining=null;
let fullGameTrainingCueFrame=0;
const FULL_GAME_ATTACKER='h11'; // Commando terrestre, attaquant allié.
const FULL_GAME_DEFENDER='h1'; // Fantassin orbital, réservé pour la défense.
const FULL_GAME_ENEMY='n2'; // Panthère d’Acier, attaquant adverse au tour suivant.
function fullGameTrainingTarget(){
  if(!fieldFullGameTraining)return null;
  const n=fieldFullGameTraining.step;
  if(n===0)return document.querySelector('[data-act="combat"]');
  if(n===1)return document.querySelector(`[data-act="unit"][data-team="p"][data-uid="${fieldFullGameTraining.attackerUid}"]`);
  if(n===2)return document.querySelector('[data-act="attack"]');
  if(n===3)return document.querySelector('#modal [data-act="confirmattack"]');
  if(n===4)return document.querySelector('[data-act="resolveReact"]');
  if(n===5)return document.querySelector('[data-act="end"]');
  if(n===6)return document.querySelector('#modal [data-act="confirmquickend"]');
  if(n===7)return document.querySelector(`[data-act="unit"][data-team="p"][data-uid="${fieldFullGameTraining.defenderUid}"]`);
  if(n===8)return document.querySelector(`[data-act="unit"][data-team="a"][data-uid="${fieldFullGameTraining.enemyUid}"]`);
  if(n===9)return document.querySelector('[data-act="resolve"]');
  if(n===10)return document.querySelector('#modal [data-act="confirmdefense"]');
  if(n===11)return document.querySelector('[data-act="resolveReact"]');
  return null;
}
function fullGameTrainingCardStep(){return !!fieldFullGameTraining&&[1,7,8].includes(fieldFullGameTraining.step)}
function fullGameTrainingClearFocus(){
  document.querySelectorAll('.tech37c-focus').forEach(el=>el.classList.remove('tech37c-focus'));
  document.querySelectorAll('.tech37-fullgame-focus-card').forEach(el=>{
    el.classList.remove('tech37-fullgame-focus-card');
    el.querySelector(':scope >.tech37-fullgame-focus-ring')?.remove();
  });
  document.getElementById('tech37-fullgame-cue')?.remove();
}
function fullGameTrainingPlaceCue(target){
  if(!fieldFullGameTraining||!fullGameTrainingCardStep()||!target?.isConnected)return;
  let cue=document.getElementById('tech37-fullgame-cue');
  if(!cue){cue=document.createElement('span');cue.id='tech37-fullgame-cue';cue.textContent='Touchez ici ↓';cue.setAttribute('aria-hidden','true');document.body.appendChild(cue)}
  const r=target.getBoundingClientRect(),panel=document.getElementById('tech37-training'),panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):safeTop;
  const cr=cue.getBoundingClientRect();
  const left=Math.max(8,Math.min(window.innerWidth-cr.width-8,r.left+r.width/2-cr.width/2));
  const top=Math.max(panelBottom+6,r.top+10);
  cue.style.left=`${Math.round(left)}px`;cue.style.top=`${Math.round(top)}px`;
}
function fullGameTrainingScheduleCue(){
  if(fullGameTrainingCueFrame)return;
  fullGameTrainingCueFrame=requestAnimationFrame(()=>{
    fullGameTrainingCueFrame=0;
    if(!fieldFullGameTraining||!fullGameTrainingCardStep()){document.getElementById('tech37-fullgame-cue')?.remove();return}
    const target=fullGameTrainingTarget();if(target?.classList.contains('tech37-fullgame-focus-card'))fullGameTrainingPlaceCue(target);
  });
}
window.addEventListener('resize',fullGameTrainingScheduleCue,{passive:true});
document.addEventListener('scroll',fullGameTrainingScheduleCue,true);
function fullGameTrainingFocus(){
  fullGameTrainingClearFocus();
  if(!fieldFullGameTraining||fieldFullGameTraining.step>=12)return;
  const target=fullGameTrainingTarget();if(!target)return;
  const cardTarget=fullGameTrainingCardStep()&&!!target.closest('.battlefield')&&target.matches('.terrain-card');
  if(cardTarget){
    target.classList.add('tech37-fullgame-focus-card');
    const ring=document.createElement('span');ring.className='tech37-fullgame-focus-ring';ring.setAttribute('aria-hidden','true');target.appendChild(ring);
  }else target.classList.add('tech37c-focus');
  const panel=document.getElementById('tech37-training'),panelRect=panel?.getBoundingClientRect();
  const safeTop=Math.max(8,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('-sat'))||8);
  const panelBottom=panelRect?Math.max(safeTop,panelRect.bottom):85;
  const topLimit=Math.min(window.innerHeight*.48,panelBottom+42);
  const navBox=document.querySelector('.quicknav')?.getBoundingClientRect();
  const bottomLimit=navBox&&navBox.height>0?navBox.top-10:window.innerHeight-24;
  document.documentElement.style.setProperty('-tech37-training-offset',`${Math.ceil(topLimit)}px`);
  // Les boutons de confirmation vivent dans une modale fixe : ne pas déplacer la page derrière eux.
  if(target.closest('#modal'))return;
  if(cardTarget){
    const belt=target.closest('.creatures');
    if(belt){
      const br=belt.getBoundingClientRect(),tr=target.getBoundingClientRect();
      const dx=(tr.left+tr.width/2)-(br.left+br.width/2);
      if(Math.abs(dx)>1)belt.scrollLeft+=dx;
    }
  }
  const settle=(round=0)=>{
    if(!fieldFullGameTraining||!target.isConnected)return;
    const p=document.getElementById('tech37-training')?.getBoundingClientRect();
    const fit=trainingFitDelta(target,p?Math.max(safeTop,p.bottom):0);
    if(Math.abs(fit.delta)>1&&round<5){trainingScrollBy(target,fit.delta);requestAnimationFrame(()=>settle(round+1));return;}
    if(cardTarget)requestAnimationFrame(()=>fullGameTrainingPlaceCue(target));
  };
  requestAnimationFrame(()=>settle(0));
}
function fullGameTrainingPanel(){
  if(!fieldFullGameTraining)return;
  let panel=document.getElementById('tech37-training');
  if(!panel){panel=document.createElement('aside');panel.id='tech37-training';panel.setAttribute('role','region');panel.setAttribute('aria-label','Tutoriel interactif 6 Partie complète avancée');document.querySelector('#game')?.before(panel)}
  const n=fieldFullGameTraining.step,done=n>=12;
  if(done)setTrainingProgress('full-game','completed');
  const attacker=escape(C[FULL_GAME_ATTACKER]?.name||'votre attaquant'),defender=escape(C[FULL_GAME_DEFENDER]?.name||'votre défenseur'),enemy=escape(C[FULL_GAME_ENEMY]?.name||'l’attaquant adverse');
  const steps=[
    ['Phase principale I','Le plateau est préparé pour travailler l’enchaînement des phases. Appuyez sur « Passer au combat ».'],
    ['Déclarer un attaquant',`Touchez ${attacker} pour l’engager dans l’assaut.`],
    ['Valider l’attaque','Appuyez sur « Attaquer (1) ».'],
    ['Confirmer le récapitulatif','Vérifiez 1 attaquant puis appuyez sur « Confirmer ».'],
    ['Résoudre l’assaut','Appuyez sur « Passer sans technologie » : sans bloqueur, votre unité frappe la base adverse.'],
    ['Phase principale II','Après l’attaque, vous revenez en phase principale II. Appuyez sur « Terminer mon tour ».'],
    ['Fin du tour','Confirmez la fin du tour. L’adversaire commence ensuite son tour et prépare son attaque.'],
    ['Choisir le défenseur',`L’adversaire attaque. Touchez ${defender} pour le préparer au blocage.`],
    ['Attribuer le blocage',`Touchez ${enemy} pour intercepter cet attaquant.`],
    ['Valider votre défense','Appuyez sur « Valider votre défense ».'],
    ['Confirmer la défense','Vérifiez 1 attaquant, 1 bloqué, 0 vers la base, puis appuyez sur « Confirmer ».'],
    ['Résoudre et revenir à vous','Appuyez sur « Passer sans technologie ». Le combat est appliqué puis votre nouveau tour commence en principale I.']
  ];
  const aiDamage=fieldFullGameTraining.aiBaseDamage??0,playerDamage=fieldFullGameTraining.playerBaseDamage??0;
  const doneText=`Bravo ! Vous avez parcouru un cycle complet : principale I → attaque → principale II → fin du tour → défense pendant le tour adverse → nouvelle principale I. Votre attaque a infligé <b>${aiDamage}</b> dégât${aiDamage>1?'s':''} à la base adverse et votre blocage a limité les dégâts reçus par votre base à <b>${playerDamage}</b>.`;
  panel.innerHTML=`<div class="tech37-head"><strong>◎ Tutoriel interactif 6 — Partie complète · Avancé · ${done?'Terminé':`Étape ${n+1}/12`}</strong><button type="button" data-act="${done?'fullgametrainingfinish':'fullgametrainingexit'}">${done?'Terminer':'Quitter'}</button></div><p>${done?doneText:`<b>${steps[n][0]}</b> — ${steps[n][1]}`}</p><small>Partie temporaire : votre sauvegarde habituelle est préservée. ${done?'Vous pouvez quitter pour la retrouver.':'Ce module rassemble les phases apprises dans les tutoriels précédents.'}</small>`;
  document.body.dataset.trainingStep=done?'fullgame-done':`fullgame-${n}`;
  if([3,10].includes(n)){
    const option=$('modal')?.querySelector('.attack-confirm-option');if(option)option.style.display='none';
    const hint=$('modal')?.querySelector('.attack-dialog.hint');if(hint)hint.hidden=true;
  }
  requestAnimationFrame(fullGameTrainingFocus);
  // Certaines transitions du moteur (réaction, changement de phase, modales)
  // déclenchent leur propre recentrage juste après le rendu. Une seconde passe
  // stabilisée évite qu'un focus sorte de l'écran, notamment sur PC.
  if(!done)setTimeout(()=>{if(fieldFullGameTraining?.step===n)fullGameTrainingFocus()},800);
}
function fullGameTrainingExit(){
  if(!fieldFullGameTraining)return;
  const old=fieldFullGameTraining;fieldFullGameTraining=null;
  document.body.removeAttribute('data-training-step');document.documentElement.style.removeProperty('-tech37-training-offset');
  fullGameTrainingClearFocus();document.getElementById('tech37-training')?.remove();hideModal();hideTurnNotice();
  game=old.game;ui=old.ui;chosen=old.chosen;show();openHome();openTrainingHub();
}
function fullGameTrainingStart(){
  if(fieldTraining||fieldAttackTraining||fieldDefenseTraining||fieldAbilityTraining||fieldTechnologyTraining||fieldFullGameTraining)return;
  const needed=[FULL_GAME_ATTACKER,FULL_GAME_DEFENDER,FULL_GAME_ENEMY];
  if(needed.some(id=>!C[id]||C[id].kind!=='unit')){toast('Les unités pédagogiques requises pour ce tutoriel sont indisponibles.');return}
  setTrainingProgress('full-game','started');
  const previous={game,ui,chosen,step:0,attackerUid:null,defenderUid:null,enemyUid:null,enemyBaseHpBefore:20,playerBaseHpBefore:20,aiBaseDamage:0,playerBaseDamage:0,startRound:2};
  fieldFullGameTraining=previous;
  chosen='helios';openGame();hideTurnNotice();hideModal();
  game.turn=2;game.p.fid='helios';game.a.fid='nyx';game.p.hand=[];game.a.hand=[];game.p.deck=['h9'];game.a.deck=['n10'];game.p.units=[];game.a.units=[];game.p.mods=[];game.a.mods=[];
  game.p.hp=20;game.a.hp=20;game.p.shield=0;game.a.shield=0;game.p.gold=2;game.p.goldMax=2;game.a.gold=0;game.a.goldMax=1;
  game.p.turns=2;game.a.turns=1;game.phase='main1';game.aiStage=null;game.pendingAttack=[];game.reaction=null;game.stack=[];game.emptyAttackConfirmed=false;
  const attacker=mkUnit(FULL_GAME_ATTACKER,game.p);attacker.entered=1;attacker.exhaust=false;
  const defender=mkUnit(FULL_GAME_DEFENDER,game.p);defender.entered=1;defender.exhaust=false;
  const enemy=mkUnit(FULL_GAME_ENEMY,game.a);enemy.entered=1;enemy.exhaust=true;
  game.p.units.push(attacker,defender);game.a.units.push(enemy);
  previous.attackerUid=attacker.uid;previous.defenderUid=defender.uid;previous.enemyUid=enemy.uid;previous.enemyBaseHpBefore=game.a.hp;previous.playerBaseHpBefore=game.p.hp;
  ui.pick=null;ui.cardReady=false;ui.multiPicks=[];ui.attackers=[];ui.blockUnit=null;ui.blocks={};ui.blockHistory=[];ui.unitPick=null;
  show();fullGameTrainingPanel();
}
document.addEventListener('click',function fullGameTrainingCapture(e){
  const b=e.target.closest?.('[data-act]');
  if(b?.dataset.act==='fullgametrainingstart'){e.preventDefault();e.stopImmediatePropagation();fullGameTrainingStart();return}
  if(b?.dataset.act==='fullgametrainingfinish'){e.preventDefault();e.stopImmediatePropagation();if(fieldFullGameTraining?.step>=12)fullGameTrainingExit();return}
  if(b?.dataset.act==='fullgametrainingexit'){e.preventDefault();e.stopImmediatePropagation();fullGameTrainingExit();return}
  if(!fieldFullGameTraining)return;
  const n=fieldFullGameTraining.step;if(n>=12){e.preventDefault();e.stopImmediatePropagation();return}
  if(n===0&&b?.dataset.act==='combat'){
    setTimeout(()=>{if(fieldFullGameTraining&&game.phase==='select_attack'){fieldFullGameTraining.step=1;fullGameTrainingPanel()}},0);return;
  }
  if(n===1&&b?.dataset.act==='unit'&&b.dataset.team==='p'&&Number(b.dataset.uid)===fieldFullGameTraining.attackerUid){
    setTimeout(()=>{if(fieldFullGameTraining&&(ui.attackers||[]).includes(fieldFullGameTraining.attackerUid)){fieldFullGameTraining.step=2;fullGameTrainingPanel()}},0);return;
  }
  if(n===2&&b?.dataset.act==='attack'){
    e.preventDefault();e.stopImmediatePropagation();askAttackConfirmation(true);
    setTimeout(()=>{if(fieldFullGameTraining&&$('modal')?.dataset.kind==='attackConfirm'){fieldFullGameTraining.step=3;fullGameTrainingPanel()}},0);return;
  }
  if(n===3&&b?.dataset.act==='cancelattack'){
    setTimeout(()=>{if(fieldFullGameTraining){fieldFullGameTraining.step=2;fullGameTrainingPanel()}},0);return;
  }
  if(n===3&&b?.dataset.act==='confirmattack'){
    setTimeout(()=>{if(fieldFullGameTraining&&game.phase==='reaction'&&game.reaction?.after==='player_attack'){fieldFullGameTraining.step=4;fullGameTrainingPanel()}},0);return;
  }
  if(n===4&&b?.dataset.act==='resolveReact'){
    setTimeout(()=>{if(fieldFullGameTraining&&game.phase==='main2'){fieldFullGameTraining.aiBaseDamage=Math.max(0,fieldFullGameTraining.enemyBaseHpBefore-game.a.hp);fieldFullGameTraining.step=5;fullGameTrainingPanel()}},0);return;
  }
  if(n===5&&b?.dataset.act==='end'){
    setTimeout(()=>{if(fieldFullGameTraining&&$('modal')?.dataset.kind==='quickEndTurn'){fieldFullGameTraining.step=6;fullGameTrainingPanel()}},0);return;
  }
  if(n===6&&b?.dataset.act==='cancelquickend'){
    setTimeout(()=>{if(fieldFullGameTraining){fieldFullGameTraining.step=5;fullGameTrainingPanel()}},0);return;
  }
  if(n===6&&b?.dataset.act==='confirmquickend'){
    setTimeout(()=>{
      if(!fieldFullGameTraining)return;
      if(game.phase==='block'&&game.aiStage==='defense'&&(game.pendingAttack||[]).includes(fieldFullGameTraining.enemyUid)){
        hideTurnNotice();clearTimeout(aiPassNoticeTimer);$('aiPassNotice')?.classList.add('hidden');fieldFullGameTraining.step=7;fullGameTrainingPanel();
      }
    },0);return;
  }
  if(n===7&&b?.dataset.act==='unit'&&b.dataset.team==='p'&&Number(b.dataset.uid)===fieldFullGameTraining.defenderUid){
    setTimeout(()=>{if(fieldFullGameTraining&&ui.blockUnit===fieldFullGameTraining.defenderUid){fieldFullGameTraining.step=8;fullGameTrainingPanel()}},0);return;
  }
  if(n===8&&b?.dataset.act==='unit'&&b.dataset.team==='a'&&Number(b.dataset.uid)===fieldFullGameTraining.enemyUid){
    setTimeout(()=>{if(fieldFullGameTraining&&(ui.blocks?.[fieldFullGameTraining.enemyUid]||[]).includes(fieldFullGameTraining.defenderUid)){fieldFullGameTraining.step=9;fullGameTrainingPanel()}},0);return;
  }
  if(n===9&&b?.dataset.act==='resolve'){
    e.preventDefault();e.stopImmediatePropagation();askDefenseConfirmation(true);
    setTimeout(()=>{if(fieldFullGameTraining&&$('modal')?.dataset.kind==='defenseConfirm'){fieldFullGameTraining.step=10;fullGameTrainingPanel()}},0);return;
  }
  if(n===10&&b?.dataset.act==='canceldefense'){
    setTimeout(()=>{if(fieldFullGameTraining){fieldFullGameTraining.step=9;fullGameTrainingPanel()}},0);return;
  }
  if(n===10&&b?.dataset.act==='confirmdefense'){
    setTimeout(()=>{if(fieldFullGameTraining&&game.phase==='reaction'&&game.reaction?.after==='ai_combat'){fieldFullGameTraining.step=11;fullGameTrainingPanel()}},0);return;
  }
  if(n===11&&b?.dataset.act==='resolveReact'){
    setTimeout(()=>{
      if(fieldFullGameTraining&&game.phase==='main1'&&game.turn>fieldFullGameTraining.startRound){
        clearTimeout(toast.time);$('toast')?.classList.add('hidden');
        fieldFullGameTraining.playerBaseDamage=Math.max(0,fieldFullGameTraining.playerBaseHpBefore-game.p.hp);fieldFullGameTraining.step=12;fullGameTrainingPanel();
      }
    },0);return;
  }
  e.preventDefault();e.stopImmediatePropagation();toast('Suivez d’abord la consigne du tutoriel avancé.');
},true);

function openTutorial(index=0){
 const i=Math.max(0,Math.min(HOME_TUTORIAL.length-1,index));practiceStep=i;
 const t=HOME_TUTORIAL[i],lesson=PRACTICE_ACTIONS[i],done=practicePassed.has(i);
 openPageModal(`<div class="home-tutorial practice-tutorial" role="region" aria-label="Mission d’entraînement interactif"><div class="kicker">MISSION D’ENTRAÎNEMENT · ÉTAPE ${i+1} / ${HOME_TUTORIAL.length}</div><h1>${t.icon} ${escape(t.title)}</h1><div class="home-tutorial-steps" aria-label="Progression">${HOME_TUTORIAL.map((_,j)=>`<span class="pill" ${i===j?'aria-current="step"':''} style="${i===j?'border-color:#7cecf5;color:#9ff6fd':''}">${practicePassed.has(j)?'✓':j+1}</span>`).join('')}</div><p>${escape(t.body)}</p><p class="tech31-tutor-tip">💡 ${escape(t.tip)}</p><div class="practice-board"><strong>Terrain d'entraînement illustré (simulation)</strong><div class="practice-scene tech31-practice-scene">${tech31PracticeVisual(i,done)}</div><p class="practice-task">${escape(lesson.task)} <small>Vous pouvez toucher directement la carte ou le bouton ci-dessous.</small></p><button type="button" class="btn gold practice-execute" data-act="practiceact" ${done?'disabled':''}>${done?'✓ Action réussie':escape(lesson.button)}</button><p role="status" aria-live="polite" class="practice-result">${done?'✓ '+escape(lesson.success):'À vous de jouer : effectuez l’action indiquée.'}</p></div><p class="tiny">Les actions de cette démonstration n’utilisent pas votre deck, ne dépensent pas d’énergie et ne modifient aucune partie enregistrée.</p><div class="home-tutorial-actions">${i?`<button type="button" class="btn" data-act="tutorialstep" data-i="${i-1}">← Précédent</button>`:''}${i<HOME_TUTORIAL.length-1?`<button type="button" class="btn gold" data-act="tutorialnext" ${done?'':'disabled'}>Étape suivante →</button>`:`<button type="button" class="btn gold" data-act="home" ${done?'':'disabled'}>Terminer la mission</button>`}</div></div>`);
 $('modal').dataset.kind='tutorial';
}
function doTutorialAction(){practicePassed.add(practiceStep);openTutorial(practiceStep)}

function refreshOpponentChoice(){
 const root=$('modal');if(!root)return;
 for(const button of root.querySelectorAll('[data-act="opponentmode"]')){
  const active=button.dataset.mode===opponentMode;
  button.classList.toggle('active',active);
  button.setAttribute('aria-pressed',String(active));
 }
 const manual=$('opponentManual');if(manual)manual.hidden=opponentMode!=='manual';
 const pickBtn=$('opponentFactionButton');if(pickBtn&&FA[opponentChosen]){const label=pickBtn.querySelector('.opponent-current-label');if(label)label.textContent=FA[opponentChosen].name}
 const pickMenu=$('opponentFactionMenu');if(pickMenu){for(const opt of pickMenu.querySelectorAll('[data-act="opponentpick"]')){const id=opt.dataset.id,f=FA[id],selected=id===opponentChosen;opt.classList.toggle('selected',selected);opt.setAttribute('aria-selected',String(selected));const copy=opt.querySelector('.opponent-option-copy');if(copy&&f)copy.innerHTML=`<strong>${escape(f.name)}</strong>${id===chosen?'<small>Match miroir</small>':''}`;const check=opt.querySelector('.opponent-option-check');if(check)check.textContent=selected?'●':'○'}}
 const hint=$('opponentHint');if(hint)hint.textContent=opponentMode==='manual'?'Vous affronterez la faction indiquée. Les matchs miroir sont autorisés.':'Une des cinq autres factions sera choisie au hasard au lancement.';
}
function openStart(){hideTurnNotice();const menuBack=homeNavigation?'':'<div class="row" style="margin-bottom:12px"><button type="button" class="btn sm" data-act="home">⌂ Accueil</button></div>';openPageModal(`${menuBack}<div class="kicker">PRÉPARATION AU COMBAT</div><h1>Nouvelle partie</h1><p class="muted">Choisissez votre faction et votre adversaire. Préparez votre stratégie avant de commencer le combat.</p><div class="factions">${Object.entries(FA).map(([id,f])=>`<button class="faction ${chosen===id?'active':''}" style="--dark:${f.dark};--accent:${f.color}" data-act="faction" data-id="${id}" aria-pressed="${chosen===id}">${technologieFactionIconV2(id,"selection")}<strong>${f.name}</strong><small>${f.desc}</small></button>`).join('')}</div><section class="ai-difficulty" aria-labelledby="aiDifficultyTitle"><div class="ai-difficulty-title" id="aiDifficultyTitle">🤖 DIFFICULTÉ DU ROBOT</div><p class="ai-difficulty-desc">Même deck, mêmes PV, même énergie et mêmes informations visibles : seule la qualité des décisions change.</p><div class="ai-difficulty-options" role="group" aria-label="Difficulté de l’intelligence artificielle">${Object.entries(AI_DIFFICULTIES).map(([id,d])=>`<button type="button" class="ai-difficulty-option ${aiDifficulty===id?'active':''}" data-act="aidifficulty" data-id="${id}" aria-pressed="${aiDifficulty===id}"><strong>${id==='discovery'?'🟢':id==='expert'?'🔴':'🔵'} ${d.label}${id==='strategic'?'· Recommandé':''}</strong><small>${id==='discovery'?'Pour apprendre : décisions simples, anticipation limitée.':id==='expert'?'Compare davantage de scénarios de combat, d’activations technologiques et de synergies, sans tricher.':'Robot : tactique équilibrée et anticipation des menaces visibles.'}</small></button>`).join('')}</div><div class="ai-difficulty-current" role="status" aria-live="polite">Niveau du Robot sélectionné : <strong>${AI_DIFFICULTIES[aiDifficulty]?.label||AI_DIFFICULTIES.strategic.label}</strong></div></section><section class="opponent-picker" aria-labelledby="opponentTitle"><div class="opponent-title" id="opponentTitle">⚔ CHOISIR SON ADVERSAIRE</div><p class="opponent-description">Affrontez une faction précise ou laissez le jeu tirer votre adversaire au hasard.</p><div class="opponent-modes" role="group" aria-label="Mode de sélection de l’adversaire"><button type="button" data-act="opponentmode" data-mode="random" class="opponent-mode ${opponentMode==='random'?'active':''}" aria-pressed="${opponentMode==='random'}">🎲 Aléatoire</button><button type="button" data-act="opponentmode" data-mode="manual" class="opponent-mode ${opponentMode==='manual'?'active':''}" aria-pressed="${opponentMode==='manual'}">🎯 Choisir une faction</button></div><div class="opponent-manual" id="opponentManual" ${opponentMode==='manual'?'':'hidden'}><div class="opponent-select-label">Faction adverse</div><button type="button" id="opponentFactionButton" class="opponent-select-button" data-act="opponentpicker" aria-haspopup="listbox" aria-expanded="false"><span class="opponent-current-label">${escape(FA[opponentChosen]?.name||'Choisir une faction')}</span><span aria-hidden="true">⌄</span></button><div id="opponentFactionMenu" class="opponent-select-menu hidden" role="listbox" aria-label="Choisir la faction adverse">${Object.entries(FA).map(([id,f])=>`<button type="button" role="option" aria-selected="${id===opponentChosen?'true':'false'}" class="opponent-option ${id===opponentChosen?'selected':''}" data-act="opponentpick" data-id="${id}" style="--opp-accent:${f.color||'#6deff0'}">${technologieFactionIconV2(id,"adversaire")}<span class="opponent-option-copy"><strong>${escape(f.name)}</strong>${id===chosen?'<small>Match miroir</small>':''}</span><span class="opponent-option-check">${id===opponentChosen?'●':'○'}</span></button>`).join('')}</div></div><p class="opponent-hint" id="opponentHint">${opponentMode==='random'?'Une des cinq autres factions sera choisie au hasard au lancement.':'Vous affronterez la faction indiquée. Les matchs miroir sont autorisés.'}</p></section><div class="row"><button class="btn gold" data-act="start">▶ Commencer la partie</button><button class="btn" data-act="guide">📖 Guide & choix de faction</button><button class="btn" data-act="rules">Lire les règles</button><button class="btn" data-act="builder">Créer mon deck</button><button class="btn" data-act="codex">📚 Voir les cartes</button>${game&&game.phase!=='finished'?'':''}</div><p class="tiny">Prototype : six factions, dont NEXUS, et armées interarmes · sauvegarde dans ce navigateur · aucune connexion requise. Pour découvrir les nouvelles unités dans un ancien deck, utilisez « Deck » puis « Réinitialiser ».</p>`)}

/* : description de prise en main, sans avantage de puissance. */
const TG_DIFFICULTY={
 helios:{score:2,main:'Mobilité et polyvalence',secondary:'Appui aérien',tip:'Variez les types d’unités et protégez vos unités volantes.',weak:'Peu de Détection dans le deck initial.'},
 nyx:{score:1,main:'Assaut et pression',secondary:'Résistance au combat',tip:'Déployez tôt vos unités rapides puis attaquez avec celles qui disposent de Percée.',weak:'Pas de Régénération dans le deck initial.'},
 synode:{score:4,main:'Contrôle et interception',secondary:'Détection et défense aérienne',tip:'Conservez des défenseurs adaptés aux unités volantes et furtives.',weak:'Attaque moyenne modérée; demande du placement.'},
 spectre:{score:5,main:'Infiltration et perturbation',secondary:'Attaques opportunistes',tip:'Utilisez Furtivité pour choisir vos fenêtres d’attaque et Sabotage pour gêner la défense.',weak:'Unités globalement moins résistantes.'},
 biosyn:{score:2,main:'Endurance et régénération',secondary:'Soins et contre-attaque',tip:'Protégez les régénérants pour prolonger la partie et préparer une contre-attaque.',weak:'Les soins perdent de l’efficacité si les unités de soutien disparaissent.'},
 nexus:{score:3,main:'Synergie et coordination',secondary:'Blindage et production de microdrones',tip:'Déployez et protégez plusieurs unités pour bénéficier de Synchronisation.',weak:'La Synchronisation dépend des alliés encore présents.'}
};
let tgStyle='offense',tgLevel='beginner';
const TG_RECOMMENDATIONS={
 offense:{beginner:['nyx','helios'],advanced:['spectre','nyx'],reason:'La Faune Ferrique privilégie l’assaut direct; SPECTRE demande davantage de précision dans les attaques.'},
 defense:{beginner:['biosyn','helios'],advanced:['nexus','synode'],reason:'BIOSYN soigne sa base; NEXUS et ASTRA demandent davantage de gestion du terrain.'},
 tactical:{beginner:['helios','nexus'],advanced:['synode','spectre'],reason:'ASTRA récompense l’anticipation, SPECTRE la maîtrise des fenêtres d’attaque.'},
 flexible:{beginner:['helios','nyx'],advanced:['helios','synode'],reason:'HÉLIOS est polyvalente, tandis qu’ASTRA propose une réponse tactique plus exigeante.'}
};
function tgUpdateRecommendation(){
 const section=$('tg-choice-result');if(!section)return;
 const r=TG_RECOMMENDATIONS[tgStyle]||TG_RECOMMENDATIONS.offense;
 const ids=r[tgLevel]||r.beginner;
 const label=id=>FA[id]?.name||id;
 section.innerHTML=`<div class="kicker">Factions recommandées</div><p style="margin:8px 0"><strong>${escape(label(ids[0]))}</strong><br><span class="muted">Alternative : ${escape(label(ids[1]))}</span></p><p class="tg-reason">${escape(r.reason)} Les conseils sont indicatifs : la difficulté ne détermine pas la puissance.</p><div class="row"><button type="button" class="btn gold sm" data-act="guidechoose" data-id="${ids[0]}">Choisir ${escape(FA[ids[0]].short)}</button><button type="button" class="btn sm" data-act="guidechoose" data-id="${ids[1]}">Choisir ${escape(FA[ids[1]].short)}</button></div>`;
 for(const btn of $('modal').querySelectorAll('[data-act="tgstyle"],[data-act="tglevel"]')){
  const isStyle=btn.dataset.act==='tgstyle';btn.setAttribute('aria-pressed',String((isStyle?tgStyle:tgLevel)===btn.dataset.id));
 }
}

function factionGuide(){openPageModal(`<div class="kicker">BIBLIOTHÈQUE STRATÉGIQUE</div><h1>Guide des 6 factions</h1><p class="tg-intro">Choisissez une armée selon son style : attaque rapide, défense, contrôle, furtivité ou contre-attaque. Les moyennes ci-dessous sont calculées sur les <b>${STARTER_UNIT_COUNT} unités des decks de départ</b>, avec leurs exemplaires ; les 16 technologies et les 5 installations communes sont identiques pour tous.</p><p class="row tg-tools-row"><button type="button" class="btn sm" data-act="unitcolors">🎨 Voir la charte des couleurs des unités</button></p><div class="tg-jumps"><a href="#tg-recommandation">Quelle faction choisir ?</a><a href="#tg-profiles">Les factions</a><a href="#tg-comparaison">Comparaison</a><a href="#tg-dico">Dictionnaire</a></div><section class="tg-recommender" id="tg-recommandation" aria-label="Choisir sa faction"><h2>🧭 Quelle faction choisir ?</h2><p class="tg-difficulty-explainer">Répondez à ces deux questions pour recevoir des suggestions, sans modifier vos decks ni votre partie.</p><p class="tg-question">Quel style de jeu préférez-vous ?</p><div class="tg-picker" role="group" aria-label="Style préféré"><button class="tg-pick" type="button" data-act="tgstyle" data-id="offense" aria-pressed="true">⚔ Attaque rapide</button><button class="tg-pick" type="button" data-act="tgstyle" data-id="defense" aria-pressed="false">🛡 Défense et endurance</button><button class="tg-pick" type="button" data-act="tgstyle" data-id="tactical" aria-pressed="false">🧠 Stratégie et combinaisons</button><button class="tg-pick" type="button" data-act="tgstyle" data-id="flexible" aria-pressed="false">⚖ Polyvalence</button></div><p class="tg-question">Votre expérience ?</p><div class="tg-picker" role="group" aria-label="Niveau d'expérience"><button class="tg-pick" type="button" data-act="tglevel" data-id="beginner" aria-pressed="true">Débutant</button><button class="tg-pick" type="button" data-act="tglevel" data-id="advanced" aria-pressed="false">Expérimenté</button></div><div class="tg-results" id="tg-choice-result" role="status" aria-live="polite"></div></section><div class="tg-guide-note"><b>Équilibre des factions :</b> une faction complexe n’est pas censée être plus forte. Elle propose davantage de décisions ou de combinaisons, mais toutes les factions doivent rester capables de gagner. Les niveaux 1–5 ci-dessous sont des estimations pédagogiques, à confirmer par des tests auprès de joueurs.</div><section id="tg-profiles" class="tg-profiles"><details class="tg-faction tg-faction-collapsible" style="--tg-color:#70defb"><summary class="tg-faction-summary"><div class="tg-faction-title">${technologieFactionIconV2("helios","guide")}<div><h2>EMPIRE HÉLIOS</h2><small>Polyvalent · aérien</small></div></div><div class="tg-level"><strong>Difficulté : 2/5 · Facile</strong><span class="tg-stars" aria-label="2 étoiles sur 5">★★☆☆☆</span></div><div class="tg-metrics"><span>⚔ ATQ moy. <b>3.00</b></span><span>♥ PV moy. <b>3.59</b></span><span>⚡ Coût moy. <b>3.22</b></span></div><span class="tg-faction-toggle"><span class="tg-open-label">Voir le détail</span><span class="tg-close-label">Réduire</span><span aria-hidden="true" class="tg-chevron">⌄</span></span></summary><div class="tg-faction-details"><div class="tg-specialities"><div><strong>Spécialité :</strong> Mobilité et polyvalence</div><div><strong>Secondaire :</strong> Appui aérien</div><div><strong>Conseil :</strong> Unités polyvalentes, mais une protection anti-furtivité à prévoir.</div></div><p class="tg-identity"><b>Doctrine :</b> Polyvalence et mobilité aérienne</p><p><b>Plan de jeu :</b> Combiner infanterie, unités volantes et technologies neutres pour changer de rythme.</p><p><b>Forces :</b> 13 exemplaires avec Vol, 5 avec Rapidité et 3 avec Soins de campagne dans le deck de départ.</p><p><b>Points de vigilance :</b> Aucune unité de départ n’a Détection : la Furtivité demande une réponse par ATQ 3+ ou par des technologies.</p></div></details><details class="tg-faction tg-faction-collapsible" style="--tg-color:#d4a1ff"><summary class="tg-faction-summary"><div class="tg-faction-title">${technologieFactionIconV2("nyx","guide")}<div><h2>FAUNE FERRIQUE</h2><small>Offensif · pression</small></div></div><div class="tg-level"><strong>Difficulté : 1/5 · Très facile</strong><span class="tg-stars" aria-label="1 étoiles sur 5">★☆☆☆☆</span></div><div class="tg-metrics"><span>⚔ ATQ moy. <b>3.28</b></span><span>♥ PV moy. <b>3.44</b></span><span>⚡ Coût moy. <b>3.22</b></span></div><span class="tg-faction-toggle"><span class="tg-open-label">Voir le détail</span><span class="tg-close-label">Réduire</span><span aria-hidden="true" class="tg-chevron">⌄</span></span></summary><div class="tg-faction-details"><div class="tg-specialities"><div><strong>Spécialité :</strong> Assaut et pression</div><div><strong>Secondaire :</strong> Blindage et Percée</div><div><strong>Conseil :</strong> Facile à débuter, mais les assauts précipités peuvent coûter cher.</div></div><p class="tg-identity"><b>Doctrine :</b> Assaut rapide et puissance brute</p><p><b>Plan de jeu :</b> Déployer une pression précoce, puis finir par des unités de Percée.</p><p><b>Forces :</b> Attaque brute cumulée la plus forte (105 ATQ), 9 Rapidité et 3 Percée ; 9 Blindage assurent aussi la tenue du terrain.</p><p><b>Points de vigilance :</b> Pas de soin ni de Régénération sur les unités du deck ; seulement 1 exemplaire Anti-aérien, même si plusieurs volants peuvent bloquer le Vol.</p></div></details><details class="tg-faction tg-faction-collapsible" style="--tg-color:#edd48b"><summary class="tg-faction-summary"><div class="tg-faction-title">${technologieFactionIconV2("synode","guide")}<div><h2>SYNODE ASTRA</h2><small>Tactique · contrôle</small></div></div><div class="tg-level"><strong>Difficulté : 4/5 · Avancé</strong><span class="tg-stars" aria-label="4 étoiles sur 5">★★★★☆</span></div><div class="tg-metrics"><span>⚔ ATQ moy. <b>2.72</b></span><span>♥ PV moy. <b>3.53</b></span><span>⚡ Coût moy. <b>2.97</b></span></div><span class="tg-faction-toggle"><span class="tg-open-label">Voir le détail</span><span class="tg-close-label">Réduire</span><span aria-hidden="true" class="tg-chevron">⌄</span></span></summary><div class="tg-faction-details"><div class="tg-specialities"><div><strong>Spécialité :</strong> Contrôle et interception</div><div><strong>Secondaire :</strong> Détection et anti-aérien</div><div><strong>Conseil :</strong> Demande d’anticiper les attaques et de gérer ses bloqueurs.</div></div><p class="tg-identity"><b>Doctrine :</b> Contrôle, détection et aérien</p><p><b>Plan de jeu :</b> Bloquer les menaces volantes et furtives, puis gagner grâce à la maîtrise du terrain.</p><p><b>Forces :</b> 12 unités Vol, 5 Détection, 5 Anti-aérien et 6 Blindage dans le deck initial.</p><p><b>Points de vigilance :</b> Attaque brute cumulée plus faible (87 ATQ) : requiert du temps, du placement et des soutiens pour accélérer.</p></div></details><details class="tg-faction tg-faction-collapsible" style="--tg-color:#ff8b9c"><summary class="tg-faction-summary"><div class="tg-faction-title">${technologieFactionIconV2("spectre","guide")}<div><h2>RÉSEAU SPECTRE</h2><small>Offensif · furtif</small></div></div><div class="tg-level"><strong>Difficulté : 5/5 · Expert</strong><span class="tg-stars" aria-label="5 étoiles sur 5">★★★★★</span></div><div class="tg-metrics"><span>⚔ ATQ moy. <b>3.09</b></span><span>♥ PV moy. <b>3.12</b></span><span>⚡ Coût moy. <b>3.16</b></span></div><span class="tg-faction-toggle"><span class="tg-open-label">Voir le détail</span><span class="tg-close-label">Réduire</span><span aria-hidden="true" class="tg-chevron">⌄</span></span></summary><div class="tg-faction-details"><div class="tg-specialities"><div><strong>Spécialité :</strong> Infiltration et perturbation</div><div><strong>Secondaire :</strong> Rapidité et Sabotage</div><div><strong>Conseil :</strong> Exige une gestion précise des attaques et des cibles.</div></div><p class="tg-identity"><b>Doctrine :</b> Infiltration et perturbation</p><p><b>Plan de jeu :</b> Faire passer des menaces furtives et engager temporairement les défenseurs clés.</p><p><b>Forces :</b> 9 Furtivité, 6 Rapidité, 4 Sabotage et 5 Anti-aérien dans le deck initial.</p><p><b>Points de vigilance :</b> Plus faible réserve de PV bruts (100 PV) ; les défenseurs avec ATQ 3+, Détection ou Furtivité neutralisent une partie de l’avantage furtif.</p></div></details><details class="tg-faction tg-faction-collapsible" style="--tg-color:#77e7b4"><summary class="tg-faction-summary"><div class="tg-faction-title">${technologieFactionIconV2("biosyn","guide")}<div><h2>COLLECTIF BIOSYN</h2><small>Défensif · endurance</small></div></div><div class="tg-level"><strong>Difficulté : 2/5 · Facile</strong><span class="tg-stars" aria-label="2 étoiles sur 5">★★☆☆☆</span></div><div class="tg-metrics"><span>⚔ ATQ moy. <b>2.84</b></span><span>♥ PV moy. <b>3.41</b></span><span>⚡ Coût moy. <b>3.00</b></span></div><span class="tg-faction-toggle"><span class="tg-open-label">Voir le détail</span><span class="tg-close-label">Réduire</span><span aria-hidden="true" class="tg-chevron">⌄</span></span></summary><div class="tg-faction-details"><div class="tg-specialities"><div><strong>Spécialité :</strong> Endurance et régénération</div><div><strong>Secondaire :</strong> Soins et contre-attaque</div><div><strong>Conseil :</strong> Protégez vos soutiens pour garder l’avantage sur la durée.</div></div><p class="tg-identity"><b>Doctrine :</b> Endurance et récupération de base</p><p><b>Plan de jeu :</b> Prolonger la partie pour exploiter les soins et la Régénération, puis contre-attaquer.</p><p><b>Forces :</b> 6 cartes Régénération, 3 Soins, 7 Blindage et 2 Réplication dans le deck initial.</p><p><b>Points de vigilance :</b> Régénération plafonnée à 2 PV par tour pour les unités ; supprimer les régénérants réduit la capacité de récupération.</p></div></details><details class="tg-faction tg-faction-collapsible" style="--tg-color:#76e7fd"><summary class="tg-faction-summary"><div class="tg-faction-title">${technologieFactionIconV2("nexus","guide")}<div><h2>NEXUS — LA CONSCIENCE MÉCANIQUE</h2><small>Défensif · contre-attaque</small></div></div><div class="tg-level"><strong>Difficulté : 3/5 · Intermédiaire</strong><span class="tg-stars" aria-label="3 étoiles sur 5">★★★☆☆</span></div><div class="tg-metrics"><span>⚔ ATQ moy. <b>2.88</b></span><span>♥ PV moy. <b>3.75</b></span><span>⚡ Coût moy. <b>3.16</b></span></div><span class="tg-faction-toggle"><span class="tg-open-label">Voir le détail</span><span class="tg-close-label">Réduire</span><span aria-hidden="true" class="tg-chevron">⌄</span></span></summary><div class="tg-faction-details"><div class="tg-specialities"><div><strong>Spécialité :</strong> Synergie et coordination</div><div><strong>Secondaire :</strong> Blindage et microdrones</div><div><strong>Conseil :</strong> Gérer les alliés nécessaires au bonus de Synchronisation.</div></div><p class="tg-identity"><b>Doctrine :</b> Résistance mécanisée et synergie</p><p><b>Plan de jeu :</b> Installer un terrain robuste, déclencher Synchronisation et appuyer la contre-attaque.</p><p><b>Forces :</b> 120 PV cumulés (maximum), 8 Blindage, 6 Détection, 4 Synchronisation et 3 Soins dans le deck initial.</p><p><b>Points de vigilance :</b> 37 ATQ bruts cumulés sur les cartes de coût ≤ 3 (minimum) ; quelques unités aériennes seulement (3 copies Vol).</p></div></details></section><section id="tg-comparaison" class="tg-section"><h2>Comparer l’attaque et la défense</h2><p>La Faune Ferrique a la plus haute attaque moyenne (3,28 ATQ), NEXUS la résistance moyenne la plus haute (3,75 PV), et BIOSYN le meilleur éventail de soins et de Régénération. Les capacités, le coût, le terrain et les décisions du joueur comptent autant que ces moyennes.</p><p>Une campagne antérieure de <b>9 000 parties automatisées</b> sur la V2.6.0 a donné en stratégie standard : HÉLIOS 52,1 %, Faune Ferrique 49,6 %, ASTRA 48,3 %, SPECTRE 45,3 %, BIOSYN 56,0 %, NEXUS 48,9 %. Il s’agit de parties simulées, <b>pas de statistiques de joueurs réels</b> ni d’un test répété spécialement pour V2.6.5.</p></section><section id="tg-dico" class="tg-section"><h2>Dictionnaire des capacités et des règles</h2><p>Appuyez sur un terme pour afficher son fonctionnement précis dans TECHNOLOGIE.</p><details class="tg-term"><summary>ATQ</summary><p>Force d’attaque imprimée : dégâts potentiels d’une unité en combat, avant les bonus.</p></details><details class="tg-term"><summary>PV</summary><p>Points de vie : résistance d’une unité ou santé d’une base, sans dépasser 20 PV pour la base.</p></details><details class="tg-term"><summary>⚡ Énergie</summary><p>Réserve renouvelée au début du tour avec une capacité accrue de 1 ; elle sert à payer les cartes.</p></details><details class="tg-term"><summary>Blindage</summary><p>Réduit de 1 les dégâts reçus dans chaque échange de combat (minimum 0). Les dégâts directs des technologies ne sont pas réduits par ce Blindage.</p></details><details class="tg-term"><summary>Vol</summary><p>Une unité avec Vol peut être bloquée uniquement par une unité avec Vol ou Anti-aérien.</p></details><details class="tg-term"><summary>Anti-aérien</summary><p>Permet de bloquer les unités avec Vol ; n’ajoute pas automatiquement de dégâts.</p></details><details class="tg-term"><summary>Rapidité</summary><p>Permet à une unité d’attaquer dès le tour de son déploiement.</p></details><details class="tg-term"><summary>Furtivité</summary><p>Une unité furtive n’est bloquable que par une unité avec ATQ de base ≥ 3, Détection ou Furtivité ; les restrictions de Vol restent valables.</p></details><details class="tg-term"><summary>Détection</summary><p>Permet de bloquer une unité avec Furtivité, sous réserve des autres restrictions (notamment Vol).</p></details><details class="tg-term"><summary>Percée</summary><p>Après un blocage, les dégâts de l’attaquant qui dépassent la résistance des bloqueurs sont infligés à la base.</p></details><details class="tg-term"><summary>Régénération</summary><p>Au début de votre tour, chaque unité avec Régénération contribue à restaurer 1 PV de votre base, dans la limite de 2 PV au total par tour pour ces unités.</p></details><details class="tg-term"><summary>Soins de campagne</summary><p>À l’arrivée de l’unité, restaure jusqu’à 2 PV de votre base (maximum 20).</p></details><details class="tg-term"><summary>Sabotage</summary><p>À l’arrivée, engage temporairement l’unité adverse prête dont l’ATQ effective est la plus élevée ; cela ne diminue pas directement son ATQ.</p></details><details class="tg-term"><summary>Réplication</summary><p>À l’arrivée, crée gratuitement un jeton allié 1 ATQ / 1 PV sur le terrain, sans prendre de carte du deck.</p></details><details class="tg-term"><summary>Commandement</summary><p>Les autres alliés coûtant ≤ 3 ⚡ gagnent +1 ATQ ; exception : le Commandant NEXUS donne +1 ATQ à toutes les autres unités NEXUS, quel que soit leur coût. Un même effet ne se cumule pas.</p></details><details class="tg-term"><summary>Synchronisation</summary><p>Spécifique à NEXUS : une unité qui possède cette capacité gagne +1 ATQ si au moins deux autres unités NEXUS alliées sont présentes sur le terrain ; bonus non cumulable.</p></details><details class="tg-term"><summary>Engager / prête</summary><p>Une unité engagée ne peut plus attaquer ni bloquer jusqu’à ce qu’elle redevienne prête au début de son tour.</p></details><details class="tg-term"><summary>Technologie</summary><p>Carte à effet ponctuel, éventuellement utilisable pendant la fenêtre Technologie, qui consomme de l’énergie.</p></details><details class="tg-term"><summary>Installation</summary><p>Carte persistante déployée sur le terrain, commune aux six factions dans les decks de départ.</p></details><details class="tg-term"><summary>Technologies instantanées et pile</summary><p>Pendant une fenêtre Technologie, les technologies éligibles sont résolues dans l’ordre inverse de leur ajout (dernière jouée, première résolue).</p></details></section><p class="tg-footnote">Ce guide décrit les decks par défaut. Un deck personnalisé peut modifier fortement le profil de sa faction. Les cartes NEXUS ne changent pas les règles des cinq autres factions.</p><div class="row tg-actions"><button class="btn gold" data-act="new">↶ Choisir une faction</button><button class="btn" data-act="close">Fermer</button></div>`);const el=$("modal").querySelector(".modal");if(el)el.classList.add("tg-modal");tgUpdateRecommendation();}

const LEGAL_PUBLICATION={
 publisher:'À COMPLÉTER — nom/prénom ou dénomination sociale',
 legalForm:'À COMPLÉTER forme juridique et capital si société',
 address:'À COMPLÉTER — adresse professionnelle / siège social',
 email:'À COMPLÉTER adresse e-mail de contact',
 phone:'À COMPLÉTER numéro de téléphone professionnel',
 registration:'À COMPLÉTER — SIREN/SIRET, RNE et RCS le cas échéant',
 vat:'À COMPLÉTER TVA intracommunautaire si applicable',
 director:'À COMPLÉTER directeur de la publication',
 host:'À COMPLÉTER — nom/raison sociale de l’hébergeur',
 hostAddress:'À COMPLÉTER adresse de l’hébergeur',
 hostPhone:'À COMPLÉTER téléphone de l’hébergeur',
 mediator:'À COMPLÉTER médiateur de la consommation choisi et conventionné',
 mediatorUrl:'À COMPLÉTER site internet du médiateur'
};
function legalValue(v){return `<span class="legal-placeholder">${escape(v)}</span>`}
function openLegalCenter(){openPageModal(`<div class="legal-doc"><div class="kicker">PUBLICATION PUBLIQUE / COMMERCIALE</div><h1>⚖ Centre juridique</h1><div class="legal-alert">VERSION CANDIDATE — les champs marqués « À COMPLÉTER » doivent être renseignés et les droits sur tous les contenus doivent être vérifiés avant mise en ligne commerciale.</div><div class="legal-grid"><button class="legal-card" type="button" data-act="legalnotice"><h2>Mentions légales</h2><p>Éditeur, immatriculation, contact, directeur de publication et hébergeur.</p></button><button class="legal-card" type="button" data-act="privacy"><h2>Confidentialité</h2><p>Sauvegarde locale, absence de compte et absence de traceur publicitaire dans cette version.</p></button><button class="legal-card" type="button" data-act="terms"><h2>Conditions d’utilisation</h2><p>Licence d’utilisation du jeu, responsabilités et disponibilité.</p></button><button class="legal-card" type="button" data-act="credits"><h2>Crédits & licences</h2><p>Inventaire des droits sur code, textes, illustrations, sons et polices.</p></button><button class="legal-card" type="button" data-act="sales"><h2>CGV / vente numérique</h2><p>À activer si le jeu, un abonnement ou du contenu est vendu.</p></button></div><p class="tiny">Ce centre organise les informations juridiques du produit ; il ne remplace pas la validation d’un avocat pour une exploitation commerciale à risque ou internationale.</p><button class="btn gold" data-act="close">Fermer</button></div>`);$('modal').dataset.kind='legal';modalPanel()?.classList.add('legal-modal')}
function openLegalNotice(){openPageModal(`<div class="legal-doc"><div class="kicker">INFORMATIONS LÉGALES</div><h1>Mentions légales</h1><h2>Éditeur</h2><p><b>Identité :</b> ${legalValue(LEGAL_PUBLICATION.publisher)}<br><b>Forme / capital :</b> ${legalValue(LEGAL_PUBLICATION.legalForm)}<br><b>Adresse :</b> ${legalValue(LEGAL_PUBLICATION.address)}<br><b>E-mail :</b> ${legalValue(LEGAL_PUBLICATION.email)}<br><b>Téléphone :</b> ${legalValue(LEGAL_PUBLICATION.phone)}<br><b>Immatriculation :</b> ${legalValue(LEGAL_PUBLICATION.registration)}<br><b>TVA :</b> ${legalValue(LEGAL_PUBLICATION.vat)}</p><h2>Directeur de la publication</h2><p>${legalValue(LEGAL_PUBLICATION.director)}</p><h2>Hébergement</h2><p><b>Hébergeur :</b> ${legalValue(LEGAL_PUBLICATION.host)}<br><b>Adresse :</b> ${legalValue(LEGAL_PUBLICATION.hostAddress)}<br><b>Téléphone :</b> ${legalValue(LEGAL_PUBLICATION.hostPhone)}</p><h2>Propriété intellectuelle</h2><p>Le code, les textes, graphismes, illustrations, noms, logos, sons et autres éléments du jeu sont protégés selon les droits applicables. Avant publication, l’éditeur doit disposer d’un droit d’utilisation commerciale documenté pour chaque ressource non créée directement par lui.</p><button class="btn" data-act="legal">← Centre juridique</button></div>`);$('modal').dataset.kind='legalnotice';modalPanel()?.classList.add('legal-modal')}
function openPrivacy(){openPageModal(`<div class="legal-doc"><div class="kicker">DONNÉES & CONFIDENTIALITÉ</div><h1>Politique de confidentialité</h1><p><b>Version actuelle du jeu :</b> aucune création de compte n’est requise. La progression, les decks et certaines préférences sont enregistrés localement dans le navigateur de l’utilisateur au moyen du stockage local (<code>localStorage</code>).</p><p>Le code de cette version n’intègre pas de publicité comportementale, de pixel publicitaire ni d’outil tiers de mesure d’audience. Il ne transmet pas la sauvegarde de partie à un serveur de jeu.</p><p><b>Hébergement :</b> l’hébergeur du futur site peut traiter des données techniques de connexion (par exemple adresse IP et journaux serveur) selon sa propre infrastructure et les choix de l’éditeur. Ces traitements devront être décrits ici une fois l’hébergeur choisi.</p><p><b>Contact données personnelles :</b> ${legalValue(LEGAL_PUBLICATION.email)}</p><p>Si des comptes, classements en ligne, newsletters, paiements, statistiques, publicité, support ou sauvegardes cloud sont ajoutés ultérieurement, cette politique devra être mise à jour avant leur activation et les bases légales, finalités, destinataires et durées de conservation devront être précisées.</p><button class="btn" data-act="legal">← Centre juridique</button></div>`);$('modal').dataset.kind='privacy';modalPanel()?.classList.add('legal-modal')}
function openTerms(){openPageModal(`<div class="legal-doc"><div class="kicker">CONDITIONS D’UTILISATION</div><h1>Conditions générales d’utilisation</h1><h2>Objet</h2><p>TECHNOLOGIE est un jeu de stratégie numérique. L’accès au jeu implique l’acceptation des présentes conditions d’utilisation.</p><h2>Licence d’utilisation</h2><p>L’utilisateur reçoit un droit personnel, non exclusif et non transférable d’utiliser le jeu pour son usage privé, sous réserve des droits accordés lors d’un éventuel achat. Aucun droit de propriété intellectuelle n’est transféré.</p><h2>Comportements interdits</h2><p>Sont notamment interdits : la revente non autorisée des fichiers du jeu, la suppression des mentions de droits, l’exploitation de contenus protégés hors de la licence accordée et toute utilisation illicite du service.</p><h2>Disponibilité et sauvegarde</h2><p>La progression étant enregistrée localement dans cette version, sa conservation dépend du navigateur et de l’appareil. La suppression des données du navigateur peut effacer la progression ; l’outil d’export de sauvegarde est recommandé.</p><h2>Évolution</h2><p>Les règles, équilibrages et fonctionnalités peuvent évoluer entre les versions. Les droits légaux impératifs du consommateur restent applicables.</p><h2>Contact</h2><p>${legalValue(LEGAL_PUBLICATION.email)}</p><button class="btn" data-act="legal">← Centre juridique</button></div>`);$('modal').dataset.kind='terms';modalPanel()?.classList.add('legal-modal')}
function openCredits(){openPageModal(`<div class="legal-doc"><div class="kicker">PROPRIÉTÉ INTELLECTUELLE</div><h1>Crédits & licences</h1><div class="legal-alert">À COMPLÉTER AVANT PUBLICATION : conserver pour chaque illustration, son, police et ressource externe une preuve de création, licence ou autorisation couvrant l’exploitation commerciale.</div><p><b>Conception, règles, textes et code :</b> ${legalValue('À COMPLÉTER — auteur(s)/titulaire(s) des droits')}</p><p><b>Illustrations des factions et cartes :</b> ${legalValue('À INVENTORIER origine et licence de chaque ressource')}</p><p><b>Sons / musiques :</b> ${legalValue('À INVENTORIER si ajoutés')}</p><p><b>Polices :</b> le jeu utilise actuellement principalement des polices système ; documenter toute police externe ajoutée.</p><p><b>Marque / titre :</b> effectuer une recherche d’antériorité du nom « TECHNOLOGIE » et des signes distinctifs avant dépôt ou exploitation commerciale à grande échelle.</p><button class="btn" data-act="legal">← Centre juridique</button></div>`);$('modal').dataset.kind='credits';modalPanel()?.classList.add('legal-modal')}
function openSales(){openPageModal(`<div class="legal-doc"><div class="kicker">VENTE À DISTANCE</div><h1>CGV / contenu numérique</h1><div class="legal-alert">Cette section est un canevas. Elle doit être finalisée avec le prix, le vendeur, le moyen de paiement, le médiateur et le parcours de commande réel avant toute vente.</div><h2>Vendeur</h2><p>${legalValue(LEGAL_PUBLICATION.publisher)} · ${legalValue(LEGAL_PUBLICATION.address)} · ${legalValue(LEGAL_PUBLICATION.email)}</p><h2>Produit numérique</h2><p>Décrire précisément la version vendue, ses fonctionnalités, compatibilités, restrictions techniques, modalités d’accès/téléchargement, prix TTC, moyens de paiement et durée éventuelle d’accès.</p><h2>Droit de rétractation</h2><p>Pour un contenu numérique fourni sans support matériel, si l’exécution commence immédiatement, le parcours de commande doit recueillir l’accord préalable exprès du consommateur pour commencer l’exécution et son renoncement exprès au droit de rétractation lorsque les conditions légales sont réunies. À défaut, appliquer le régime de rétractation applicable.</p><h2>Garanties et conformité</h2><p>Présenter les garanties légales applicables aux contenus et services numériques, ainsi que les informations de compatibilité et d’interopérabilité nécessaires au consommateur.</p><h2>Réclamations et médiation</h2><p>Service client : ${legalValue(LEGAL_PUBLICATION.email)}<br>Médiateur : ${legalValue(LEGAL_PUBLICATION.mediator)}<br>Site du médiateur : ${legalValue(LEGAL_PUBLICATION.mediatorUrl)}</p><button class="btn" data-act="legal">← Centre juridique</button></div>`);$('modal').dataset.kind='sales';modalPanel()?.classList.add('legal-modal')}

function rules(){
 openPageModal(`<div class="tech31-manual"><div class="kicker">MANUEL DU COMMANDANT</div><h1>Règles complètes</h1><p class="tech31-intro">Toutes les règles de TECHNOLOGIE, organisées par sujet. Les explications originales restent intégralement disponibles.</p><div class="tech31-manual-quick"><button type="button" class="btn sm" data-act="discovery">🧭 Découvrir le jeu</button><button type="button" class="btn sm" data-act="tutorial">🎓 Tutoriel interactif</button><button type="button" class="btn sm" data-act="guide">📖 Dictionnaire des compétences et des factions</button><button type="button" class="btn sm" data-act="unitcolors">🎨 Charte des couleurs des unités</button></div><p class="tech31-manual-note">Ouvrez une rubrique pour consulter ses règles détaillées. La rubrique « Notes et équilibrage » conserve aussi les précisions historiques.</p><details class="tech31-manual-group" id="rules-essentiel" open><summary><span class="tech31-manual-icon" aria-hidden="true">◎</span>Commencer : objectif et cartes<span class="tech31-expand" aria-hidden="true">⌄</span></summary><div class="tech31-manual-copy"><p><b>Victoire :</b> chaque base commence avec 20 PV. Le premier joueur reçoit 7 cartes et le second 8 cartes (compensation d’équilibrage). Vous gagnez lorsque la base adverse atteint 0 PV. Un joueur qui ne peut plus piocher perd.</p><p><b>Paquet :</b> ${DECK_SIZE} cartes, sans gisement ni carte de ressource : unités, technologies et installations. Le deck est personnalisable avec au plus 4 exemplaires par carte. Les nouveaux decks de départ intègrent les 16 unités de chaque faction ; un deck personnel déjà sauvegardé n’est pas remplacé. Dans « Deck », utilisez « Réinitialiser » pour adopter la nouvelle composition.</p><p><b>Nouvelle main :</b> au premier tour, avant de jouer une carte, vous pouvez mélanger et retirer une nouvelle main. Chaque changement réduit la taille de la main de 1 carte jusqu’au minimum de 1 carte. Les changements restent autorisés au-delà de six, avec une main d’une seule carte. Cette règle n’est pas modifiée par le correctif.</p><p><b>Énergie électrique :</b> chaque joueur a sa propre réserve d’énergie et une capacité maximale. Au premier tour, la capacité permanente est de 1 unité d’énergie. Le second joueur reçoit une seule fois +1 énergie temporaire sur son premier tour personnel, sans modifier sa capacité permanente (2 ⚡ dépensables ce tour-là). Lorsque vous jouez une carte, <b>son coût est soustrait de l’énergie disponible pour ce tour</b>. Au début de votre prochain tour, <b>la capacité maximale augmente de 1 et la réserve est entièrement rechargée à ce nouveau maximum</b>. Exemple : au tour 3, 3 unités d’énergie ; une carte à 2 laisse 1 unité ; au tour 4, votre réserve se recharge à 4 unités. L’énergie non dépensée ne s’ajoute pas au nouveau maximum.</p></div></details><details class="tech31-manual-group" id="rules-tour" ><summary><span class="tech31-manual-icon" aria-hidden="true">⚡</span>Phases, déploiement et attaque<span class="tech31-expand" aria-hidden="true">⌄</span></summary><div class="tech31-manual-copy"><p><b>Tour :</b> phase principale I, attaque, phase principale II, fin de tour. Au début de votre tour, vos unités se réactivent, votre capacité d’énergie augmente de 1 et la réserve est entièrement rechargée, puis vous piochez une carte (sauf lors de votre premier tour).</p><p><b>Terrain :</b> aucune limite fixe d’unités et aucune limite d’installations. Vous pouvez déployer autant de cartes que votre réserve disponible permet de payer pendant le tour.</p><p><b>Attaque :</b> vous choisissez autant d’unités prêtes que vous le souhaitez. Les unités nouvellement déployées ne peuvent pas attaquer (sauf « Rapidité »). Attaquer engage l’unité. <b>Retour :</b> tant que vous n’avez sélectionné aucun attaquant, le bouton « Retour à la phase principale I » permet de revenir jouer vos cartes, sans perdre d’énergie ni avancer le tour. Si des unités sont sélectionnées, désélectionnez-les d’abord. Même après avoir confirmé une attaque avec <b>0 unité</b>, le bouton de la phase principale II vous ramène à la <b>déclaration des attaquants</b>, tant qu’aucun assaut avec des unités n’a eu lieu. Vous pouvez ensuite choisir des attaquants, ou revenir à la phase principale I si aucun attaquant n’est sélectionné. Les cartes jouées et l’énergie dépensée restent inchangés.</p></div></details><details class="tech31-manual-group" id="rules-combat" ><summary><span class="tech31-manual-icon" aria-hidden="true">⚔</span>Défense, blocage et dégâts<span class="tech31-expand" aria-hidden="true">⌄</span></summary><div class="tech31-manual-copy"><p><b>Confirmation de l’attaque :</b> avant de confirmer une attaque, une fenêtre affiche le nombre d’attaquants choisis. Vous pouvez annuler ou cocher « Ne plus afficher ce message » pour confirmer directement à l’avenir. Le réglage est conservé uniquement sur cet appareil.</p><p><b>Confirmation de la défense :</b> en cliquant sur « Valider votre défense », une fenêtre permet de confirmer ou d’annuler, avec une case « Ne plus afficher ce message ». Cette préférence est indépendante de celle des attaques et peut être modifiée dans Réglages → Confirmations de combat.</p><p><b>Blocage :</b> le défenseur peut attribuer des unités disponibles aux attaquants. Plusieurs défenseurs peuvent intercepter le même attaquant ; chaque défenseur ne peut intercepter qu’un attaquant. Les unités volantes doivent être interceptées par des unités « Vol » ou « Anti-aérien ».</p><p><b>Dégâts :</b> attaquants et bloqueurs s’infligent des dégâts simultanément. Une unité meurt dès que ses dégâts reçus égalent sa résistance. Les dégâts temporaires des survivantes sont effacés à la fin du tour. Les attaquants non bloqués touchent la base.</p></div></details><details class="tech31-manual-group" id="rules-effets" ><summary><span class="tech31-manual-icon" aria-hidden="true">✚</span>Technologies et capacités<span class="tech31-expand" aria-hidden="true">⌄</span></summary><div class="tech31-manual-copy"><p><b>Réparer la base :</b> sélectionnez Nano-réparation dans votre main, puis touchez la base alliée représentée sur le terrain, son encadré en haut ou le bouton « Soigner ma base ». Un soin restaure jusqu’à 4 PV (maximum 20 PV). Si la base est déjà à 20/20 PV, ni énergie ni carte ne sont consommées.</p><p><b>Installations :</b> le Bunker orbital réduit de 1 les dégâts directs subis par votre base lors de chaque assaut. Il ne génère pas d’énergie.</p><p><b>Compétences :</b> « Blindage » réduit de 1 les dégâts subis par échange, « Percée » transmet les dégâts excédentaires à la base, « Rapidité » permet d’attaquer immédiatement.</p><p><b>Armées :</b> six factions avec infanterie humaine, forces terrestres, aériennes, navales, spatiales et commandants. Les navires maritimes et spatiaux combattent sur le même terrain que les autres unités, sans zone séparée. <b>Furtivité</b> : ne peut être bloquée que par une unité avec ATQ de base d’au moins 3, Détection ou Furtivité (les restrictions de Vol continuent à s’appliquer). <b>Commandement</b> : +1 ATQ aux autres unités alliées coûtant 3 ⚡ ou moins, bonus non cumulable. <b>Sabotage</b> : engage à l’arrivée l’ennemi prêt avec l’ATQ la plus élevée. <b>Réplication</b> : crée gratuitement une unité 1/1 sur le terrain. <b>Régénération</b> : chaque unité régénérante restaure 1 PV à la base en début de tour (2 PV maximum au total). <b>Soins de campagne</b> : +2 PV à l’arrivée.</p><p><b>Lecture des technologies en attente :</b> chaque technologie annoncée dans la pile affiche désormais son effet, son coût ⚡ et sa cible connue. Le bouton « Voir la fiche » ouvre sa description complète sans utiliser de carte ni dépenser d’énergie. Vous pouvez consulter puis décider d’activer une technologie ou de passer.</p><p><b>Technologies instantanées :</b> pendant une fenêtre Technologie, vous pouvez jouer les technologies instantanées si vous avez assez d’énergie électrique. Contre-impulsion (2 ⚡) neutralise une technologie adverse en attente ; Bouclier de phase (1 ⚡) absorbe jusqu’à 3 dégâts directs à la base lors de cet assaut. Nano-réparation, Surcadence balistique et Tir perforant sont également jouables pendant la fenêtre Technologie. Après « Laisser la technologie adversaire s’activer », « Valider l’effet » ou « Valider les effets », les effets de la pile se résolvent du dernier joué au premier (LIFO). Si une cible a disparu, l'effet devient sans effet et la carte est dépensée. <b>Important :</b> c'est une pile simplifiée : on active plusieurs technologies instantanées, puis on résout toute la pile. Il ne s'agit pas encore du système de priorité intégral du jeu de référence.</p></div></details><details class="tech31-manual-group" id="rules-historique" ><summary><span class="tech31-manual-icon" aria-hidden="true">▤</span>Notes et équilibrage<span class="tech31-expand" aria-hidden="true">⌄</span></summary><div class="tech31-manual-copy"><p><b>Robot : stratégie et équilibrage :</b> le Robot choisit ses attaques, ses blocages et certaines technologies instantanées selon la situation plutôt que de déployer ou attaquer systématiquement avec toutes ses unités. Deux ajustements ciblés : Gargouille de Chrome passe à 4 PV et Arche Quantique obtient Rapidité. L’énergie et les phases de jeu restent inchangées.</p></div></details></div>`);
 const panel=modalPanel();if(panel)panel.classList.add('tech31-manual-modal');
}

let builderQuery='',builderKind='all',builderSort='cost';
function builderFiltered(list){const q=builderQuery.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();let out=list.filter(c=>builderKind==='all'||c.kind===builderKind);if(q)out=out.filter(c=>[c.name,c.text,c.branch||'',c.ability||''].join('').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q));return out.sort((a,b)=>builderSort==='name'?a.name.localeCompare(b.name,'fr'):builderSort==='type'?(a.kind.localeCompare(b.kind)||a.cost-b.cost):(a.cost-b.cost||a.name.localeCompare(b.name,'fr')))}

function builderLiveSearch(value){builderQuery=value||'';const q=builderQuery.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();for(const row of document.querySelectorAll('#modal .catalog .catline')){const hay=(row.textContent||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();row.hidden=!!q&&!hay.includes(q)}}

function factionDisplayName(fid){
 const map={
  helios:'Empire Hélios',
  nyx:'Faune Ferrique',
  synode:'Synode Astra',
  spectre:'Réseau Spectre',
  biosyn:'Collectif Biosyn',
  nexus:'Nexus La Conscience Mécanique'
 };
 return map[fid]||FA[fid]?.name||fid;
}
function builder(){let d=deckFor(chosen);const count=id=>d.filter(x=>x===id).length;const all=allDeckCards(chosen),list=builderFiltered(all);const invalid=[...new Set(d.filter(id=>!deckCardAllowed(id,chosen)))];const units=d.filter(id=>C[id]?.kind==='unit').length,techs=d.filter(id=>C[id]?.kind==='tech').length,mods=d.filter(id=>C[id]?.kind==='module').length;openPageModal(`<div class="kicker">ATELIER DES DECKS</div><h1>Construction de deck — ${factionDisplayName(chosen)}</h1><div class="builder-toolbar"><input id="builderSearch" type="search" value="${escape(builderQuery)}" placeholder="Rechercher une carte…" aria-label="Rechercher une carte"><select id="builderKind" aria-label="Filtrer par type"><option value="all" ${builderKind==='all'?'selected':''}>Tous les types</option><option value="unit" ${builderKind==='unit'?'selected':''}>Unités</option><option value="tech" ${builderKind==='tech'?'selected':''}>Technologies</option><option value="module" ${builderKind==='module'?'selected':''}>Installations</option></select><select id="builderSort" aria-label="Trier les cartes"><option value="cost" ${builderSort==='cost'?'selected':''}>Tri : coût</option><option value="name" ${builderSort==='name'?'selected':''}>Tri : nom</option><option value="type" ${builderSort==='type'?'selected':''}>Tri : type</option></select></div><div class="builder-count-sticky"><strong>${d.length} / ${DECK_SIZE} cartes</strong><span class="tiny">▣ ${units} · ⚡ ${techs} · ⬡ ${mods}</span></div><div class="builder"><div>${d.length>DECK_SIZE?`<p class="glass" role="status">Retirez ${d.length-DECK_SIZE} carte(s) pour utiliser ce deck, ou réinitialisez-le. Aucune carte ne sera supprimée automatiquement.</p>`:''}${invalid.length?`<div class="glass" role="alert"><p>Deck non conforme : retirez les cartes interdites ci-dessous. Aucune carte ne sera supprimée automatiquement.</p>${invalid.map(id=>`<div>${escape(C[id]?.name||String(id))} (${count(id)}) <button data-act="deckminus" data-id="${escape(String(id))}">Retirer</button></div>`).join('')}</div>`:''}<div class="catalog">${list.length?list.map(c=>`<div class="catline" data-card-kind="${c.kind}" data-faction="${c.f}"><div><strong>${escape(c.name)} · ${c.cost} ⚡</strong><br><small>${c.kind==='unit'?`⚔${c.atk} · ♥${c.hp} · ${escape(c.branch||'Militaire')}`:c.kind==='module'?'Installation':'Technologie'}${c.experimental?'· 🧪 TEST':''}</small></div><div class="counter"><button data-act="deckminus" data-id="${c.id}" aria-label="Retirer ${escape(c.name)}">−</button><span>${count(c.id)}</span><button data-act="deckplus" data-id="${c.id}" aria-label="Ajouter ${escape(c.name)}" ${count(c.id)>=4||d.length>=DECK_SIZE?'disabled':''}>+</button></div></div>`).join(''):'<div class="empty">Aucune carte ne correspond à ces filtres.</div>'}</div></div><div><div class="glass"><h2>${d.length} / ${DECK_SIZE} cartes</h2><div class="help">Unités : ${units}<br>Technologies : ${techs}<br>Installations : ${mods}</div><p class="help">Maximum 4 exemplaires par carte. Utilisez la recherche et les filtres pour construire plus rapidement votre deck sur mobile.</p><div class="row"><button class="btn sm" data-act="deckreset">Réinitialiser</button><button class="btn gold" data-act="deckdone" ${!deckValid(d,chosen)?'disabled':''}>Utiliser ce deck</button></div></div><p class="tiny">Les modifications sont conservées localement dans votre navigateur.</p></div></div><button class="btn" style="margin-top:10px" data-act="close">Fermer</button>`)}
function updateDeck(op,id){let d=[...deckFor(chosen)];if(op==='reset'){if(d.length>DECK_SIZE&&!window.confirm(`Remplacer votre deck de ${d.length} cartes par le deck de départ de ${DECK_SIZE} cartes ?`))return;d=defaultDeck(chosen)}else if(op==='plus'){if(!deckCardAllowed(id,chosen))return toast('Carte interdite dans ce deck.');if(d.length>=DECK_SIZE)return toast(`Votre deck comporte déjà ${DECK_SIZE} cartes ou plus.`);if(d.filter(x=>x===id).length>=4)return toast('Maximum 4 exemplaires.');d.push(id)}else{let i=d.indexOf(id);if(i<0)return;d.splice(i,1)}saved.decks[chosen]=d;persist();builder()}

/* : Bibliothèque consultable à volonté (sans modifier le tour ni le deck). */
let codexFaction='helios',codexCategory='all',codexQuery='';
const CODEX_LABELS={flying:'Vol',armor:'Blindage',haste:'Rapidité',reach:'Anti-aérien',trample:'Percée',stealth:'Furtivité',detect:'Détection',command:'Commandement',jammer:'Sabotage',replicate:'Réplication',regen:'Régénération',medic:'Soins de campagne',sync:'Synchronisation'};
const CODEX_SORT_ORDER={unit:0,token:0,tech:1,module:2};
function collectionCounts(cards){
 const out={all:0,unit:0,tech:0,module:0};
 for(const c of cards||[]){
  if(c&&Object.prototype.hasOwnProperty.call(out,c.kind==='token'?'unit':c.kind))out[c.kind==='token'?'unit':c.kind]++;
 }
 out.all=out.unit+out.tech+out.module;
 return out;
}
function globalCollectionCounts(){
 const cards=Object.values(C);
 const unit=cards.filter(c=>c.kind==='unit'&&c.f!=='neutral').length;
 const tech=cards.filter(c=>c.kind==='tech'&&c.f==='neutral').length;
 const module=cards.filter(c=>c.kind==='module'&&c.f==='neutral').length;
 return {unit,tech,module,common:tech+module,all:unit+tech+module};
}
function codexCards(){
 return Object.values(C).filter(c=>(c.kind==='unit'||c.kind==='token')&&c.f===codexFaction||c.f==='neutral'&&(c.kind==='tech'||c.kind==='module')).sort((a,b)=>(CODEX_SORT_ORDER[a.kind]??4)-(CODEX_SORT_ORDER[b.kind]??4)||a.cost-b.cost||a.name.localeCompare(b.name,'fr'));
}
function codexFiltered(){
 const query=codexQuery.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr').trim();
 return codexCards().filter(c=>{
  if(codexCategory!=='all'&&(c.kind==='token'?'unit':c.kind)!==codexCategory)return false;
  if(!query)return true;
  const combined=[c.name,c.branch||'',c.text||'',c.ability||'',cardKindLabel(c),...(c.ability||'').split(',').map(a=>CODEX_LABELS[a]||a)].join('').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr');
  return combined.includes(query);
 });
}
function codexTile(c){
 const label=(c.kind==='token'?cardKindLabel(c)+' · générée en jeu':c.kind==='unit'?(c.branch||cardKindLabel(c)):cardKindLabel(c)+' commune')+(c.experimental?'· 🧪 TEST':'');
 const caps=(c.ability||'').split(',').map(a=>a.trim()).filter(Boolean).map(a=>CODEX_LABELS[a]||a);
 const capTags=caps.length?caps.map(a=>`<span class="codex-cap-tag">${escape(a)}</span>`).join(''):'<span class="codex-cap-none">Aucune capacité spéciale</span>';
 const summary=(c.text||'').trim();
 const extra=(c.kind==='unit'||c.kind==='token')
  ?`<div class="codex-card-sub">⚔ ${c.atk} ATQ &nbsp;·&nbsp; ♥ ${c.hp} PV</div><div class="codex-capabilities"><span class="codex-cap-heading">Capacités</span><span class="codex-cap-tags">${capTags}</span></div>${summary?`<div class="codex-cap-summary" title="${escape(summary)}">${escape(summary)}</div>`:''}`
  :`<div class="codex-card-sub">${escape(c.id==='t8'?cardReadSummary(c):summary.slice(0,85))}${c.id!=='t8'&&summary.length>85?'…':''}</div>`;
 return `<article class="codex-card" data-card-kind="${c.kind}" data-faction="${c.f}" aria-label="${escape(c.name)}"><div class="codex-card-art">${artwork(c)||art(c)}</div><span class="codex-card-price">⚡ ${c.cost}</span><div class="codex-card-copy"><span class="codex-card-title">${escape(c.name)}</span><span class="codex-card-type">${escape(label)}</span>${extra}<button type="button" class="codex-card-action" data-act="codexdetail" data-id="${c.id}" aria-label="Voir la fiche complète de ${escape(c.name)}">Voir la fiche ↗</button></div></article>`;
}
function codexRefresh(){
 const el=$('codexGrid'),count=$('codexResults');if(!el)return;
 const cards=codexFiltered();
 const visible=collectionCounts(cards);
 const plural=(n,singular,plural)=>`${n} ${n===1?singular:plural}`;
 count.textContent=`${plural(visible.all,'carte affichée','cartes affichées')} · ${plural(visible.unit,'unité','unités')} + ${plural(visible.tech,'technologie','technologies')} + ${plural(visible.module,'installation','installations')}`;
 el.innerHTML=cards.length?cards.map(codexTile).join(''):'<div class="codex-empty">Aucune carte ne correspond à cette recherche.</div>';
}
function codexOpen(faction){
 codexFaction=FA[faction]?faction:(game?.p?.fid&&FA[game.p.fid]?game.p.fid:FA[chosen]?chosen:'helios');
 codexCategory='all';codexQuery='';codexRender();
}
function codexRender(){
 const tabs=Object.entries(FA).map(([id,f])=>`<button type="button" class="codex-faction ${id===codexFaction?'active':''}" style="--faction:${f.color}" data-act="codexfaction" data-id="${id}" aria-pressed="${id===codexFaction}">${technologieFactionIconV2(id,"codex")}${escape(f.short)}</button>`).join('');
 const totals=collectionCounts(codexCards());
 const common=totals.tech+totals.module;
 const filters=[['all',`Toutes (${totals.all})`],['unit',`Unités (${totals.unit})`],['tech',`Technologies (${totals.tech})`],['module',`Installations (${totals.module})`]].map(([id,name])=>`<button type="button" class="codex-filter ${codexCategory===id?'active':''}" data-act="codexfilter" data-id="${id}" aria-pressed="${codexCategory===id}">${name}</button>`).join('');
 openPageModal(`<div class="encyclopedia" role="region" aria-label="Encyclopédie des cartes"><div class="codex-headbar"><span class="kicker">TECHNOLOGIE · ENCYCLOPÉDIE</span><button type="button" class="btn sm" data-act="close" aria-label="Fermer l’encyclopédie">✕ Fermer</button></div><div class="codex-heading"><h1>📚 Collection des cartes</h1><p class="codex-intro">Explorez les cartes de chaque faction, leurs unités auxiliaires générées en jeu, plus les ${common} cartes communes. Consultation gratuite, même pendant une partie.</p><button type="button" class="btn sm" data-act="unitcolors">🎨 Couleurs des unités par faction</button></div><div class="codex-factions" aria-label="Choisir une faction">${tabs}</div><div class="codex-tools"><input id="codexSearch" class="codex-search" type="search" placeholder="Rechercher une carte, une capacité…" aria-label="Rechercher dans la collection" value="${escape(codexQuery)}" autocomplete="off"><div class="codex-categories" aria-label="Type de carte">${filters}</div></div><div class="codex-summary" id="codexResults" aria-live="polite"></div><div class="codex-grid" id="codexGrid"></div><p class="codex-note">Les technologies et installations sont communes aux six factions. Les unités auxiliaires sont générées pendant une partie et ne peuvent pas être ajoutées aux decks. Les fiches permettent de consulter les illustrations complètes.</p></div>`);
 $('modal').dataset.kind='encyclopedia';modalPanel().classList.add('encyclopedia-modal');codexRefresh();
}
function codexDetail(id){
 const c=C[id];if(!c||!codexCards().some(x=>x.id===id))return;
 const kind=c.kind==='token'?cardKindLabel(c)+' · générée en jeu':c.kind==='unit'?cardKindLabel(c)+(c.branch?' · '+c.branch:''):cardKindLabel(c)+' commune';
 const caps=(c.ability||'').split(',').filter(Boolean).map(x=>CODEX_LABELS[x]||x);
 const f=(c.kind==='unit'||c.kind==='token')?FA[c.f]:null;
 openPageModal(`${modalCloseButtonHTML('Fermer la fiche et revenir aux cartes','codexback')}<div class="encyclopedia codex-detail"><div class="codex-detail-nav"><button type="button" class="btn sm" data-act="codexhome">⌂ Accueil</button></div><div class="codex-detail-scroll" role="region" aria-label="Contenu de la fiche" tabindex="0"><div class="kicker" style="margin-top:12px">${escape(f?.name||'CARTES COMMUNES')} · FICHE COMPLÈTE</div><h1>${escape(c.name)}</h1><div class="codex-bigart ${(c.kind==='unit'||c.kind==='token')?'':'codex-wideart'}">${directArtwork(c)}</div><div class="row"><span class="pill">${escape(kind)}</span><span class="pill goldpill">⚡ ${c.cost} énergie</span>${(c.kind==='unit'||c.kind==='token')?`<span class="pill">⚔ ${c.atk} attaque</span><span class="pill">♥ ${c.hp} PV</span>`:''}</div><p class="codex-desc">${escape(c.text||'Aucune capacité spéciale.')}</p>${c.f==='biosyn'&&c.species?`<p class="codex-desc"><b>Espèce :</b> ${escape(c.species)} · <b>Rôle :</b> ${escape(c.role||'')}</p>`:''}${caps.length?`<p class="codex-desc"><b>Capacités :</b> ${escape(caps.join('·'))}</p>`:''}${cardAbilityExplanations(c)}<p class="codex-note">Cette fiche est consultative : ni énergie dépensée, ni carte jouée, ni modification du tour.</p></div><div class="codex-detail-actions"><button type="button" class="btn gold" data-act="codexback">← Retour aux cartes</button>${game?'<button type="button" class="btn" data-act="resume">Reprendre la partie</button>':''}</div></div>`);
 $('modal').dataset.kind='encyclopediaDetail';modalPanel().classList.add('encyclopedia-modal','codex-modal-detail');
}


function directArtwork(c){
 const id=c?.id;if(!id)return art(c);
 const source=embeddedMediaNode('full',id)||embeddedMediaNode('thumb',id);
 const url=source?.dataset.src||(source?.textContent?.trim()?'data:image/webp;base64,'+source.textContent.trim():null);
 if(url)return `<img class="photo-game" alt="Illustration de ${escape(c.name)}" src="${url}" loading="lazy" decoding="async">`;
 return art(c)||'<div class="empty">Illustration indisponible</div>';
}
function openCardInfo(c,team=null,unit=null){
 if(!c)return;
 const f=FA[c.f]||{name:'TECHNOLOGIE'};
 const kindLabel=cardKindLabel(c).toUpperCase();
 const caps=(c.ability||'').split(',').map(v=>v.trim()).filter(Boolean);
 let stats='';
 if(cardIsUnit(c)){
  const currentAtk=unit&&team?atk(unit,side(team)):c.atk;
  const currentHp=unit?Math.max(0,unit.hp-unit.dmg):c.hp;
  const maxHp=unit?unit.hp:c.hp;
  stats=`<span class="pill">⚔ ${currentAtk}</span><span class="pill">♥ ${currentHp}/${maxHp}</span>`;
 }
 openModal(`<div class="info-card-close-row">${modalCloseButtonHTML('Fermer la fiche')}</div>
 <div class="kicker">${escape(f.name)} · ${kindLabel}</div>
 <h1>${escape(c.name)}</h1>
 <div class="info-card-art">${directArtwork(c)}</div>
 <div class="info-card-stats row"><span class="pill goldpill">⚡ ${c.cost}</span>${stats}</div>
 ${cardSpecificDetail(c)}
 ${cardAbilityExplanations(c)}
 <div class="info-card-footer"><button type="button" class="btn gold" data-act="close">Fermer</button></div>`);
 const modal=$('modal')?.querySelector('.modal');if(modal)modal.classList.add('info-card-modal');
}

function inspectHand(index){if(!game||!Number.isSafeInteger(index))return;const id=game.p.hand[index],c=C[id];if(!c)return;openCardInfo(c)}
// Animation visuelle uniquement : aucune mutation d'une partie ni de l'IA.
let pendingPlayCardFx=null;
function capturePlayCardFx(index,c){
 if(!fxAllowed()||!c)return null;
 const src=document.querySelector(`.hand [data-act="hand"][data-i="${index}"]`);if(!src)return null;
 const r=src.getBoundingClientRect();if(!r.width||!r.height)return null;
 const ghost=src.cloneNode(true);ghost.classList.add('play-card-ghost');ghost.classList.toggle('fx-tech',c.kind==='tech');ghost.classList.remove('selected');ghost.removeAttribute('data-act');ghost.removeAttribute('data-i');ghost.setAttribute('aria-hidden','true');ghost.querySelectorAll('[data-act]').forEach(n=>n.removeAttribute('data-act'));
 Object.assign(ghost.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',minWidth:r.width+'px'});document.body.appendChild(ghost);setTimeout(()=>ghost.remove(),2500);
 return {ghost,kind:c.kind,name:c.name,id:c.id,start:{left:r.left,top:r.top,width:r.width,height:r.height}};
}
function discardPlayCardFx(fx){try{fx?.ghost?.remove()}catch{}}
function queuePlayCardFx(fx,extra={}){if(!fx)return;if(pendingPlayCardFx?.ghost!==fx.ghost)discardPlayCardFx(pendingPlayCardFx);pendingPlayCardFx={...fx,...extra}}

let pendingRecenter=null;
function queueRecenter(kind,uid=null,team='p'){pendingRecenter={kind,uid,team}}
function performPendingRecenter(){const r=pendingRecenter;pendingRecenter=null;if(!r)return;let el=null;if(r.kind==='unit'&&r.uid!=null)el=$('fieldSection')?.querySelector(`.terrain-card[data-team="${r.team}"][data-uid="${r.uid}"]`);else if(r.kind==='base')el=$('fieldSection')?.querySelector(r.team==='p'?'.base-station.friendly':'.base-station:not(.friendly)');if(!el)return;try{el.scrollIntoView({behavior:fxAllowed()?'smooth':'auto',block:'center',inline:'center'})}catch{el.scrollIntoView()}el.classList.add('recenter-flash');setTimeout(()=>el.classList.remove('recenter-flash'),700)}

function playCardFxAfterRender(){const fx=pendingPlayCardFx;pendingPlayCardFx=null;if(!fx?.ghost?.isConnected)return;if(!fxAllowed()){discardPlayCardFx(fx);return}
 requestAnimationFrame(()=>{
  const ghost=fx.ghost,s=fx.start;let target=null,targetClass='fx-card-landed';
  if(fx.kind==='unit'&&Number.isSafeInteger(fx.uid))target=document.querySelector(`.terrain-card[data-team="p"][data-uid="${fx.uid}"]`);
  else if(fx.kind==='module'){const belts=document.querySelectorAll('#fieldSection.belt');const player=belts[belts.length-1];target=player?.querySelector('.board-icons.pill:last-child')||player?.querySelector('.board-icons');targetClass='fx-module-landed';}
  if(fx.kind==='tech'){
   const cx=innerWidth/2,cy=innerHeight*.44,dx=cx-(s.left+s.width/2),dy=cy-(s.top+s.height/2);
   const anim=ghost.animate([{transform:'translate(0,0) scale(1)',opacity:1},{offset:.62,transform:`translate(${dx}px,${dy}px) scale(1.08)`,opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.72)`,opacity:0}],{duration:620,easing:'cubic-bezier(.22,.78,.2,1)'});
   anim.onfinish=()=>{discardPlayCardFx(fx);const burst=document.createElement('div');burst.className='play-tech-burst';burst.setAttribute('aria-hidden','true');document.body.appendChild(burst);setTimeout(()=>burst.remove(),700)};return;
  }
  if(!target){discardPlayCardFx(fx);return}const r=target.getBoundingClientRect(),dx=(r.left+r.width/2)-(s.left+s.width/2),dy=(r.top+r.height/2)-(s.top+s.height/2),scale=Math.max(.35,Math.min(1.05,r.width/s.width));
  const anim=ghost.animate([{transform:'translate(0,0) scale(1)',opacity:1},{offset:.78,transform:`translate(${dx}px,${dy}px) scale(${scale*1.04})`,opacity:.96},{transform:`translate(${dx}px,${dy}px) scale(${scale})`,opacity:0}],{duration:560,easing:'cubic-bezier(.2,.75,.2,1)'});
  anim.onfinish=()=>{discardPlayCardFx(fx);target.classList.add(targetClass);setTimeout(()=>target.classList.remove(targetClass),620)};
 });
}

function animScale(){return uiPrefs.animSpeed==='fast'?.65:uiPrefs.animSpeed==='cinematic'?1.45:1}
function animMs(ms){return Math.max(40,Math.round(ms*animScale()))}
function fxAllowed(){return fxEnabledState&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
function fxCoordinates(el,field){if(!el||!field)return null;const a=el.getBoundingClientRect(),b=field.getBoundingClientRect();return {x:a.left+a.width/2-b.left,y:a.top+a.height/2-b.top}}
function fxCollect(){const field=$('fieldSection');if(!field||!game)return null;
 const state={p:{},a:{},bases:{},turn:game.turn,factions:game.p.fid+'|'+game.a.fid};
 for(const card of field.querySelectorAll('.terrain-card[data-uid][data-team]')){const team=card.dataset.team,uid=card.dataset.uid;if(state[team])state[team][uid]=fxCoordinates(card,field)}
 state.bases.p=fxCoordinates(field.querySelector('.base-station.friendly'),field);
 state.bases.a=fxCoordinates(field.querySelector('.base-station:not(.friendly)'),field);
 return state;
}
function fxPoint(state,team,uid,base){return base?state?.bases?.[team]:state?.[team]?.[String(uid)]}
function fxTrimPoints(a,b,trimA=0,trimB=0){if(!a||!b)return null;const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;if(len<=trimA+trimB+8)return{start:{x:a.x,y:a.y},end:{x:b.x,y:b.y},mid:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},len};const ux=dx/len,uy=dy/len;const start={x:a.x+ux*trimA,y:a.y+uy*trimA},end={x:b.x-ux*trimB,y:b.y-uy*trimB};return{start,end,mid:{x:(start.x+end.x)/2,y:(start.y+end.y)/2},len:Math.hypot(end.x-start.x,end.y-start.y)}}
function fxSvgLine(layer,a,b,cls,impact=false){if(!a||!b)return;
 const NS='http://www.w3.org/2000/svg',line=document.createElementNS(NS,'line');
 line.setAttribute('x1',a.x);line.setAttribute('y1',a.y);line.setAttribute('x2',b.x);line.setAttribute('y2',b.y);line.setAttribute('class',cls);
 if(cls.includes('fx-beam-path')){const length=Math.hypot(b.x-a.x,b.y-a.y);line.style.strokeDasharray=String(length);line.style.strokeDashoffset=String(length);line.style.setProperty('-fx-beam-length',String(length));}
 layer.appendChild(line);
 if(impact){const circle=document.createElementNS(NS,'circle');circle.setAttribute('cx',b.x);circle.setAttribute('cy',b.y);circle.setAttribute('r','6');circle.setAttribute('class','fx-beam-impact'+(cls.includes('blocked')?'blocked':''));layer.appendChild(circle)}
}
function fxLayer(name){const field=$('fieldSection');if(!field)return null;
 field.querySelectorAll('.'+CSS.escape(name)).forEach(el=>el.remove());
 const layer=document.createElementNS('http://www.w3.org/2000/svg','svg');layer.setAttribute('class',name);layer.setAttribute('aria-hidden','true');layer.setAttribute('width','100%');layer.setAttribute('height','100%');
 layer.style.position='absolute';layer.style.inset='0';layer.style.width='100%';layer.style.height='100%';layer.style.pointerEvents='none';
 layer.setAttribute('viewBox',`0 0 ${Math.max(1,field.clientWidth)} ${Math.max(1,field.clientHeight)}`);layer.setAttribute('preserveAspectRatio','none');field.appendChild(layer);return layer;
}
function fxDestroy(point){if(!point||!fxAllowed())return;const field=$('fieldSection');if(!field)return;
 const burst=document.createElement('div');burst.className='fx-burst';burst.setAttribute('aria-hidden','true');burst.style.left=point.x+'px';burst.style.top=point.y+'px';burst.innerHTML='<span>✕</span>';field.appendChild(burst);setTimeout(()=>burst.remove(),animMs(1000));
}
function fxDrawBlocks(state){if(!fxAllowed()||game?.phase!=='block')return;
 const layer=fxLayer('fx-block-layer');if(!layer)return;
 for(const [att,defenders] of Object.entries(ui.blocks||{})){if(!Array.isArray(defenders))continue;
  for(const uid of defenders){const a=fxPoint(state,'p',uid,false),b=fxPoint(state,'a',att,false);if(!a||!b)continue;const seg=fxTrimPoints(a,b,34,34);if(!seg)continue;fxSvgLine(layer,seg.start,seg.end,'fx-block-path');
   const shield=document.createElementNS('http://www.w3.org/2000/svg','circle');shield.setAttribute('cx',seg.mid.x);shield.setAttribute('cy',seg.mid.y);shield.setAttribute('r','6');shield.setAttribute('class','fx-block-shield');layer.appendChild(shield);
  }
 }
}
function fxAfterRender(previous){const next=fxCollect();fxSnapshot=next;if(!next||!fxAllowed())return;
 // Aucune fausse animation lors du lancement, de la reprise, ou du simple rafraîchissement de l'interface.
 if(previous&&previous.factions===next.factions&&next.turn>=previous.turn){
  for(const team of ['p','a']){
   for(const uid of Object.keys(next[team]))if(!previous[team][uid]){
    const card=$('fieldSection')?.querySelector(`.terrain-card[data-team="${team}"][data-uid="${uid}"]`);card?.classList.add('fx-spawn');
   }
   for(const uid of Object.keys(previous[team]))if(!next[team][uid])fxDestroy(previous[team][uid]);
  }
 }
 fxDrawBlocks(next);
}

function showDamageNumbers(cue){if(!cue||!fxAllowed())return;const field=$('fieldSection');if(!field)return;for(const hit of cue.damageMarks||[]){const point=fxPoint(fxSnapshot,hit.team,hit.uid,false)||fxPoint(cue.origin,hit.team,hit.uid,false);if(!point)continue;const n=document.createElement('div');n.className='fx-damage-float';n.textContent='−'+hit.amount;n.style.left=point.x+'px';n.style.top=point.y+'px';field.appendChild(n);setTimeout(()=>n.remove(),animMs(1050))}if(cue.damage>0){const point=fxPoint(fxSnapshot,cue.baseTarget,null,true)||fxPoint(cue.origin,cue.baseTarget,null,true);if(point){const n=document.createElement('div');n.className='fx-damage-float base';n.textContent='♥ −'+cue.damage;n.style.left=point.x+'px';n.style.top=point.y+'px';field.appendChild(n);setTimeout(()=>n.remove(),animMs(1050))}}}

function showCombatFx(cue){const fieldPulse=$('fieldSection');if(fieldPulse&&fxAllowed()){fieldPulse.classList.remove('combat-pulse');void fieldPulse.offsetWidth;fieldPulse.classList.add('combat-pulse');setTimeout(()=>fieldPulse.classList.remove('combat-pulse'),animMs(760))}const el=$('combatFx');if(!el||!cue||!fxAllowed())return;showDamageNumbers(cue);
 el.className='combat-fx active fx-visual-active'+(cue.side==='p'?'player-strike':'enemy-strike')+(cue.damage===0?'fx-blocked-only':'');
 const blockCount=(cue.links||[]).filter(v=>v.blocked).length;
 const label=document.createElement('span');label.className='combat-fx-label';label.textContent=`⚔ ${cue.count} attaquant${cue.count>1?'s':''} · 🛡 ${blockCount} blocage${blockCount>1?'s':''} · ♥ −${cue.damage} PV directs`;el.appendChild(label);
 const layer=document.createElementNS('http://www.w3.org/2000/svg','svg');layer.setAttribute('class','fx-beam-layer');layer.setAttribute('viewBox',`0 0 ${Math.max(1,el.clientWidth)} ${Math.max(1,el.clientHeight)}`);layer.setAttribute('preserveAspectRatio','none');el.appendChild(layer);
 let shown=0;
 for(const link of cue.links||[]){if(shown>=12)break;
  const a=fxPoint(fxSnapshot,link.from,link.uid,false)||fxPoint(cue.origin,link.from,link.uid,false);
  const b=fxPoint(fxSnapshot,link.to,link.target,link.base)||fxPoint(cue.origin,link.to,link.target,link.base);
  if(!a||!b)continue;
  const seg=fxTrimPoints(a,b,40,40);if(!seg)continue;
  fxSvgLine(layer,seg.start,seg.end,'fx-beam-path'+(cue.side==='a'?'enemy':'')+(link.blocked?'blocked':''),true);shown++;
 }
 setTimeout(()=>{if(el.isConnected){el.className='combat-fx';el.replaceChildren()}},animMs(1150));
}

let longPressTimer=null,longPressStart=null,longPressTriggered=false;
function closeLongPressZoom(){clearTimeout(longPressTimer);longPressTimer=null;longPressTriggered=false;const z=$('longpressZoom');if(z){z.classList.add('hidden');z.setAttribute('aria-hidden','true');z.replaceChildren()}}
function openLongPressZoom(c){if(!c)return;const z=$('longpressZoom');if(!z)return;haptic('tap');const f=FA[c.f]||{name:'TECHNOLOGIE'};z.innerHTML=`<div class="longpress-zoom-card" role="dialog" aria-modal="true" aria-label="${escape(c.name)}"><div class="modal-close-row">${modalCloseButtonHTML('Fermer la carte','closelongzoom')}</div><div class="zoom-art">${directArtwork(c)}</div><div class="kicker">${escape(f.name)} · ${escape(cardKindLabel(c).toUpperCase())}</div><h2>${escape(c.name)}</h2><p class="help">${escape(c.text)}</p><p class="highlight">${cardIsUnit(c)?`⚔ ${c.atk} · ♥ ${c.hp} · `:''}⚡ ${c.cost}</p><button type="button" class="btn gold" data-act="closelongzoom">Fermer</button></div>`;z.classList.remove('hidden');z.setAttribute('aria-hidden','false')}
function startLongPress(el,e){
 clearTimeout(longPressTimer);
 longPressTriggered=false;
 longPressStart=null;
 return;
}
function cancelLongPress(e){
 clearTimeout(longPressTimer);
 longPressTimer=null;
 longPressStart=null;
 return;
}
function selectedUnitActionBar(){
 if(!game||!ui.unitPick)return '';
 const unit=side(ui.unitPick.team).units.find(u=>u.uid===ui.unitPick.uid);if(!unit)return '';
 const c=C[unit.id],owner=side(ui.unitPick.team),hp=Math.max(0,unit.hp-unit.dmg);
 const sideLabel=ui.unitPick.team==='p'?'Votre '+cardKindLabel(c).toLowerCase():cardKindLabel(c)+' adverse';
 return `<div class="card-action-bar" id="selectedUnitBar"><div class="card-action-main"><div class="card-action-preview">${artwork(c)||art(c)}</div><div class="card-action-info"><strong>${escape(c.name)}</strong><span>${sideLabel} · ⚔ ${atk(unit,owner)} · ♥ ${hp}/${unit.hp}</span><span class="tiny">Touchez “Voir la fiche” pour ouvrir les détails.</span></div></div><div class="card-action-buttons"><button class="btn sm gold" data-act="inspectunit">Voir la fiche</button><button class="btn sm" data-act="cancelunitselect">Fermer</button></div></div>`;
}

function modalInspect(){let u=side(ui.inspect.team).units.find(a=>a.uid===ui.inspect.uid);if(!u)return;let c=C[u.id],owner=side(ui.inspect.team),hp=Math.max(0,u.hp-u.dmg),caps=(c.ability||'').split(',').map(v=>v.trim()).filter(Boolean);openModal(`<div class="modal-close-row">${modalCloseButtonHTML('Fermer la fiche')}</div><div class="kicker">${ui.inspect.team==='p'?'VOTRE UNITÉ':'UNITÉ ADVERSE'} · ${escape(FA[c.f]?.name||'')}</div><h1>${escape(c.name)}</h1><p class="tiny">${escape(cardKindLabel(c)+(c.branch?' · '+c.branch:''))}</p><div class="inspect-preview terrain-inspect-preview">${directArtwork(c)}</div><div class="terrain-inspect-meta"><span class="pill">⚔ ${atk(u,owner)} ATQ</span><span class="pill">♥ ${hp}/${u.hp}</span><span class="pill goldpill">⚡ ${c.cost}</span></div>${cardSpecificDetail(c)}${cardAbilityExplanations(c)}<button class="btn gold" data-act="close">Fermer</button>`);const modal=$('modal')?.querySelector('.modal');if(modal)modal.classList.add('terrain-inspect-modal')}
function finishedModal(){if(!v02Training()&&!v02Reports.has(game))return;const p=game.p.hp,a=game.a.hp,w=game.winner;openModal(`<div class="modal-close-row">${modalCloseButtonHTML('Fermer le rapport de mission')}</div><div class="kicker">RAPPORT DE MISSION</div><h1>${w==='p'?'VICTOIRE !':w==='a'?'DÉFAITE':'ÉGALITÉ'}</h1><p class="muted">Votre base : ${p} PV · Base adverse : ${a} PV.</p>${v02Training()?'':v03Archives.has(game)?'<p role="status">Résultat historique restauré, sans nouveau comptage.</p>':'<p role="status">Résultat enregistré.</p>'}<div class="row"><button class="btn gold" data-act="new">Recommencer</button><button class="btn" data-act="close">Voir le terrain</button></div>`)}

// — sauvegardes portables. Ne modifie aucune règle de jeu.
function openBackup(){
 const current=game&&FA[game.p?.fid]?FA[game.p.fid].short+'contre'+FA[game.a.fid].short+', tour'+game.turn:'Aucune partie en cours';
 const decks=Object.keys(saved.decks||{}).filter(f=>Array.isArray(saved.decks[f])).length;
 openPageModal(`<div class="kicker">SAUVEGARDES PORTABLES</div><h1>Sauvegardes</h1><p class="help">Exportez ou restaurez votre progression, votre partie et vos decks entre vos fichiers TECHNOLOGIE.</p><div class="backup-summary"><strong>Partie :</strong> ${escape(current)}<div class="tiny">${decks} deck(s) personnalisé(s) · ${saved.stats.win} victoire(s) · ${saved.stats.loss} défaite(s)</div></div><div class="backup-actions"><button type="button" class="btn gold" data-act="backup-export">⬇ Exporter ma sauvegarde (.json)</button><button class="btn" data-act="backup-source">Exporter la source importée</button><button class="btn" data-act="backup-previous">Exporter l’état avant import</button><label class="backup-import-label" for="backupImportFile">⬆ Importer un fichier de sauvegarde</label><input type="file" id="backupImportFile" accept=".json,application/json" aria-label="Importer une sauvegarde TECHNOLOGIE"></div><p class="help">L'importation remplacera uniquement la progression de <strong>Web45</strong>, après validation. L’ancien jeu et Web45 ne se synchronisent pas. L’export format 1 ne contient pas les préférences ni la progression des tutoriels.</p><p class="tiny">Les images et le fichier HTML ne sont pas inclus dans la sauvegarde. Conservez le fichier JSON dans vos téléchargements.</p>`);
 const el=modalPanel();if(el)el.classList.add('backup-modal');
}
function exportBackup(){
 try{
  // Export portable depuis la dernière révision canonique confirmée, jamais depuis un tutoriel ou un état mémoire périmé.
  const d=JSON.parse(localStorage.getItem(STORE));
  const payload={kind:BACKUP_KIND,format:1,gameVersion:GAME_VERSION,exportedAt:new Date().toISOString(),decks:d.decks,stats:d.stats,game:d.game};
  const file=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
  const url=URL.createObjectURL(file),a=document.createElement('a');
  a.href=url;a.download='TECHNOLOGIE_sauvegarde_'+new Date().toISOString().slice(0,10)+'.json';
  a.style.display='none';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  toast('Export demandé: vérifiez le fichier JSON dans vos téléchargements.');
 }catch(e){toast('Export impossible sur ce navigateur:'+String(e?.message||e));}
}
async function exportV03Archive(previous){
 try{
  const verified=await WEB45.importGate.readArchive();
  if(!verified){if(WEB45.active())toast('Archive indisponible ou non vérifiable.');return;}
  const data=verified.row.prior.data;
  const bytes=previous?JSON.stringify({kind:BACKUP_KIND,format:1,gameVersion:GAME_VERSION,exportedAt:new Date().toISOString(),
    decks:data.decks,stats:data.stats,game:data.game},null,2):verified.bytes;
  const u=URL.createObjectURL(new Blob([bytes],{type:'application/json'})),a=document.createElement('a');
  a.href=u;a.download=previous?'TECHNOLOGIE_V03_avant_import.json':'TECHNOLOGIE_V03_source_originale.json';
  document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(u),30000);
  toast('Export demandé. Aucune restauration effectuée.');
 }catch(e){if(WEB45.active())toast('Export impossible : '+String(e.message||e));}
}
function validateBackup(raw){
 // Format 1 est maintenu pour l'interopérabilité des sauvegardes antérieures.
 // Toute vérification est effectuée sur une copie avant d'écrire le stockage.
 const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
 const integer=(n,lo,hi)=>Number.isSafeInteger(n)&&n>=lo&&n<=hi;
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const card=(id,f)=>typeof id==='string'&&own(C,id)&&C[id]&&
   (C[id].kind!=='unit'||C[id].f===f);
 const cards=(a,f,limit)=>Array.isArray(a)&&a.length<=limit&&a.every(id=>card(id,f));
 const fail=msg=>{throw Error(msg)};
 if(!plain(raw)||raw.kind!==BACKUP_KIND||raw.format!==1)fail('Format de sauvegarde non reconnu.');
 if(!plain(raw.stats)||!integer(raw.stats.win,0,100000000)||!integer(raw.stats.loss,0,100000000))fail('Statistiques de sauvegarde invalides.');
 if(!plain(raw.decks))fail('Liste des decks invalide.');
 const decks={};
 for(const [f,ids] of Object.entries(raw.decks)){
  if(!own(FA,f)||!storedDeckValid(ids,f))fail('Deck incorrect ou carte interdite:'+f);
  const counts=Object.create(null);
  for(const id of ids){counts[id]=(counts[id]||0)+1;if(counts[id]>4)fail('Plus de 4 exemplaires:'+id)}
  decks[f]=ids.slice();
 }
 let restored=null;
 if(raw.game!==null){
  const g=raw.game;
  if(!plain(g)||!plain(g.p)||!plain(g.a)||!integer(g.turn,1,100000)||!integer(g.uid,0,10000000)||
     !['main1','main2','select_attack','block','reaction','ai','finished'].includes(g.phase))fail('Données de partie invalides.');
  if(g.winner!==undefined&&g.winner!==null&&!['p','a','draw'].includes(g.winner))fail('Vainqueur invalide.');
  if(g.counted!==undefined&&typeof g.counted!=='boolean')fail('Statut de victoire invalide.');
  if(g.emptyAttackConfirmed!==undefined&&typeof g.emptyAttackConfirmed!=='boolean')fail('Statut des attaques invalide.');
  if(g.aiStage!==undefined&&g.aiStage!==null&&!['pre','post','defense'].includes(g.aiStage))fail('Étape adverse invalide.');
  if(g.mulligans!==undefined&&!integer(g.mulligans,0,100000))fail('Nombre de changements de main invalide.');
  if(g.secondSeatBonusV2527!==undefined&&typeof g.secondSeatBonusV2527!=='boolean')fail('Bonus du second joueur invalide.');
  if(g.seq!==undefined&&!integer(g.seq,0,10000000))fail('Séquence de pile invalide.');
  const seenUID=new Set();
  for(const x of [g.p,g.a]){
   if(!own(FA,x.fid)||!integer(x.hp,0,20)||!integer(x.gold,0,100000)||
      !integer(x.goldMax,0,100000)||!integer(x.turns,0,100000)||
      !cards(x.deck,x.fid,LEGACY_DECK_LIMIT)||!cards(x.hand,x.fid,LEGACY_DECK_LIMIT)||[...x.deck,...x.hand].some(id=>!deckCardAllowed(id,x.fid))||
      !Array.isArray(x.units)||x.units.length>250||!Array.isArray(x.mods)||x.mods.length>250||
      !x.mods.every(id=>typeof id==='string'&&own(C,id)&&C[id].kind==='module')||
      (x.shield!==undefined&&!integer(x.shield,0,100000)))fail('Joueur invalide dans la sauvegarde.');
   for(const u of x.units){
    if(!plain(u)||!own(C,u.id)||!['unit','token'].includes(C[u.id].kind)||
       !(C[u.id].f===x.fid||['tk_nexus','tk_bio','tk_nyx','tk_astra'].includes(u.id))||
       !integer(u.uid,1,g.uid)||seenUID.has(u.uid)||!integer(u.hp,1,10000)||
       !integer(u.atk,0,10000)||!integer(u.dmg,0,10000)||u.dmg>=u.hp||
       !integer(u.bonus,0,10000)||typeof u.exhaust!=='boolean'||
       !integer(u.entered,0,x.turns))fail('Unité ou identifiant d’unité invalide dans la sauvegarde.');
    seenUID.add(u.uid);
   }
  }
  if(!Array.isArray(g.log)||g.log.length>60||
     !g.log.every(l=>plain(l)&&typeof l.t==='string'&&l.t.length<=1200&&
        (l.who===undefined||['p','a','sys'].includes(l.who))))fail('Journal de partie invalide.');
  const listUIDs=(ids,owner,label)=>{
   if(!Array.isArray(ids)||ids.length>250)fail(label+': liste invalide.');
   const eligible=new Set(owner.units.map(u=>u.uid)),seen=new Set();
   for(const id of ids){if(!integer(id,1,g.uid)||!eligible.has(id)||seen.has(id))fail(label+': unité inconnue ou dupliquée.');seen.add(id)}
   return seen;
  };
  const blockMap=(blocks,attackers,attackerOwner,defenderOwner,label)=>{
   if(!plain(blocks)||Object.keys(blocks).length>250)fail(label+': affectations invalides.');
   const attacks=new Set(attackers),defenders=new Set(defenderOwner.units.map(u=>u.uid)),used=new Set();
   for(const [key,ids] of Object.entries(blocks)){
    const uid=Number(key);
    if(!integer(uid,1,g.uid)||String(uid)!==key||!attacks.has(uid)||!Array.isArray(ids)||ids.length>250)fail(label+': attaquant ou liste invalide.');
    const attacker=attackerOwner.units.find(u=>u.uid===uid);
    for(const id of ids){
     const blocker=defenderOwner.units.find(u=>u.uid===id);
     if(!integer(id,1,g.uid)||!defenders.has(id)||used.has(id)||!attacker||!blocker||!canBlock(blocker,attacker))
      fail(label+': défenseur inconnu, déjà utilisé ou inapte à bloquer.');
     used.add(id);
    }
   }
  };
  const pending=g.pendingAttack===undefined?[]:g.pendingAttack;
  listUIDs(pending,g.a,'Attaquants adverses');
  if(g.blocks!==undefined)blockMap(g.blocks,pending,g.a,g.p,'Bloqueurs');
  const stack=g.stack===undefined?[]:g.stack;
  if(!Array.isArray(stack)||stack.length>100)fail('Pile de technologies invalide.');
  if(g.phase!=='reaction'&&stack.length)fail('Pile de technologies présente hors de la fenêtre Technologie.');
  const seenSID=new Set();
  for(const e of stack){
   if(!plain(e)||e.kind!=='tech'||!['p','a'].includes(e.owner)||
      typeof e.id!=='string'||!own(C,e.id)||C[e.id].kind!=='tech'||
      !integer(e.sid,1,g.seq||0)||seenSID.has(e.sid)||typeof e.countered!=='boolean')
      fail('Pile de technologies: technologie, propriétaire ou identifiant invalide.');
   seenSID.add(e.sid);
   const t=e.target;
   if(t!==null&&t!==undefined){
    if(!plain(t)||Object.keys(t).some(k=>!['team','uid','base','stackId'].includes(k))||
       (t.team!==undefined&&!['p','a'].includes(t.team))||
       (t.uid!==undefined&&!integer(t.uid,1,g.uid))||
       (t.stackId!==undefined&&!integer(t.stackId,1,g.seq||0))||
       (t.base!==undefined&&typeof t.base!=='boolean'))
      fail('Pile de technologies: cible invalide.');
   }
  }
  const r=g.reaction;
  if(g.phase==='reaction'){
   if(!plain(r)||!['player_main','ai_spell','player_attack','ai_combat'].includes(r.after))fail('Fenêtre Technologie invalide.');
   if(r.aiShieldUsed!==undefined&&typeof r.aiShieldUsed!=='boolean')fail('Fenêtre Technologie de défense invalide.');
   if(r.after==='player_main'&&!['main1','main2'].includes(r.phase))fail('Phase de retour de la fenêtre Technologie invalide.');
   if(['player_attack','ai_combat'].includes(r.after)){
    const owner=r.after==='player_attack'?g.p:g.a,defender=r.after==='player_attack'?g.a:g.p;
    listUIDs(r.attackers,owner,'Attaquants de la fenêtre Technologie');
    blockMap(r.blocks,r.attackers,owner,defender,'Bloqueurs de la fenêtre Technologie');
   }
  }else if(r!==undefined&&r!==null)fail('Fenêtre Technologie présente hors de la phase correspondante.');
  if(g.phase==='finished'&&!['p','a','draw'].includes(g.winner))fail('Résultat de partie terminée invalide.');
  restored=JSON.parse(JSON.stringify(g));
  restored.stack=stack.length?JSON.parse(JSON.stringify(stack)):[];
  restored.reaction=r||null;
  restored.seq=integer(restored.seq,0,10000000)?restored.seq:0;
  restored.pendingAttack=pending.slice();
  restored.blocks=plain(restored.blocks)?restored.blocks:{};
  for(const x of [restored.p,restored.a])x.shield=integer(x.shield,0,100000)?x.shield:0;
 }
 return {decks,stats:{win:raw.stats.win,loss:raw.stats.loss},game:restored};
}
// QR-01 : un seul aperçu utilisable, uniquement depuis son propre bouton connecté.
let pendingBackup=null,backupReadGeneration=0;
function invalidateBackupImport(){pendingBackup=null;return ++backupReadGeneration;}
function staleBackupPreview(){
 invalidateBackupImport();
 openBackup();
 const panel=modalPanel();
 if(panel){const notice=document.createElement('p');notice.className='help';notice.setAttribute('role','status');
  notice.textContent='La sauvegarde Web45 a changé. Aucun import effectué. Sélectionnez de nouveau le fichier pour vérifier un nouvel aperçu.';panel.prepend(notice);}
}
async function importBackup(file,input){
 const generation=invalidateBackupImport();
 if(!file||!input?.isConnected)return;
 if(file.size>3_000_000){toast('Fichier trop volumineux pour une sauvegarde TECHNOLOGIE.');return}
 const live=()=>generation===backupReadGeneration&&input.isConnected&&WEB45.active();
 try{
  const destination=WEB45.importGate.capture();
  const bytes=await file.arrayBuffer();if(!live())return;
  if(bytes.byteLength!==file.size)throw Error('Longueur du fichier incohérente.');
  const preview=await WEB45.importGate.preview(new Uint8Array(bytes));
  const data=preview.data;
  if(!live())return;
  if(!WEB45.importGate.current(destination)){staleBackupPreview();return}
  const name=String(file.name||'sauvegarde.json').slice(0,150);
  const current=game&&FA[game.p?.fid]?FA[game.p.fid].short+'contre'+FA[game.a.fid].short+'· Tour'+game.turn:'aucune partie';
  const imported=data.game&&FA[data.game.p?.fid]?FA[data.game.p.fid].short+'contre'+FA[data.game.a.fid].short+'· Tour'+data.game.turn:'aucune partie';
  const panel=openModal(`<div class="modal-close-row">${modalCloseButtonHTML('Annuler l’import et fermer','backup-cancel')}</div><div class="kicker">CONFIRMATION DE RESTAURATION</div><h1>Importer cette sauvegarde ?</h1><p class="help"><b>Fichier :</b> ${escape(name)}</p><div class="backup-summary"><p><strong>Partie actuelle :</strong> ${escape(current)}</p><p><strong>Partie importée :</strong> ${escape(imported)}</p><p><strong>Decks importés :</strong> ${Object.keys(data.decks).length} · <strong>Victoires :</strong> ${data.stats.win}</p></div><p class="help">Cette opération remplacera uniquement la progression de la copie V03. Le fichier source sera conservé à l’octet près, avec l’état V03 précédent. Aucune réduction d’un deck ou d’une partie historique à 45 cartes. Seules les nouvelles parties démarrent avec 45 cartes.</p><p class="tiny">Source : ${preview.source==='portable'?'export portable':preview.source.toUpperCase()} · SHA-256 : ${preview.sha256}</p><p class="tiny">Révision Web45 vérifiée pour cet aperçu : ${destination.revision}.</p><div class="row"><button type="button" class="btn" data-act="backup-cancel">← Annuler</button><button type="button" class="btn" data-act="backup-export">⬇ Exporter l'état actuel</button><button type="button" class="btn gold" data-act="backup-commit">Confirmer la restauration</button></div>`);
  $('modal').dataset.kind='backupConfirm';
  pendingBackup=Object.freeze({generation,destination,preview,button:panel.querySelector('[data-act="backup-commit"]')});
 }catch(e){if(!live())return;invalidateBackupImport();toast('Import refusé:'+String(e?.message||e));}
}
async function commitBackupImport(button){
 if(!WEB45.active())return;
 const intent=pendingBackup,host=$('modal');
 if(!intent||intent.generation!==backupReadGeneration||!button||intent.button!==button||!button.isConnected||host?.dataset.kind!=='backupConfirm')return;
 // Consommer avant toute écriture ; après erreur aucun rejeu ou rétablissement par une seconde écriture.
 invalidateBackupImport();button.disabled=true;
 try{
  const applied=await WEB45.importGate.commit(intent.destination,intent.preview);
  if(!WEB45.active())return;
  if(applied.status==='REFUSED'){staleBackupPreview();return;}
  if(applied.status!=='IMPORTED'){WEB45.halt('Issue de l’import incertaine. Aucun rejeu.');return;}
  const data=applied.head.data;
  saved={decks:data.decks,stats:data.stats};game=data.game;
  if(game){v02Ids.set(game,applied.head.gameId);if(applied.receipt?.importOperation){v02Reports.add(game);v03Archives.add(game);}}
  ui={pick:null,cardReady:false,attackers:[],blockUnit:null,blocks:{},blockHistory:[],inspect:null,unitPick:null};
  if(game){ui.blocks=validatedDefenseBlocks(game.blocks);game.blocks=ui.blocks;chosen=game.p.fid}
  deferredGameRender=true;$('game').replaceChildren();openHome();hideTurnNotice();
  toast('Sauvegarde restaurée et relue. Source originale conservée.');
 }catch(e){
  if(WEB45.active())WEB45.halt('Import interrompu : vérifiez la dernière copie lisible. Aucun import ne sera relancé automatiquement. '+String(e?.message||e));
 }
}
function requestStartGame(){
 if(!game||game.phase==='finished')return openGame();
 openModal(`<div class="modal-close-row">${modalCloseButtonHTML('Annuler et fermer','startcancel')}</div><div class="kicker">PROTÉGER LA PARTIE ACTUELLE</div><h1>Remplacer la partie en cours ?</h1><p class="help">Une partie ${escape(FA[game.p.fid].short)} contre ${escape(FA[game.a.fid].short)} au tour ${game.turn} est déjà enregistrée. Démarrer une nouvelle partie remplacera cette progression.</p><div class="row"><button type="button" class="btn" data-act="startcancel">← Annuler</button><button type="button" class="btn" data-act="backup">⬇ Exporter avant</button><button type="button" class="btn gold" data-act="startconfirm">Remplacer et démarrer</button></div>`);
}


const __setRngInternal=(fn)=>{__serverRng=fn};

show=()=>{}; hideModal=()=>{}; openModal=()=>null; toast=()=>{}; haptic=()=>{};
persist=()=>{}; showTurnNotice=()=>{}; showAiPassNotice=()=>{}; hideTurnNotice=()=>{};
fxAllowed=()=>false; capturePlayCardFx=()=>null; queuePlayCardFx=()=>{}; discardPlayCardFx=()=>{};
queueRecenter=()=>{}; captureCombatView=()=>null; restoreCombatView=()=>{};
showPreserveCombatView=()=>{}; aiMayRespond=()=>false; aiContinue=()=>{}; aiMain=()=>{};
playCardFxAfterRender=()=>{}; scheduleBlockLinkRefresh=()=>{}; alignCardOverlayControls=()=>{};
syncNavigationLayers=()=>{}; focusDialog=()=>{}; saveUiPrefs=()=>{}; applyUiPrefs=()=>{};
applyThemePreference=()=>{}; applyFxPreference=()=>{};
return {
  get game(){return game}, setGame(g){game=g},
  get ui(){return ui}, setUi(u){ui=u},
  get saved(){return saved}, setSaved(v){saved=v},
  C, FA, DECK_SIZE, AI_DIFFICULTIES, TACTICS, STARTER_UNIT_COUNT,
  deckFor, defaultDeck, deckValid,
  setRng(fn){__setRngInternal(fn)},
  setChosen(v){chosen=v}, setOpponentMode(m){opponentMode=m}, setOpponentChosen(v){opponentChosen=v},
  openGame, useCard, playTech, legalTech, isInstant, resolveStack, applyTech,
  startTurn, cleanTurn, refillTurnGold, endCheck, battle, removeDead, onUnitDeployed,
  draw, shuffle, mkUnit, allocate, removeHand, avail, side, foe, atk, has, kw,
  canAttack, canBlock, stackTopEnemy, directTechDamage, validatedDefenseBlocks,
  copyDefenseBlocks, log, mulligan
};

  })();
  return api;
}

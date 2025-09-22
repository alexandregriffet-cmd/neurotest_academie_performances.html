
// ====== Data: Questions ======

// Dominant: 12 per NT (4 NTs = 48)
const Q_DOMAINE = {
  dopamine: [
    "Tu adores relever des défis et prouver ce que tu sais faire.",
    "Tu décides vite, parfois sans trop réfléchir.",
    "Tu aimes quand il y a de l’action, du mouvement, de l’adrénaline.",
    "Tu te motives surtout quand il y a un objectif clair ou une récompense.",
    "Tu prends souvent des initiatives dans ton équipe ou ton groupe d’amis.",
    "Tu aimes te lancer dans des projets ambitieux, même s’ils sont risqués.",
    "Tu as du mal à rester sans rien faire longtemps.",
    "Tu te sens bien dans la compétition (sport, jeux, examens).",
    "Tu te fixes souvent des objectifs à atteindre.",
    "Tu aimes les sensations fortes (manèges, défis physiques, challenges).",
    "Tu es souvent impatient(e) quand ça n’avance pas assez vite.",
    "Tu es motivé(e) par l’idée de gagner ou de réussir avant les autres."
  ],
  acetylcholine: [
    "Tu es très curieux(se) et tu poses souvent des questions.",
    "Tu apprends vite de nouvelles choses.",
    "Tu as beaucoup d’idées qui te viennent spontanément.",
    "Tu aimes chercher des solutions originales quand un problème se pose.",
    "Tu aimes comprendre le « pourquoi » et le « comment » des choses.",
    "Tu réfléchis souvent à long terme avant d’agir.",
    "Tu as une bonne mémoire pour retenir des détails ou des infos.",
    "Tu t’adaptes facilement quand les plans changent.",
    "Tu aimes imaginer de nouvelles façons de faire.",
    "Tu prends plaisir à apprendre ou à découvrir de nouveaux sujets.",
    "Tu es souvent celui/celle qui propose des idées dans ton groupe.",
    "Tu réfléchis beaucoup avant de prendre une décision importante."
  ],
  serotonine: [
    "Tu aimes quand ta vie est organisée et stable.",
    "Tu te sens bien quand tu respectes une routine régulière.",
    "Les autres disent que tu es calme et posé(e).",
    "Tu as tendance à être patient(e) avec les autres.",
    "Tu aimes avoir des règles ou un cadre clair pour avancer.",
    "Tu n’aimes pas trop le changement brutal.",
    "Tu es souvent celui/celle qui rassure ton entourage.",
    "Tu apprécies quand tout est bien planifié.",
    "Tu te sens mieux quand tu sais à l’avance ce qui va se passer.",
    "Tu trouves de la motivation dans la régularité (sport, école, habitudes).",
    "Tu es fidèle à tes engagements et aux personnes autour de toi.",
    "Tu aimes quand les choses sont prévisibles et ordonnées."
  ],
  gaba: [
    "Tu gardes ton sang-froid même quand la pression est forte.",
    "Tu prends ton temps pour réfléchir avant d’agir.",
    "Tu préfères éviter les conflits et apaiser les tensions.",
    "Tu arrives facilement à te détendre quand tu en as besoin.",
    "Tu aides souvent les autres à rester calmes.",
    "Tu restes posé(e) même quand les choses ne vont pas comme prévu.",
    "Tu sais prendre du recul avant de répondre ou de réagir.",
    "Tu as besoin de moments calmes pour recharger tes batteries.",
    "Tu préfères une ambiance tranquille plutôt qu’un environnement trop bruyant.",
    "Tu sais contrôler tes émotions dans les situations difficiles.",
    "Tu es attentif/attentive à garder un bon équilibre entre effort et repos.",
    "Tu sais garder ton calme quand d’autres s’énervent."
  ]
};

// Carences: 11 per NT (4 NTs = 44)
const Q_CARENCE = {
  dopamine: [
    "J’ai du mal à rester concentré(e) longtemps sur un travail/exercice.",
    "J’ai besoin d’un « boost » (caféine/sucre/musique) pour démarrer la journée.",
    "Je me sens avec moins d’énergie/entrain que d’habitude.",
    "Je commence des choses mais j’ai du mal à les terminer.",
    "J’ai plus de mal à me motiver sans deadline ni récompense.",
    "J’ai connu récemment un « coup de mou » sans vraie raison.",
    "Je me sens parfois « à plat » ou un peu déprimé(e).",
    "Le matin, j’ai du mal à sortir du lit même après assez d’heures de sommeil.",
    "Je me laisse facilement porter par les autres au lieu de proposer quelque chose.",
    "On profite parfois de moi parce que je n’ose pas dire non.",
    "Je réagis peu aux critiques : ça me passe « au-dessus » même quand je devrais réagir."
  ],
  acetylcholine: [
    "J’ai du mal à trouver des idées originales en ce moment.",
    "J’oublie facilement les prénoms ou les infos nouvelles.",
    "J’ai l’impression que ma mémoire est moins bonne qu’avant.",
    "J’ai moins d’imagination/moins envie de créer (écrire, dessiner, composer…).",
    "Il me faut plus de temps pour comprendre une notion ou une consigne.",
    "Je dois relire plusieurs fois un texte pour bien le comprendre.",
    "J’ai du mal à trouver le « bon mot » quand je parle.",
    "Quand je stresse, j’oublie ce que je voulais dire/faire.",
    "J’ai tendance à « bloquer » ou à parler moins par peur de me tromper.",
    "Je me sens moins créatif(ve) ou curieux(se) que d’habitude.",
    "Mon sommeil est irrégulier (endormissement difficile/réveils nocturnes)."
  ],
  gaba: [
    "Je me sens souvent tendu(e) ou « sous pression » sans raison claire.",
    "Mon corps montre le stress (tremblements, mains froides, transpiration, palpitations).",
    "J’ai facilement des tensions dans la nuque/le dos/la mâchoire.",
    "Je suis nerveux(se) ou irritable et j’ai du mal à me poser.",
    "J’ai parfois des vertiges ou une sensation d’oppression.",
    "Quand je suis fatigué(e), mon stress augmente vite.",
    "J’ai du mal à « débrancher » le soir (pensées qui tournent).",
    "Les pratiques calmes (respiration, yoga, étirements) m’aident vraiment.",
    "Je me sens souvent épuisé(e) même après une nuit correcte.",
    "J’évite les situations conflictuelles mais elles me restent en tête longtemps.",
    "J’ai du mal à garder mon calme quand il se passe plusieurs choses à la fois."
  ],
  serotonine: [
    "Mon humeur est plus « basse » que d’habitude (morosité, moins d’enthousiasme).",
    "Je me sens parfois découragé(e) sans vraie raison.",
    "J’ai tendance à voir le négatif avant le positif (moins d’optimisme).",
    "Je suis dur(e) avec moi-même et focalisé(e) sur mes défauts.",
    "Les routines me rassurent : j’ai besoin que les choses soient prévisibles.",
    "Je dors trop ou pas assez, et ça joue sur mon humeur.",
    "Je me sens moins « lié(e) » aux autres (je me ferme pour éviter d’être blessé(e)).",
    "J’ai moins envie de sortir/voir du monde en ce moment.",
    "Je gère moins bien le stress émotionnel que d’habitude.",
    "J’ai des envies plus fortes d’aliments « réconfort » quand je ne vais pas bien.",
    "J’ai plus de mal à ressentir du plaisir dans des choses d’habitude agréables."
  ]
};

// ====== UI/State ======

const $ = sel => document.querySelector(sel);

const state = {
  name: "",
  phase: "dominant", // "dominant" then "carence"
  // queues of questions (flattened)
  queue: [],
  answers: [],
  index: 0,
  // tallies
  dominantScores: { dopamine:0, acetylcholine:0, serotonine:0, gaba:0 },
  carenceScores: { dopamine:0, acetylcholine:0, serotonine:0, gaba:0 },
};

function buildQueue(){
  // Build ordered queue: dominant blocks then carence blocks
  const blocksOrder = [
    ["dominant","dopamine"],["dominant","acetylcholine"],["dominant","serotonine"],["dominant","gaba"],
    ["carence","dopamine"],["carence","acetylcholine"],["carence","serotonine"],["carence","gaba"]
  ];
  const q = [];
  for(const [ph,nt] of blocksOrder){
    const arr = (ph==="dominant") ? Q_DOMAINE[nt] : Q_CARENCE[nt];
    arr.forEach((text, i)=>{
      q.push({phase:ph, nt, text});
    });
  }
  return q;
}

function updateProgress(){
  const total = state.queue.length;
  const current = state.index;
  $("#progressText").textContent = `${current+1} / ${total}`;
  const pct = ((current+1)/total)*100;
  $("#progressBar").style.width = pct.toFixed(1)+"%";
}

function renderQuestion(){
  const item = state.queue[state.index];
  $("#phase").textContent = item.phase==="dominant" ? "Profil dominant" : "Carences";
  $("#qText").textContent = item.text;
  updateProgress();
}

function answer(val){
  const item = state.queue[state.index];
  const yes = val===true;
  if(item.phase==="dominant" && yes){
    state.dominantScores[item.nt]++;
  }
  if(item.phase==="carence" && yes){
    state.carenceScores[item.nt]++;
  }
  state.answers.push({i:state.index, yes});
  state.index++;
  if(state.index>=state.queue.length){
    showReport();
  }else{
    renderQuestion();
  }
}

function dominantPercentages(){
  // percentages per NT over its own 12 questions
  return {
    dopamine: Math.round((state.dominantScores.dopamine/12)*100),
    acetylcholine: Math.round((state.dominantScores.acetylcholine/12)*100),
    serotonine: Math.round((state.dominantScores.serotonine/12)*100),
    gaba: Math.round((state.dominantScores.gaba/12)*100),
  };
}
function dominantNT(){
  const p = dominantPercentages();
  const entries = Object.entries(p).sort((a,b)=>b[1]-a[1]);
  return { key: entries[0][0], pct: entries[0][1], percents:p };
}

function carenceLevel(score11){
  if(score11<=3) return {label:"OK", cls:"ok"};
  if(score11<=6) return {label:"Légère", cls:"light"};
  if(score11<=9) return {label:"Modérée", cls:"moderate"};
  return {label:"Marquée", cls:"marked"};
}

function bars(container, percents){
  container.innerHTML = "";
  const labels = {dopamine:"Dopamine", acetylcholine:"Acétylcholine", serotonine:"Sérotonine", gaba:"GABA"};
  for(const key of ["Dopamine","Acétylcholine","Sérotonine","GABA"]){
    // map to lowercase key
    const map = {"Dopamine":"dopamine","Acétylcholine":"acetylcholine","Sérotonine":"serotonine","GABA":"gaba"};
    const low = map[key];
    const pct = percents[low];
    const row = document.createElement("div");
    row.className = "bar-item";
    row.innerHTML = `
      <div class="bar-label">${key}</div>
      <div class="bar-bg">
        <div class="bar-val" style="width:${pct}%"></div>
      </div>
      <div class="bar-pct">${pct}%</div>
    `;
    container.appendChild(row);
  }
}

function drawRadar(canvas, percents){
  const ctx = canvas.getContext("2d");
  const labels = ["Dopamine","Acétylcholine","Sérotonine","GABA"];
  const map = {"Dopamine":"dopamine","Acétylcholine":"acetylcholine","Sérotonine":"serotonine","GABA":"gaba"};
  const values = labels.map(l=>percents[map[l]]);
  const cx = canvas.width/2, cy = canvas.height/2, R = Math.min(cx, cy)*0.7;
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // grid
  ctx.strokeStyle = "#e5e7eb";
  [0.25,0.5,0.75,1].forEach(f=>{
    ctx.beginPath(); ctx.arc(cx,cy,R*f,0,Math.PI*2); ctx.stroke();
  });
  // axes
  for(let i=0;i<labels.length;i++){
    const ang = -Math.PI/2 + i*(2*Math.PI/labels.length);
    const x = cx + R*Math.cos(ang), y = cy + R*Math.sin(ang);
    ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(x,y); ctx.stroke();
    const lx = cx + (R+18)*Math.cos(ang), ly = cy + (R+18)*Math.sin(ang);
    ctx.fillStyle="#003366"; ctx.font="12px system-ui"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(labels[i], lx, ly);
  }
  // polygon
  ctx.beginPath();
  values.forEach((v,i)=>{
    const f = Math.max(0,Math.min(100,v))/100;
    const ang = -Math.PI/2 + i*(2*Math.PI/labels.length);
    const x = cx + (R*f)*Math.cos(ang), y = cy + (R*f)*Math.sin(ang);
    if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  });
  ctx.closePath();
  ctx.fillStyle="rgba(255,102,0,0.25)";
  ctx.strokeStyle="#FF6600";
  ctx.fill(); ctx.stroke();
}

function narrativeFor(dominantKey, pct){
  const T = {
    dopamine: {
      title: "Ton moteur : Dopamine",
      body: `Tu es un(e) <b>catalyseur/catalyseuse</b> (${pct}%). Ton moteur interne, c’est la Dopamine : elle te pousse à agir,
      à te lancer dans de nouveaux projets, à prendre des initiatives, à chercher le défi. Tu rayonnes d’une énergie qui motive
      ton entourage.<br/><br/>
      <b>Études</b> : tu avances vite, tu aimes les projets où il faut décider, agir, convaincre. Tu te sens motivé(e) quand tu as des objectifs clairs et stimulants.<br/>
      <b>Sport</b> : attiré(e) par la compétition, le dépassement, l’intensité.<br/>
      <b>Relations</b> : dynamisme, tu entraînes ton groupe à se bouger.<br/><br/>
      <b>Forces</b> : leadership, décision, résilience, enthousiasme.<br/>
      <b>Vigilance</b> : impatience, impulsivité, fatigue si récupération négligée, difficulté sur tâches répétitives.`
    },
    acetylcholine:{
      title:"Ton moteur : Acétylcholine",
      body:`Profil <b>créatif/stratège</b> (${pct}%). Curiosité, imagination, capacité d’apprentissage rapide et d’adaptation.
      Tu aimes comprendre le « pourquoi » et le « comment », proposer des idées, explorer des solutions originales.<br/><br/>
      <b>Études</b> : tu apprends vite, tu aimes relier les notions.<br/>
      <b>Sport</b> : vision de jeu, stratégie, anticipation.<br/>
      <b>Relations</b> : tu proposes, tu fais évoluer les choses.<br/><br/>
      <b>Forces</b> : créativité, flexibilité, mémoire, pensée originale.<br/>
      <b>Vigilance</b> : dispersion, fatigue mentale, concrétisation des idées.`
    },
    serotonine:{
      title:"Ton moteur : Sérotonine",
      body:`Profil <b>équilibrant/fiable</b> (${pct}%). Stabilité émotionnelle, goût de l’organisation et du cadre.
      Tu rassures, tu crées un climat de confiance, tu aimes les routines efficaces et les engagements tenus.<br/><br/>
      <b>Études</b> : régularité, planification, constance.<br/>
      <b>Sport</b> : rigueur, respect des consignes, focus.<br/>
      <b>Relations</b> : présence rassurante, fiabilité.<br/><br/>
      <b>Forces</b> : calme, patience, endurance, cohérence.<br/>
      <b>Vigilance</b> : zone de confort, hésitation face au changement.`
    },
    gaba:{
      title:"Ton moteur : GABA",
      body:`Profil <b>calme/maîtrise</b> (${pct}%). Gestion émotionnelle, recul, apaisement des tensions.
      Tu sais ralentir pour mieux décider, créer une atmosphère sereine et récupérer efficacement.<br/><br/>
      <b>Études</b> : clarté, régularité, gestion du stress.<br/>
      <b>Sport</b> : lucidité, patience, timing.<br/>
      <b>Relations</b> : diplomatie, écoute, stabilité.<br/><br/>
      <b>Forces</b> : sérénité, contrôle, récupération, discernement.<br/>
      <b>Vigilance</b> : initiative, affirmation dans les moments clés.`
    }
  };
  return T[dominantKey];
}

function buildCarenceTable(){
  const tbody = $("#carencesTable tbody");
  tbody.innerHTML = "";
  const order = ["dopamine","acetylcholine","serotonine","gaba"];
  const labels = {dopamine:"Dopamine", acetylcholine:"Acétylcholine", serotonine:"Sérotonine", gaba:"GABA"};
  let worst = {key:null, score:-1};
  for(const k of order){
    const s = state.carenceScores[k];
    if(s>worst.score){ worst = {key:k, score:s}; }
    const lvl = carenceLevel(s);
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${labels[k]}</td><td>${s} / 11</td><td>${lvl.label}</td>`;
    tr.classList.add(lvl.cls);
    tbody.appendChild(tr);
  }
  return worst;
}

function buildPriorityBlock(worst){
  const labels = {dopamine:"Dopamine", acetylcholine:"Acétylcholine", serotonine:"Sérotonine", gaba:"GABA"};
  const lvl = carenceLevel(worst.score);
  let actions = "";
  if(worst.key==="serotonine"){
    actions = `
      <b>3 actions (7 jours)</b><br/>
      1) Sommeil ancré – extinction écrans à heure fixe (~23h), respiration 4–6 avant dodo.<br/>
      2) Rituel « décompression » – après révisions/entraînement : 5’ d’étirements + douche tiède + boisson non caféinée.<br/>
      3) Plan plaisir/relations – 1 activité agréable + 1 moment pote/famille programmés.`;
  }else if(worst.key==="gaba"){
    actions = `
      <b>3 actions (7 jours)</b><br/>
      1) Respiration lente (cohérence cardiaque) 5’ × 2/jour.<br/>
      2) Étirements/yoga doux en fin de journée.<br/>
      3) Pause « off » sans écran après devoirs/entraînement.`;
  }else if(worst.key==="dopamine"){
    actions = `
      <b>3 actions (7 jours)</b><br/>
      1) Objectifs fractionnés (micro-victoires quotidiennes).<br/>
      2) Marche rapide ou séance courte d’activation 10–15’ le matin.<br/>
      3) Calendrier de récompenses réalistes (hebdomadaire).`;
  }else if(worst.key==="acetylcholine"){
    actions = `
      <b>3 actions (7 jours)</b><br/>
      1) Alternance 25’ focus / 5’ pause, puis 10’ consolidation (fiches mémo).<br/>
      2) Limiter surcharge d’infos le soir (écran off 1h avant coucher).<br/>
      3) Exercice « 3 idées » : chaque jour, noter 3 idées/solutions nouvelles sur un sujet choisi.`;
  }
  $("#priorityBlock").innerHTML = `
    <b>Carence prioritaire détectée :</b> <u>${labels[worst.key]} – ${lvl.label}</u><br/><br/>
    ${actions}
  `;
}

function showReport(){
  // Switch views
  $("#quiz").classList.add("hidden");
  $("#report").classList.remove("hidden");

  // Fill narrative per dominant
  const d = dominantNT();
  const info = narrativeFor(d.key, d.pct);
  $("#narrativeContent").innerHTML = `<h4>${info.title}</h4><p>${info.body}</p>`;

  // Bars + radar
  bars($("#bars"), d.percents);
  drawRadar($("#radar"), d.percents);

  // Carences
  const worst = buildCarenceTable();
  buildPriorityBlock(worst);

  // Scroll to top
  window.scrollTo({top:0, behavior:"smooth"});
}

// ====== Events ======
function start(){
  state.name = ($("#participantName").value || "").trim();
  state.queue = buildQueue();
  state.answers = [];
  state.index = 0;
  state.dominantScores = {dopamine:0, acetylcholine:0, serotonine:0, gaba:0};
  state.carenceScores  = {dopamine:0, acetylcholine:0, serotonine:0, gaba:0};

  $("#intro").classList.add("hidden");
  $("#quiz").classList.remove("hidden");
  renderQuestion();
}

function restart(){
  $("#report").classList.add("hidden");
  $("#intro").classList.remove("hidden");
  $("#participantName").focus();
}

document.addEventListener("DOMContentLoaded", ()=>{
  $("#startBtn").addEventListener("click", start);
  $("#btnYes").addEventListener("click", ()=>answer(true));
  $("#btnNo").addEventListener("click", ()=>answer(false));
  $("#restartBtn").addEventListener("click", restart);
});

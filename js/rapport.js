import{b as c,d as m,e as h,g,h as $,i as v,j as b,k as p,q as f,r as y}from"./commun-MB4O4IDM.js";y();var r=h(),a=r.profil||{},I={tp1:{ident:"Identification des appareils",consig:"Consignation de la trav\xE9e",quest:"Questions"},tp2:{explo:"Exploration des tensions",calcul:"Calcul de la ligne",decision:"Choix de la tension",quest:"Questions"}},S=t=>t.fin?Math.round((t.fin-t.debut)/6e4)+" min":"en cours",E=g(r),j=$(E),o=c.flatMap(t=>t.tps).filter(t=>r.tp[t.id]?.termine),x=b(o.map(t=>p(a,t.id,r.tp[t.id].score)).join("")+(a.matricule||""));document.getElementById("app").innerHTML=f(r)+`<main class="rapport">
  <div class="entete-rapport">
    <div><h1 style="font-size:1.9rem">Rapport de travaux pratiques</h1>
      <p>VER521 Transport et distribution de l'\xE9nergie \xE9lectrique<br>Licence de technologie VER, d\xE9partement GIM, IUT de Douala</p></div>
    <div style="text-align:right"><p class="note-finale">${o.length?(o.reduce((t,l)=>t+r.tp[l.id].score,0)/o.length/5).toFixed(1):"\u2013"}<small style="font-size:1rem"> / 20</small></p><p>moyenne des TP termin\xE9s</p></div>
  </div>
  <table><tr><th>\xC9tudiant</th><td>${a.nom||"<em>fiche non remplie</em>"}</td><th>Matricule</th><td>${a.matricule||""}</td></tr>
    <tr><th>Groupe</th><td>${a.groupe||""}</td><th>\xC9dit\xE9 le</th><td>${new Date().toLocaleString("fr-FR")}</td></tr>
    <tr><th>Niveau</th><td>${j.nom} (${j.code})</td><th>Points</th><td class="mes">${E} / ${m}</td></tr></table>

  ${c.map(t=>{let l=t.tps.filter(s=>r.tp[s.id]);if(!l.length)return"";let u=v(r,t);return`<h2>S\xE9ance ${t.n} : ${t.titre}${u!=null?` <span class="mes" style="float:right">${u.toFixed(1)} / 20</span>`:""}</h2>`+l.map(s=>{let e=r.tp[s.id],d=e.journal.filter(n=>n.type==="err");return`<h3>${s.titre} ${e.termine?"":"(non termin\xE9)"}</h3>
      <table><tr><th>Partie</th><th style="text-align:right">Points</th></tr>
        ${Object.entries(e.parties).map(([n,i])=>`<tr><td>${I[s.id]?.[n]||n}</td><td class="n">${Math.round(i.pts)}</td></tr>`).join("")}
        <tr><th>Total</th><th class="n" style="text-align:right">${e.termine?e.score:Math.round(Object.values(e.parties).reduce((n,i)=>n+i.pts,0))} / 100</th></tr></table>
      <p>Dur\xE9e : ${S(e)}. Indices utilis\xE9s : ${e.indices}. Erreurs : ${d.length}. ${e.badges.map(n=>`<span class="badge">${n}</span>`).join(" ")}</p>
      ${s.id==="tp2"&&e.reponses.c_I?`<table><tr><th>Grandeur calcul\xE9e</th><th>Saisie</th><th>Attendue</th><th>Essais</th></tr>${["I","R","Pj","du"].map(n=>{let i=e.reponses["c_"+n]||{};return`<tr><td>${n}</td><td class="n">${i.saisie??""}</td><td class="n">${i.attendu!=null&&(i.ok||i.essais>=3)?i.attendu.toFixed(2):""}</td><td class="n">${i.essais||0}</td></tr>`}).join("")}</table>`:""}
      ${d.length?`<p><strong>Erreurs \xE0 retravailler :</strong></p><ul>${d.map(n=>`<li>${n.msg}</li>`).join("")}</ul>`:""}
      ${e.termine?`<p>Code du TP : <span class="code-verif">${e.code}</span></p>`:""}`}).join("")}).join("")||"<p>Aucun TP commenc\xE9 pour le moment.</p>"}

  <h2>Code de v\xE9rification du rapport</h2>
  <p><span class="code-verif">${x}</span></p>
  <p style="font-size:.9rem">L'enseignant peut recalculer chaque code \xE0 partir du matricule et du score : une note modifi\xE9e \xE0 la main ne correspond plus au code.</p>
  <div class="actions pas-imprimer">
    <button class="btn" onclick="print()">Imprimer ou enregistrer en PDF</button>
    <button class="btn clair" id="json">T\xE9l\xE9charger les donn\xE9es (fichier .json)</button>
  </div>
  <details class="pas-imprimer"><summary>Espace enseignant : v\xE9rifier un code</summary>
    <div class="calc" style="grid-template-columns:1fr 1fr"><label>Matricule</label><input id="vm"><label>TP (ex. tp1)</label><input id="vt"><label>Score sur 100</label><input id="vs"></div>
    <button class="btn petit" id="vb">Calculer le code attendu</button> <span class="code-verif" id="vr"></span>
  </details>
</main>`;document.getElementById("json").onclick=()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify({...r,code:x,edite:new Date().toISOString()},null,1)],{type:"application/json"})),t.download=`VER521_${a.matricule||"rapport"}.json`,t.click()};document.getElementById("vb").onclick=()=>{document.getElementById("vr").textContent=p({matricule:vm.value},vt.value.trim().toLowerCase(),+vs.value)};

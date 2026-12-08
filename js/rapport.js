import{b as u,e as g,f as b,h as f,i as v,j as $,k as C,l as p,r as y,s as j,t as m}from"./commun-D3RWUT6Y.js";j();var i=b(),o=i.profil||{},T={tp1:{ident:"Identification des appareils",consig:"Consignation de la trav\xE9e",quest:"Questions"},tp2:{explo:"Exploration des tensions",calcul:"Calcul de la ligne",decision:"Choix de la tension",quest:"Questions"},tp3:{explo:"Exploration de la port\xE9e",calcul:"Calcul de fl\xE8che et de support",decision:"Choix de l\u2019armement",quest:"Questions"},tp5:{montage:"Montage de la d\xE9rivation",mono:"Bifurcation monophas\xE9e",calcul:"Calcul de section",decision:"Choix de la section",quest:"Questions"},tp6:{explo:"Exploration du quartier solaire",calcul:"\xC9l\xE9vation de tension",decision:"Choix de la solution",quest:"Questions"},tp7:{montage:"Montage torsad\xE9 et branchement",calcul:"Chute du branchement",decision:"Choix du faisceau",quest:"Questions"},tp8:{explo:"S\xE9lectivit\xE9 de la cha\xEEne",calcul:"Protection HTA du transformateur",decision:"Calibre des fusibles HTA",quest:"Questions"},tp9:{explo:"D\xE9fauts dans les trois r\xE9gimes",calcul:"D\xE9faut en sch\xE9ma TT",decision:"Choix du r\xE9gime",quest:"Questions"},tp10:{scenario:"Coupure du r\xE9seau",calcul:"Compensation du r\xE9actif",decision:"Puissance du groupe",quest:"Questions"},tp4:{explo:"Exploration du transit",calcul:"Calcul de la ligne 225 kV",decision:"Inversion du transit",quest:"Questions"}},M=e=>e.fin?Math.round((e.fin-e.debut)/6e4)+" min":"en cours",x=f(i),E=v(x),c=u.flatMap(e=>e.tps).filter(e=>i.tp[e.id]?.termine),q=C(c.map(e=>p(o,e.id,i.tp[e.id].score)).join("")+(o.matricule||""));document.getElementById("app").innerHTML=y(i)+`<main class="rapport">
  <div class="entete-rapport">
    <div><h1 style="font-size:1.9rem">Rapport de travaux pratiques</h1>
      <p>VER521 Transport et distribution de l'\xE9nergie \xE9lectrique<br>Licence de technologie VER, d\xE9partement GIM, IUT de Douala</p></div>
    <div style="text-align:right"><p class="note-finale">${c.length?(c.reduce((e,l)=>e+i.tp[l.id].score,0)/c.length/5).toFixed(1):"\u2013"}<small style="font-size:1rem"> / 20</small></p><p>moyenne des TP termin\xE9s</p></div>
  </div>
  <table><tr><th>\xC9tudiant</th><td>${o.nom||"<em>fiche non remplie</em>"}</td><th>Matricule</th><td>${o.matricule||""}</td></tr>
    <tr><th>Groupe</th><td>${o.groupe||""}</td><th>\xC9dit\xE9 le</th><td>${new Date().toLocaleString("fr-FR")}</td></tr>
    <tr><th>Niveau</th><td>${E.nom} (${E.code})</td><th>Points</th><td class="mes">${x} / ${g}</td></tr></table>

  ${u.map(e=>{let l=e.tps.filter(a=>i.tp[a.id]);if(!l.length)return"";let h=$(i,e);return`<h2>S\xE9ance ${e.n} : ${e.titre}${h!=null?` <span class="mes" style="float:right">${h.toFixed(1)} / 20</span>`:""}</h2>`+l.map(a=>{let t=i.tp[a.id],d=t.journal.filter(n=>n.type==="err");return`<h3>${a.titre} ${t.termine?"":"(non termin\xE9)"}</h3>
      <p style="font-size:.9rem;margin:0 0 .4rem">Cours ${m[a.id]?.chap||""}. Objectifs : ${(m[a.id]?.obj||[]).join(" ; ")}.</p>
      <table><tr><th>Partie</th><th style="text-align:right">Points</th></tr>
        ${Object.entries(t.parties).map(([n,r])=>`<tr><td>${T[a.id]?.[n]||n}</td><td class="n">${Math.round(r.pts)}</td></tr>`).join("")}
        <tr><th>Total</th><th class="n" style="text-align:right">${t.termine?t.score:Math.round(Object.values(t.parties).reduce((n,r)=>n+r.pts,0))} / 100</th></tr></table>
      <p>Dur\xE9e : ${M(t)}. Indices utilis\xE9s : ${t.indices}. Erreurs : ${d.length}. ${t.badges.map(n=>`<span class="badge">${n}</span>`).join(" ")}</p>
      ${(()=>{let n=Object.entries(t.reponses).filter(([r,s])=>s&&typeof s=="object"&&"attendu"in s&&!(r.startsWith("c_")&&t.reponses[r.slice(2)]));return n.length?`<table><tr><th>Grandeur calcul\xE9e</th><th>Saisie</th><th>Attendue</th><th>Essais</th></tr>${n.map(([r,s])=>`<tr><td>${r}</td><td class="n">${s.saisie??""}</td><td class="n">${s.ok||s.essais>=3?(+s.attendu).toFixed(2):""}</td><td class="n">${s.essais||0}</td></tr>`).join("")}</table>`:""})()}
      ${d.length?`<p><strong>Erreurs \xE0 retravailler :</strong></p><ul>${d.map(n=>`<li>${n.msg}</li>`).join("")}</ul>`:""}
      ${t.obs?`<p><strong>Compte rendu de l'\xE9tudiant :</strong></p><blockquote style="margin:0 0 1rem;padding:.5rem .8rem;border-left:4px solid var(--verre);background:var(--acier)">${t.obs.replace(/</g,"&lt;").replace(/\n/g,"<br>")}</blockquote>`:'<p style="font-size:.9rem"><em>Pas de compte rendu r\xE9dig\xE9.</em></p>'}
      ${t.termine?`<p>Code du TP : <span class="code-verif">${t.code}</span></p>`:""}`}).join("")}).join("")||"<p>Aucun TP commenc\xE9 pour le moment.</p>"}

  <h2>Code de v\xE9rification du rapport</h2>
  <p><span class="code-verif">${q}</span></p>
  <p style="font-size:.9rem">L'enseignant peut recalculer chaque code \xE0 partir du matricule et du score : une note modifi\xE9e \xE0 la main ne correspond plus au code.</p>
  <div class="actions pas-imprimer">
    <button class="btn" onclick="print()">Imprimer ou enregistrer en PDF</button>
    <button class="btn clair" id="json">T\xE9l\xE9charger les donn\xE9es (fichier .json)</button>
  </div>
  <details class="pas-imprimer"><summary>Espace enseignant : v\xE9rifier un code</summary>
    <div class="calc" style="grid-template-columns:1fr 1fr"><label>Matricule</label><input id="vm"><label>TP (ex. tp1)</label><input id="vt"><label>Score sur 100</label><input id="vs"></div>
    <button class="btn petit" id="vb">Calculer le code attendu</button> <span class="code-verif" id="vr"></span>
  </details>
</main>`;document.getElementById("json").onclick=()=>{let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify({...i,code:q,edite:new Date().toISOString()},null,1)],{type:"application/json"})),e.download=`VER521_${o.matricule||"rapport"}.json`,e.click()};document.getElementById("vb").onclick=()=>{document.getElementById("vr").textContent=p({matricule:vm.value},vt.value.trim().toLowerCase(),+vs.value)};

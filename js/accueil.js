import{b as u,d,f as m,g as v,h as f,i as h,j as g,q as l,r as b,s as $}from"./commun-D3RWUT6Y.js";$();var n=m(),w=document.getElementById("app");function o(){let e=n.profil||{},i=f(n),E=h(i),s=d.find(t=>t.min>i);w.innerHTML=b(n,!1)+`<div class="danger-band"></div>
  <main class="accueil">
    <section class="intro">
      <div>
        <h1>Le r\xE9seau \xE9lectrique, de la centrale \xE0 la prise.</h1>
        <p>Six s\xE9ances de travaux pratiques en 3D pour le cours VER521 Transport et distribution de l'\xE9nergie \xE9lectrique. Chaque manipulation juste vous fait monter en tension : de la BT jusqu'\xE0 la THT.</p>
        <p>Vous \xEAtes au niveau <strong>${E.nom}</strong>${s?`, encore ${s.min-i} points pour passer en ${s.code}`:", le plus haut niveau"}.</p>
      </div>
      <form class="fiche-id" id="profil">
        <h3>Votre fiche</h3>
        <label for="nom">Nom et pr\xE9nom</label><input id="nom" required value="${e.nom||""}" autocomplete="name">
        <label for="mat">Matricule</label><input id="mat" required value="${e.matricule||""}" ${e.matricule&&Object.keys(n.tp).length?'readonly title="Le matricule ne peut plus changer apr\xE8s le premier TP"':""}>
        <label for="grp">Groupe de TP</label><input id="grp" value="${e.groupe||""}">
        <div class="actions"><button class="btn verre">Enregistrer ma fiche</button></div>
      </form>
    </section>

    <h2>Vos s\xE9ances</h2>
    <div class="ligne">
      ${u.map(t=>{let q=t.tps.some(a=>a.page),c=g(n,t);return`<div class="poste ${q?"ouvert":"ferme"}">
          <div class="noeud">${t.n}</div>
          <div><h3>${t.titre}</h3><p>${t.sous}</p>
            <div class="tps">${t.tps.map(a=>{let r=n.tp[a.id];return a.page?`<a class="tp-lien ${r?.termine?"fait":""}" href="${a.page}">${a.titre} <span class="pts">${r?.termine?r.score+"/100":r?"en cours":"100 pts"}</span></a>`:`<span class="tp-lien" aria-disabled="true">${a.titre} <span class="pts">bient\xF4t</span></span>`}).join("")}</div></div>
          <div class="note-seance">${c!=null?c.toFixed(1)+"<small>sur 20</small>":""}</div>
        </div>`}).join("")}
    </div>
    <div class="bas">
      <a class="btn" href="rapport.html">G\xE9n\xE9rer mon rapport</a>
      <button class="btn clair installer" id="installer">Installer l'application</button>
      <a class="btn clair" href="charte.html">Charte graphique</a>
      <a class="btn clair" href="enseignant.html">Espace enseignant</a>
    </div>
  </main>`,document.getElementById("profil").onsubmit=t=>{t.preventDefault(),n.profil={nom:nom.value.trim(),matricule:mat.value.trim().toUpperCase(),groupe:grp.value.trim()},v(n),l("Fiche enregistr\xE9e"),o()};let p=document.getElementById("installer");window._installEvt&&(p.style.display="inline-flex",p.onclick=()=>window._installEvt.prompt())}window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),window._installEvt=e,o()});o();document.addEventListener("click",e=>{e.target.closest("a.tp-lien")&&(n.profil?.matricule||(e.preventDefault(),l("Remplissez d\u2019abord votre fiche (nom et matricule)",!0),document.getElementById("nom").focus()))});

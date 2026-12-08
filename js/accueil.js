(()=>{var $="pylone.ver521.v1";var h=[{n:1,titre:"Du poste \xE0 la ligne",sous:"Pourquoi transporte-t-on en haute tension ?",tps:[{id:"tp1",titre:"Poste source et consignation",page:"tp1.html"},{id:"tp2",titre:"Cha\xEEne de transport et pertes",page:"tp2.html"}]},{n:2,titre:"Anatomie et calcul d\u2019une ligne HT",sous:"Fl\xE8che, mod\xE8le en \u03C0, transit de P et Q",tps:[{id:"tp3",titre:"Port\xE9e et fl\xE8che"},{id:"tp4",titre:"Mod\xE8le de ligne et transit"}]},{n:3,titre:"\xC9lectrification rurale HTA",sous:"Une d\xE9rivation 30 kV vers un village",tps:[{id:"tp5",titre:"Conception d\u2019une d\xE9rivation"}]},{n:4,titre:"R\xE9seau BTA et production d\xE9centralis\xE9e",sous:"Torsad\xE9, branchements et PV en toiture",tps:[{id:"tp7",titre:"Montage d\u2019un r\xE9seau torsad\xE9"},{id:"tp6",titre:"Quartier solaire et tension"}]},{n:5,titre:"Protection et s\xE9lectivit\xE9",sous:"Qui d\xE9clenche, et pourquoi lui ?",tps:[{id:"tp8",titre:"Plan de protection"}]},{n:6,titre:"S\xE9curit\xE9 et alimentation secourue",sous:"R\xE9gimes de neutre, TGBT, groupe et PV",tps:[{id:"tp9",titre:"R\xE9gimes de neutre"},{id:"tp10",titre:"TGBT secouru"}]}],k=h.flatMap(e=>e.tps.map(i=>({...i,seance:e.n}))),c=[{code:"BT",nom:"Basse tension",min:0},{code:"HTA",nom:"Haute tension A",min:250},{code:"HTB",nom:"Haute tension B",min:500},{code:"THT",nom:"Tr\xE8s haute tension",min:800}],d=k.length*100;function x(){try{return JSON.parse(localStorage.getItem($))||{profil:{},tp:{}}}catch{return{profil:{},tp:{}}}}function M(e){try{localStorage.setItem($,JSON.stringify(e))}catch{}}function m(e){return Object.values(e.tp||{}).reduce((i,t)=>i+(t.termine?t.score:0),0)}function f(e){let i=c[0];for(let t of c)e>=t.min&&(i=t);return i}function T(e,i){let t=i.tps.map(s=>e.tp?.[s.id]).filter(s=>s?.termine);return t.length<i.tps.length?null:t.reduce((s,l)=>s+l.score,0)/t.length/5}var b;function v(e,i=!1){let t=document.querySelector(".toast");t||(t=document.createElement("div"),t.className="toast",t.setAttribute("role","status"),document.body.append(t)),t.textContent=e,t.classList.toggle("err",i),t.hidden=!1,clearTimeout(b),b=setTimeout(()=>t.hidden=!0,2200)}function S(e){let i=Math.min(1,e/d),t=Math.PI*(1-i),s=48+38*Math.cos(t),l=46-38*Math.sin(t);return`<svg class="jauge" viewBox="0 0 96 50" aria-hidden="true"><path d="M8 46 A40 40 0 0 1 88 46" fill="none" stroke="#2A9D84" stroke-width="5" stroke-linecap="round" opacity=".35"/>${c.map(u=>{let a=Math.PI*(1-u.min/d);return`<line x1="${48+30*Math.cos(a)}" y1="${46-30*Math.sin(a)}" x2="${48+42*Math.cos(a)}" y2="${46-42*Math.sin(a)}" stroke="#F2BE00" stroke-width="2"/>`}).join("")}<line x1="48" y1="46" x2="${s}" y2="${l}" stroke="#FBFCFB" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="46" r="4" fill="#FBFCFB"/></svg>`}var B='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4 L20 60 M32 4 L44 60 M24 40 L40 40 M22 50 L42 50 M27 22 L37 22 M10 18 L54 18 M10 18 v8 M54 18 v8" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="10" cy="29" r="3.5" fill="#2A9D84"/><circle cx="54" cy="29" r="3.5" fill="#2A9D84"/></svg>';function y(e,i=!0){let t=m(e),s=f(t);return`<header class="barre">
    ${i?'<a href="index.html" class="btn clair petit" style="color:#fff;border-color:#fff">S\xE9ances</a>':""}
    <a class="marque" href="index.html">${B}<span>Pyl\xF4ne</span></a>
    <div class="esp"></div>
    <div class="niveau" title="Votre niveau : ${s.nom}">${S(t)}<div><b>${s.code}</b><small class="mes">${t} / ${d} pts</small></div></div>
  </header>`}function E(){"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("sw.js").catch(()=>{})}E();var n=x(),j=document.getElementById("app");function g(){let e=n.profil||{},i=m(n),t=f(i),s=c.find(r=>r.min>i);j.innerHTML=y(n,!1)+`<div class="danger-band"></div>
  <main class="accueil">
    <section class="intro">
      <div>
        <h1>Le r\xE9seau \xE9lectrique, de la centrale \xE0 la prise.</h1>
        <p>Six s\xE9ances de travaux pratiques en 3D pour le cours VER521 Transport et distribution de l'\xE9nergie \xE9lectrique. Chaque manipulation juste vous fait monter en tension : de la BT jusqu'\xE0 la THT.</p>
        <p>Vous \xEAtes au niveau <strong>${t.nom}</strong>${s?`, encore ${s.min-i} points pour passer en ${s.code}`:", le plus haut niveau"}.</p>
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
      ${h.map(r=>{let u=r.tps.some(o=>o.page),a=T(n,r);return`<div class="poste ${u?"ouvert":"ferme"}">
          <div class="noeud">${r.n}</div>
          <div><h3>${r.titre}</h3><p>${r.sous}</p>
            <div class="tps">${r.tps.map(o=>{let p=n.tp[o.id];return o.page?`<a class="tp-lien ${p?.termine?"fait":""}" href="${o.page}">${o.titre} <span class="pts">${p?.termine?p.score+"/100":p?"en cours":"100 pts"}</span></a>`:`<span class="tp-lien" aria-disabled="true">${o.titre} <span class="pts">bient\xF4t</span></span>`}).join("")}</div></div>
          <div class="note-seance">${a!=null?a.toFixed(1)+"<small>sur 20</small>":""}</div>
        </div>`}).join("")}
    </div>
    <div class="bas">
      <a class="btn" href="rapport.html">G\xE9n\xE9rer mon rapport</a>
      <button class="btn clair installer" id="installer">Installer l'application</button>
      <a class="btn clair" href="charte.html">Charte graphique</a>
    </div>
  </main>`,document.getElementById("profil").onsubmit=r=>{r.preventDefault(),n.profil={nom:nom.value.trim(),matricule:mat.value.trim().toUpperCase(),groupe:grp.value.trim()},M(n),v("Fiche enregistr\xE9e"),g()};let l=document.getElementById("installer");window._installEvt&&(l.style.display="inline-flex",l.onclick=()=>window._installEvt.prompt())}window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),window._installEvt=e,g()});g();document.addEventListener("click",e=>{e.target.closest("a.tp-lien")&&(n.profil?.matricule||(e.preventDefault(),v("Remplissez d\u2019abord votre fiche (nom et matricule)",!0),document.getElementById("nom").focus()))});})();

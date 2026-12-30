// Colle ici le lien GitHub de chaque projet, entre les guillemets (même ordre que les projets)
const G=['','','',''];
const P=[['data','Givaudan Opportunity Radar','Prototype avec données fictives, partie Data.','Fiches clients, prompt IA, graphiques, KPI et tableau de bord.'],['data','Suivi de projets','Tableau de bord Excel.','Suivi de l’avancement de projets.'],['java','Réservations immobilières','Application Java.','Gestion de réservations immobilières.'],['java','Notes d’étudiants','Application Java.','Gestion des notes d’étudiants.']];
const list=document.getElementById('list');
function draw(f){list.innerHTML=P.filter(p=>f==='all'||p[0]===f).map(p=>`<div class="card"><div class="shot">📷 projet${P.indexOf(p)+1}.jpg<img src="images/projet${P.indexOf(p)+1}.jpg" alt="" onerror="this.remove()"></div><h3>${p[1]}</h3><p class="mut">${p[2]}</p><details><summary>En savoir plus</summary>${p[3]}</details>${G[P.indexOf(p)]?`<a class="btn" href="${G[P.indexOf(p)]}" target="_blank" rel="noopener">Voir sur GitHub</a>`:'<p class="mut">Lien GitHub à venir</p>'}</div>`).join('')}
document.querySelectorAll('button').forEach(b=>b.onclick=()=>{document.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));draw(b.dataset.f)});
function route(){let h=location.hash.slice(1);if(!document.getElementById('p-'+h))h='accueil';
document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==='p-'+h));
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+h));scrollTo(0,0)}
addEventListener('hashchange',route);draw('all');route();
const R=['Étudiant Data & IA','Futur data analyst en finance','Python · Java · Excel'],role=document.getElementById('role');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let i=0,n=0;setInterval(()=>{role.textContent=R[i].slice(0,++n);if(n>R[i].length+20){n=0;i=(i+1)%R.length}},80)}
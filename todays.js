(function(){
var T={hu:{t:'📋 Mai teendők',u:'Sürgős hibajegy',r:'Visszaadott jegy',w:'Felvételre vár',c:'Lezárásra vár',g:'Nyitott vendégkérés',d:'Piszkos szoba',p:'Takarítás alatt',z:'Nincs teendő 🎉'},
en:{t:'📋 Today\'s tasks',u:'Urgent ticket',r:'Returned ticket',w:'Waiting to be taken',c:'Awaiting closure',g:'Open guest request',d:'Dirty room',p:'Cleaning in progress',z:'Nothing to do 🎉'},
uk:{t:'📋 Завдання на сьогодні',u:'Термінова заявка',r:'Повернена заявка',w:'Очікує взяття',c:'Очікує закриття',g:'Відкритий запит гостя',d:'Брудний номер',p:'Прибирання триває',z:'Немає завдань 🎉'},
es:{t:'📋 Tareas de hoy',u:'Incidencia urgente',r:'Incidencia devuelta',w:'Pendiente de asignar',c:'Pendiente de cierre',g:'Solicitud abierta',d:'Habitación sucia',p:'Limpieza en curso',z:'Nada pendiente 🎉'},
de:{t:'📋 Heutige Aufgaben',u:'Dringendes Ticket',r:'Zurückgegebenes Ticket',w:'Wartet auf Übernahme',c:'Wartet auf Abschluss',g:'Offene Gästeanfrage',d:'Schmutziges Zimmer',p:'Reinigung läuft',z:'Keine Aufgaben 🎉'}};
function j(k,d){try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}}
var css='#mtx{margin:0 0 14px;padding:12px 14px;border:1px solid rgba(212,175,55,.45);border-radius:16px;background:linear-gradient(160deg,rgba(90,16,30,.85),rgba(40,6,14,.9));color:#f6ead0}#mtx h3{margin:0 0 8px;color:#f5d77a;font-size:16px}#mtx .l{display:flex;justify-content:space-between;align-items:center;padding:9px 10px;margin:5px 0;border-radius:10px;background:rgba(0,0,0,.25);cursor:pointer;border-left:5px solid #d4af37}#mtx .l b{font-size:17px;color:#f5d77a}#mtx .l.red{border-left-color:#e53935}#mtx .l.red b{color:#ff6b6b}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
function openTk(){var b=document.getElementById('tkx-b');if(b)b.click();setTimeout(function(){var x=document.querySelector('#tkx-c button[data-v="board"]');if(x)x.click()},60)}
function goRooms(){var r=document.getElementById('rooms');if(r)r.scrollIntoView({behavior:'smooth'})}
function goReq(){var t=document.getElementById('tFO');if(t)t.click();setTimeout(function(){var r=document.getElementById('rsList');if(r)r.scrollIntoView({behavior:'smooth'})},80)}
function r(){var rm=document.getElementById('rooms');if(!rm)return;var bx=document.getElementById('mtx');if(!bx){bx=document.createElement('div');bx.id='mtx';var h=rm.previousElementSibling;rm.parentNode.insertBefore(bx,h&&h.tagName=='H2'?h:rm)}
var L=T[(document.getElementById('lang')||{}).value]||T.hu,tk=j('jho_tickets',{list:[]}).list||[],D=j('jho_v1',{floors:[],st:{},tk:[]});
var u=0,rt=0,w=0,c=0;tk.forEach(function(x){if(x.s<3&&x.p>=2)u++;if(x.ret&&x.s<3)rt++;if(x.s<2)w++;if(x.s==3)c++});
var g=(D.tk||[]).filter(function(x){return x.t=='room'&&x.s!='Kész'}).length,d=0,p=0;(D.floors||[]).forEach(function(f){for(var i=0;i<f.n;i++){var k=(D.st||{})[String(f.s+i)]||0;if(k==0)d++;if(k==1)p++}});
var rows=[[u,L.u,openTk,1],[rt,L.r,openTk,1],[w,L.w,openTk],[c,L.c,openTk],[g,L.g,goReq],[d,L.d,goRooms],[p,L.p,goRooms]].filter(function(x){return x[0]>0});
bx.innerHTML='<h3>'+L.t+'</h3>'+(rows.length?rows.map(function(x,i){return '<div class="l'+(x[3]?' red':'')+'" data-i="'+i+'"><span>'+x[1]+'</span><b>'+x[0]+'</b></div>'}).join(''):'<div>'+L.z+'</div>');
bx.querySelectorAll('.l').forEach(function(el){el.onclick=rows[+el.dataset.i][2]})}
window.addEventListener('jho:sync',r);window.addEventListener('storage',r);document.addEventListener('change',function(e){if(e.target&&e.target.id=='lang')setTimeout(r,50)});setInterval(r,4000);if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',r);else r();
})();

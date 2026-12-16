(function(){
var K='jho_insp',T={
hu:{btn:'✅ Szobaellenőrzés',title:'Takarítási ellenőrzőlista',room:'Szoba',type:'Szobatípus',types:['Standard','Superior','Lakosztály'],insp:'Ellenőrző (házvezetőnő)',photo:'Fotó (opcionális)',score:'Pontszám',save:'Ellenőrzés mentése',hist:'Legutóbbi ellenőrzések',none:'Még nincs ellenőrzés.',pass:'Megfelelt',fail:'Javítandó',need:'Add meg a szobaszámot!',close:'Bezár',
items:['Ágy bevetve, ágynemű tiszta','Padló porszívózva / felmosva','Fürdőszoba fertőtlenítve','Törölközők kicserélve','Tükör és üvegfelületek tiszták','Szemetes kiürítve','Piperecikkek feltöltve','Minibar ellenőrizve','Világítás, TV, klíma működik','Szellőztetve, kellemes illat'],
extra:['Ülősarok, kanapé rendben','Köntös és papucs kikészítve','Üdvözlő ajándék kikészítve','Második fürdőszoba tiszta']},
en:{btn:'✅ Room inspection',title:'Cleaning checklist',room:'Room',type:'Room type',types:['Standard','Superior','Suite'],insp:'Inspector (housekeeper)',photo:'Photo (optional)',score:'Score',save:'Save inspection',hist:'Recent inspections',none:'No inspections yet.',pass:'Passed',fail:'Needs rework',need:'Enter the room number!',close:'Close',
items:['Bed made, clean linen','Floor vacuumed / mopped','Bathroom disinfected','Towels replaced','Mirrors and glass clean','Bin emptied','Amenities restocked','Minibar checked','Lights, TV, AC working','Aired, fresh smell'],
extra:['Seating area, sofa tidy','Bathrobe and slippers set out','Welcome amenity placed','Second bathroom clean']},
uk:{btn:'✅ Перевірка номера',title:'Чек-лист прибирання',room:'Номер',type:'Тип номера',types:['Стандарт','Покращений','Люкс'],insp:'Перевіряє (супервайзер)',photo:'Фото (необов’язково)',score:'Оцінка',save:'Зберегти перевірку',hist:'Останні перевірки',none:'Перевірок ще немає.',pass:'Прийнято',fail:'Потрібно доопрацювати',need:'Вкажіть номер кімнати!',close:'Закрити',
items:['Ліжко заправлене, білизна чиста','Підлога пропилососена / вимита','Ванна продезінфікована','Рушники замінені','Дзеркала та скло чисті','Смітник порожній','Косметика поповнена','Мінібар перевірено','Світло, ТБ, кондиціонер працюють','Провітрено, свіжий запах'],
extra:['Зона відпочинку, диван охайні','Халат і капці підготовлені','Вітальний подарунок розміщено','Друга ванна чиста']},
es:{btn:'✅ Inspección',title:'Checklist de limpieza',room:'Habitación',type:'Tipo de habitación',types:['Estándar','Superior','Suite'],insp:'Inspector/a (gobernanta)',photo:'Foto (opcional)',score:'Puntuación',save:'Guardar inspección',hist:'Últimas inspecciones',none:'Aún no hay inspecciones.',pass:'Aprobada',fail:'Repasar',need:'¡Indica el número de habitación!',close:'Cerrar',
items:['Cama hecha, ropa limpia','Suelo aspirado / fregado','Baño desinfectado','Toallas cambiadas','Espejos y cristales limpios','Papelera vaciada','Amenities repuestos','Minibar revisado','Luces, TV y A/C funcionan','Ventilada, olor fresco'],
extra:['Zona de estar, sofá en orden','Albornoz y zapatillas preparados','Detalle de bienvenida colocado','Segundo baño limpio']}};
var NX=[0,2,4];
function t(){var l=(document.getElementById('lang')||{}).value||'hu';return T[l]||T.hu}
function ld(){return JSON.parse(localStorage.getItem(K)||'[]')}
function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var css='#ckx-b{position:fixed;left:18px;bottom:74px;z-index:9998;background:linear-gradient(135deg,#f5d77a,#b8892b);color:#3a0d14;border:0;border-radius:30px;padding:12px 18px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.6);cursor:pointer}#ckx-m{position:fixed;inset:0;background:rgba(10,0,4,.7);backdrop-filter:blur(6px);z-index:9999;display:none;align-items:center;justify-content:center}#ckx-c{width:min(640px,94vw);max-height:88vh;overflow:auto;background:linear-gradient(160deg,rgba(110,18,38,.92),rgba(40,4,14,.95));border:1px solid rgba(245,215,122,.45);border-radius:18px;padding:20px;color:#f8ead0;box-shadow:0 20px 60px rgba(0,0,0,.6)}#ckx-c h3{color:#f5d77a;margin:4px 0 12px}#ckx-c label{display:block;font-size:13px;opacity:.85;margin:8px 0 4px}#ckx-c input[type=text],#ckx-c select{width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid rgba(245,215,122,.4);background:rgba(0,0,0,.3);color:#fff}#ckx-c .it{display:flex;gap:10px;align-items:center;padding:7px 10px;margin:4px 0;border-radius:10px;background:rgba(255,255,255,.06);cursor:pointer}#ckx-c .it input{width:18px;height:18px;accent-color:#d4af37}#ckx-c .sc{font-size:22px;font-weight:800;color:#f5d77a;margin:10px 0}#ckx-c .bt{background:linear-gradient(135deg,#f5d77a,#b8892b);color:#3a0d14;border:0;border-radius:24px;padding:10px 18px;font-weight:700;cursor:pointer;margin:6px 6px 0 0}#ckx-c .hs{padding:8px 10px;margin:5px 0;border-radius:10px;background:rgba(0,0,0,.25);border-left:4px solid #4caf50;font-size:14px}#ckx-c .hs img{max-width:80px;border-radius:6px;display:block;margin-top:4px}#ckx-c .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var b=document.createElement('button');b.id='ckx-b';document.body.appendChild(b);
var m=document.createElement('div');m.id='ckx-m';m.innerHTML='<div id="ckx-c"></div>';document.body.appendChild(m);
m.onclick=function(ev){if(ev.target===m)m.style.display='none'};
var ty=0,chk={},photo='',rm='',who='';
function items(){var L=t();return L.items.concat(L.extra.slice(0,NX[ty]))}
function score(){var n=items().length,c=0;for(var i=0;i<n;i++)if(chk[i])c++;return Math.round(c/n*100)}
function render(){var L=t(),c=document.getElementById('ckx-c'),s=score();
var h='<h3>'+L.title+'</h3><div class="row"><div><label>'+L.room+'</label><input type="text" id="ckx-r" value="'+e(rm)+'" placeholder="101"></div><div><label>'+L.type+'</label><select id="ckx-t">'+L.types.map(function(x,i){return'<option value="'+i+'"'+(i==ty?' selected':'')+'>'+x+'</option>'}).join('')+'</select></div></div><label>'+L.insp+'</label><input type="text" id="ckx-w" value="'+e(who)+'">';
items().forEach(function(x,i){h+='<label class="it"><input type="checkbox" data-i="'+i+'"'+(chk[i]?' checked':'')+'> '+e(x)+'</label>'});
h+='<label>'+L.photo+'</label><input type="file" accept="image/*" capture="environment" id="ckx-p">'+(photo?'<img src="'+photo+'" style="max-width:90px;border-radius:8px;margin-top:6px">':'');
h+='<div class="sc">'+L.score+': '+s+'% · '+(s>=90?'✅ '+L.pass:'⚠️ '+L.fail)+'</div><button class="bt" data-a="save">'+L.save+'</button><button class="bt" data-a="x">'+L.close+'</button><h3 style="margin-top:18px">'+L.hist+'</h3>';
var hs=ld();if(!hs.length)h+='<p>'+L.none+'</p>';
hs.slice(0,10).forEach(function(x){h+='<div class="hs" style="border-left-color:'+(x.s>=90?'#4caf50':'#e53935')+'"><b>'+e(x.r)+'</b> · '+(L.types[x.ty]||'')+' · '+L.score+': <b>'+x.s+'%</b> '+(x.s>=90?'✅':'⚠️')+'<br><small>'+e(x.w)+' · '+new Date(x.at).toLocaleString()+'</small>'+(x.p?'<img src="'+x.p+'">':'')+'</div>'});
c.innerHTML=h;
document.getElementById('ckx-r').oninput=function(){rm=this.value};document.getElementById('ckx-w').oninput=function(){who=this.value};
document.getElementById('ckx-t').onchange=function(){ty=+this.value;chk={};render()};
c.querySelectorAll('[data-i]').forEach(function(el){el.onchange=function(){chk[el.dataset.i]=el.checked;render()}});
document.getElementById('ckx-p').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,480/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);photo=cv.toDataURL('image/jpeg',.7);render()};im.src=r.result};r.readAsDataURL(f)}}
document.addEventListener('click',function(ev){var el=ev.target.closest&&ev.target.closest('#ckx-c [data-a]');if(!el)return;var a=el.dataset.a;
if(a=='x'){m.style.display='none';return}
if(a=='save'){if(!rm.trim()){alert(t().need);return}var hs=ld();hs.unshift({r:rm.trim(),ty:ty,w:who.trim(),s:score(),c:Object.keys(chk).filter(function(k){return chk[k]}),p:photo,at:new Date().toISOString()});try{localStorage.setItem(K,JSON.stringify(hs.slice(0,50)))}catch(er){hs.forEach(function(x,i){if(i)x.p=''});localStorage.setItem(K,JSON.stringify(hs.slice(0,50)))}chk={};photo='';rm='';render()}});
function lbl(){b.textContent=t().btn}
b.onclick=function(){render();m.style.display='flex'};
var lg=document.getElementById('lang');if(lg)lg.addEventListener('change',function(){lbl();if(m.style.display=='flex')render()});
lbl()
/* live refresh: re-render open window on remote change, never while typing */
(function(){var M=function(){return m},dirty=false,pend=false,_r=render;render=function(){dirty=false;pend=false;return _r.apply(this,arguments)};document.addEventListener('input',function(ev){var mm=M();if(mm&&mm.contains(ev.target))dirty=true},true);function busy(){var mm=M(),a=document.activeElement;return dirty||(a&&mm&&mm.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))}function go(){var mm=M();if(!mm||mm.style.display!='flex'){dirty=false;pend=false;return}if(busy()){pend=true;return}render()}window.addEventListener('jho:sync',go);document.addEventListener('focusout',function(){if(pend)setTimeout(function(){if(!dirty)go()},300)},true)})();
})();

// Jerico Hotel Ops – room service menu translations (19 languages)
(function(){
var D={
'eszpresszó':{en:'Espresso',uk:'Еспресо',es:'Espresso',de:'Espresso',fr:'Expresso',it:'Espresso',pl:'Espresso',cs:'Espresso',sk:'Espresso',ro:'Espresso',hr:'Espresso',ru:'Эспрессо',tr:'Espresso',ar:'إسبريسو',he:'אספרסו',zh:'浓缩咖啡',ja:'エスプレッソ',ko:'에스프레소'},
'cappuccino':{en:'Cappuccino',uk:'Капучино',es:'Capuchino',de:'Cappuccino',fr:'Cappuccino',it:'Cappuccino',pl:'Cappuccino',cs:'Cappuccino',sk:'Cappuccino',ro:'Cappuccino',hr:'Cappuccino',ru:'Капучино',tr:'Cappuccino',ar:'كابتشينو',he:'קפוצ׳ינו',zh:'卡布奇诺',ja:'カプチーノ',ko:'카푸치노'},
'tea':{en:'Tea',uk:'Чай',es:'Té',de:'Tee',fr:'Thé',it:'Tè',pl:'Herbata',cs:'Čaj',sk:'Čaj',ro:'Ceai',hr:'Čaj',ru:'Чай',tr:'Çay',ar:'شاي',he:'תה',zh:'茶',ja:'紅茶',ko:'차'},
'croissant':{en:'Croissant',uk:'Круасан',es:'Cruasán',de:'Croissant',fr:'Croissant',it:'Cornetto',pl:'Rogalik',cs:'Croissant',sk:'Croissant',ro:'Croissant',hr:'Kroasan',ru:'Круассан',tr:'Kruvasan',ar:'كرواسون',he:'קרואסון',zh:'牛角包',ja:'クロワッサン',ko:'크루아상'},
'reggeli tál':{en:'Breakfast plate',uk:'Сніданок',es:'Plato de desayuno',de:'Frühstücksteller',fr:'Assiette petit-déjeuner',it:'Piatto colazione',pl:'Talerz śniadaniowy',cs:'Snídaňový talíř',sk:'Raňajkový tanier',ro:'Platou mic dejun',hr:'Doručak plata',ru:'Завтрак',tr:'Kahvaltı tabağı',ar:'طبق الفطور',he:'מגש ארוחת בוקר',zh:'早餐拼盘',ja:'朝食プレート',ko:'아침 식사 플레이트'},
'szendvics':{en:'Sandwich',uk:'Сендвіч',es:'Sándwich',de:'Sandwich',fr:'Sandwich',it:'Panino',pl:'Kanapka',cs:'Sendvič',sk:'Sendvič',ro:'Sandviș',hr:'Sendvič',ru:'Сэндвич',tr:'Sandviç',ar:'ساندويتش',he:'כריך',zh:'三明治',ja:'サンドイッチ',ko:'샌드위치'},
'pohár bor':{en:'Glass of wine',uk:'Келих вина',es:'Copa de vino',de:'Glas Wein',fr:'Verre de vin',it:'Calice di vino',pl:'Kieliszek wina',cs:'Sklenka vína',sk:'Pohár vína',ro:'Pahar de vin',hr:'Čaša vina',ru:'Бокал вина',tr:'Kadeh şarap',ar:'كأس نبيذ',he:'כוס יין',zh:'一杯葡萄酒',ja:'グラスワイン',ko:'와인 한 잔'},
'ásványvíz':{en:'Mineral water',uk:'Мінеральна вода',es:'Agua mineral',de:'Mineralwasser',fr:'Eau minérale',it:'Acqua minerale',pl:'Woda mineralna',cs:'Minerální voda',sk:'Minerálna voda',ro:'Apă minerală',hr:'Mineralna voda',ru:'Минеральная вода',tr:'Maden suyu',ar:'مياه معدنية',he:'מים מינרליים',zh:'矿泉水',ja:'ミネラルウォーター',ko:'생수'}};
var CUR={hu:'Ft',en:'HUF',uk:'форинтів',es:'HUF',de:'HUF',fr:'HUF',it:'HUF',pl:'HUF',cs:'HUF',sk:'HUF',ro:'HUF',hr:'HUF',ru:'форинтов',tr:'HUF',ar:'فورنت',he:'פורינט',zh:'福林',ja:'フォリント',ko:'포린트'};
// items: from saved text "name; price; en=Name; de=Name" or defaults
function items(){var t=localStorage.getItem('jho_menu_txt');if(!t)return MN.map(function(m){return {n:m[0],p:m[1],t:{}}});
return t.split('\n').map(function(l){var p=l.split(';');if(!p[0].trim())return null;var o={n:p[0].trim(),p:parseInt((p[1]||'0').replace(/\D/g,''))||0,t:{}};
p.slice(2).forEach(function(x){var m=x.match(/^\s*([a-z]{2})\s*[=:]\s*(.+)$/i);if(m)o.t[m[1].toLowerCase()]=m[2].trim()});return o}).filter(Boolean)}
function split(n){var m=n.match(/^([^A-Za-zÀ-ž]*)(.*)$/);return [m[1],m[2]]}
function tr(o,l){if(l=='hu')return o.n;if(o.t[l]){var e=split(o.n)[0];return (o.t[l].match(/^[A-Za-zÀ-ɏ\u0370-\u1fff\u3000-\uffff]/)?e:'')+o.t[l]}var s=split(o.n),d=D[s[1].trim().toLowerCase()];return d&&d[l]?s[0]+d[l]:o.n}
var IT=items();MN=IT.map(function(o){return [o.n,o.p]});
function cur(){return CUR[window.LG||'hu']||'HUF'}
window.RM=function(l){qt={};document.getElementById('menu').innerHTML=IT.map(function(o,i){return '<div class="it"><span>'+tr(o,l)+'<br><small>'+o.p.toLocaleString('hu')+' '+cur()+'</small></span><div class="q"><button onclick="Q('+i+',-1)">–</button><b id="q'+i+'">0</b><button onclick="Q('+i+',1)">+</button></div></div>'}).join('');document.getElementById('tot').textContent='0 '+cur()};
Q=function(i,d){qt[i]=Math.max(0,(qt[i]||0)+d);document.getElementById('q'+i).textContent=qt[i];var t=0;for(var k in qt)t+=qt[k]*MN[k][1];document.getElementById('tot').textContent=t.toLocaleString('hu')+' '+cur()};
var L1=L;L=function(l){L1(l);RM(l)};
RM(window.LG||'hu');
})();

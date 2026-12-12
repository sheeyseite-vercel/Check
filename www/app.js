(function(){
'use strict';
var W=window,D=document;
var CAP=W.Capacitor||{};
var plc={};
function PL(n){
  if(plc[n]!==undefined)return plc[n];
  var p=(CAP.Plugins&&CAP.Plugins[n])||null;
  if(!p&&typeof CAP.registerPlugin==='function'&&CAP.isNativePlatform&&CAP.isNativePlatform()){try{p=CAP.registerPlugin(n)}catch(e){p=null}}
  plc[n]=p;return p;
}
var KEY='check.debts.v1';
var I=W.I18N,CURS=W.CURRENCIES;
function $(s,r){return (r||D).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}

/* ---------- icons ---------- */
var P={
plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12l5 5L20 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
up:'<path d="M7 17L17 7M8 7h9v9"/>',down:'<path d="M17 7L7 17M16 17H7V8"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
phonecall:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2M15 7a3 3 0 0 1 3 3M15 3a7 7 0 0 1 7 7"/>',
chev:'<path d="M9 6l6 6-6 6"/>',sel:'<path d="M8 9l4-4 4 4M16 15l-4 4-4-4"/>',
dots:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
pencil:'<path d="M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16v4M13.5 6.5l4 4"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16"/>',
list:'<path d="M13 5h8M13 9h5M13 15h8M13 19h5M3 4h6v6H3zM3 14h6v6H3z"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>',
contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',
dl:'<path d="M12 4v11M8 11l4 4 4-4M5 20h14"/>',ul:'<path d="M12 16V5M8 9l4-4 4 4M5 20h14"/>',
arrowl:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
back:'<path d="M20 6H9l-6 6 6 6h11a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1zM15 10l4 4M19 10l-4 4"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
book:'<path d="M6 4h11a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2V4zM6 18a2 2 0 0 1 2-2h11M10 8h6"/>',
finger:'<path d="M12 11v3a5 5 0 0 1-1.5 3.5M8 14a4 4 0 0 1 8 0v1M6 12a6 6 0 0 1 12 0v2c0 2-.5 3.5-1.5 5M9 21c1-1.2 1.5-2.4 1.5-4M4 9a8 8 0 0 1 16 0"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-.9-.6-1.2-.6-2 0-.8.6-1.5 1.6-1.5H16a5 5 0 0 0 5-5c0-4-4-8-9-8z"/><circle cx="7.5" cy="11" r=".9"/><circle cx="10" cy="7.5" r=".9"/><circle cx="14.5" cy="7.5" r=".9"/>',
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'
};
function ic(n,c){return '<svg class="ic '+(c||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>'}
var LOGO='<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" rx="24" fill="#EFF3F0"/><rect x="26" y="18" width="48" height="62" rx="7" fill="#19D46E"/><path d="M36 34H62M36 46H54M36 58H46" stroke="#EFF3F0" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="70" r="14" fill="#FF8F3A" stroke="#EFF3F0" stroke-width="4"/></svg>';

/* ---------- data ---------- */
function defaults(){return{v:1,settings:{lang:'fr',theme:'light',currency:'DZD',shopName:'',onboarded:false,lock:null,lockDelay:0,alerts:true,accent:'#2F9E6A',amtMode:'auto',amtShop:null,amtPeople:null,mv:2},persons:[],entries:[]}}
function load(){try{var r=localStorage.getItem(KEY);if(r){var d=JSON.parse(r),f=defaults();var st=Object.assign(f.settings,d.settings||{});if(!(d.settings&&d.settings.mv)){if(st.theme==='system')st.theme='light';if(!st.lang)st.lang='fr';st.mv=2}return{v:1,settings:st,persons:d.persons||[],entries:d.entries||[]}}}catch(e){}return defaults()}
var db=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast('⚠')}scheduleAlerts()}
function person(id){for(var i=0;i<db.persons.length;i++)if(db.persons[i].id===id)return db.persons[i];return null}
function bal(pid){var s=0;db.entries.forEach(function(e){if(e.pid===pid)s+=e.type==='debt'?e.amount:-e.amount});return Math.round(s*100)/100}
function lastDebt(pid){var m='';db.entries.forEach(function(e){if(e.pid===pid&&e.type==='debt'&&e.date>m)m=e.date});return m}
function dueInfo(pid){
  var debts=db.entries.filter(function(e){return e.pid===pid&&e.type==='debt'}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:a.at-b.at});
  var paid=0;db.entries.forEach(function(e){if(e.pid===pid&&e.type==='payment')paid+=e.amount});
  var best=null;
  debts.forEach(function(e){var rem=e.amount;if(paid>0){var u=Math.min(paid,rem);rem-=u;paid-=u}if(rem>.001&&e.due&&(!best||e.due<best.due))best={due:e.due,amount:Math.round(rem*100)/100}});
  return best;
}
function lastAct(p){var m=p.created||0;db.entries.forEach(function(e){if(e.pid===p.id&&e.at>m)m=e.at});return m}

/* ---------- i18n / format ---------- */
var L='ar';
function detectLang(){var n=(navigator.language||'ar').slice(0,2).toLowerCase();return I[n]?n:'ar'}
function T(k){var v=I[L][k];if(v===undefined)v=I.en[k];return v===undefined?k:v}
function cur(){var c=CURS[db.settings.currency]||CURS.DZD;return c[L]||c.en}
function fmt(n){return Number(n).toLocaleString('en-US',{maximumFractionDigits:2})}
function p2(n){return n<10?'0'+n:''+n}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function dayDiff(s){var a=s.split('-'),d=new Date(+a[0],+a[1]-1,+a[2]),n=new Date();n=new Date(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((n-d)/864e5)}
function rel(s){return I[L].rel(dayDiff(s))}
function dueTxt(d){var n=dayDiff(d);return n>0?{late:true,t:I[L].overdueN(n)}:{late:false,t:T('dueOn')+' '+fdate(d)}}
function fdate(s){var a=s.split('-'),d=new Date(+a[0],+a[1]-1,+a[2]);try{return d.toLocaleDateString(L==='ar'?'ar-u-nu-latn':L,{day:'numeric',month:'long',year:'numeric'})}catch(e){return s}}
function num(v){v=String(v||'').replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[۰-۹]/g,function(c){return c.charCodeAt(0)-1776}).replace(/٫/g,'.').replace(/,/g,'').replace(/[^\d.]/g,'');var n=parseFloat(v);return isFinite(n)?Math.round(n*100)/100:0}
function first(n){var a=Array.from(String(n||'').trim());return a.length?a[0].toUpperCase():'?'}
function lines(t){return String(t||'').split('\n').map(function(s){return s.trim()}).filter(Boolean)}

/* ---------- colors ---------- */
var ACCENTS=['#2F9E6A','#1FA2A6','#3B9AE1','#8B7CF6','#E86A9A','#F28A2E','#E0A81C','#E5604D'];
var AUTO={'#2F9E6A':['#FF6A00','#10C763'],'#1FA2A6':['#FF6A00','#84CC16'],'#3B9AE1':['#FF6A00','#10C763'],'#8B7CF6':['#FF6A00','#10C763'],'#E86A9A':['#FF8A00','#10C763'],'#F28A2E':['#E11D48','#10C763'],'#E0A81C':['#EF4444','#10C763'],'#E5604D':['#F59E0B','#10C763']};
var SHOPC=['#FF6A00','#EF4444','#E11D48','#F59E0B','#EC4899','#8B5CF6','#3B82F6','#64748B'];
var PEOPLEC=['#10C763','#22C55E','#14B8A6','#84CC16','#3B82F6','#06B6D4','#8B5CF6','#64748B'];
function h2r(h){h=h.replace('#','');return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function r2h(r){return '#'+r.map(function(x){x=Math.max(0,Math.min(255,Math.round(x)));return ('0'+x.toString(16)).slice(-2)}).join('')}
function mix(a,b,t){var x=h2r(a),y=h2r(b);return r2h([x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t,x[2]+(y[2]-x[2])*t])}
function lum(h){var c=h2r(h).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function contrast(a,b){var l1=lum(a),l2=lum(b),t;if(l1<l2){t=l1;l1=l2;l2=t}return(l1+.05)/(l2+.05)}
function ensure(col,bg,dark){var c=col,i=0;while(contrast(c,bg)<2.2&&i<20){c=mix(c,dark?'#FFFFFF':'#000000',.08);i++}return c}
function onColor(h){return lum(h)>.42?'#14201A':'#FFFFFF'}
function amtPair(){var s=db.settings;if(s.amtMode==='custom')return[s.amtShop||AUTO[ACCENTS[0]][0],s.amtPeople||AUTO[ACCENTS[0]][1]];return AUTO[s.accent||ACCENTS[0]]||AUTO[ACCENTS[0]]}
function applyColors(){
  var dark=isDark(),acc=db.settings.accent||ACCENTS[0],st=D.documentElement.style;
  function set(k,v){st.setProperty(k,v)}
  var pri=dark?mix(acc,'#000000',.2):acc,ptx=onColor(pri),bl=mix(acc,'#FFFFFF',.35);
  set('--pri',pri);set('--pri-tx',ptx);set('--pri-sub',ptx==='#FFFFFF'?'#EEF1F3':'#1E2622');
  if(dark){set('--btn-l',bl);set('--btn-l-tx',onColor(bl));set('--pill',mix(acc,'#121212',.74));set('--pill-tx',bl);set('--chip',mix(acc,'#1E1E1E',.8));set('--chip-tx',bl);set('--accent-fg',bl)}
  else{set('--btn-l',mix(acc,'#FFFFFF',.78));set('--btn-l-tx',mix(acc,'#000000',.62));set('--pill',mix(acc,'#FFFFFF',.8));set('--pill-tx',mix(acc,'#000000',.55));set('--chip',mix(acc,'#FFFFFF',.86));set('--chip-tx',mix(acc,'#000000',.55));set('--accent-fg',mix(acc,'#000000',.38))}
  var cb=dark?'#1E1E1E':'#FFFFFF',pr=amtPair(),a=ensure(pr[0],cb,dark),b=ensure(pr[1],cb,dark);
  if(dark){a=mix(a,'#FFFFFF',.12);b=mix(b,'#FFFFFF',.12)}
  set('--org',a);set('--org-bg',mix(a,cb,dark?.8:.86));set('--on-org',onColor(a));
  set('--grn',b);set('--grn-bg',mix(b,cb,dark?.8:.86));set('--on-grn',onColor(b));
}

/* ---------- theme / language / status bar ---------- */
function isDark(){var t=db.settings.theme;return t==='dark'||(t==='system'&&W.matchMedia&&W.matchMedia('(prefers-color-scheme: dark)').matches)}
function statusBar(color,dark){var S=PL('StatusBar');if(!S)return;try{S.setOverlaysWebView({overlay:false});S.setStyle({style:dark?'DARK':'LIGHT'});S.setBackgroundColor({color:color})}catch(e){}}
function applyTheme(){var d=isDark(),acc=db.settings.accent||ACCENTS[0];D.documentElement.setAttribute('data-theme',d?'dark':'light');applyColors();if(!db.settings.onboarded){var pc=d?mix(acc,'#000000',.2):acc;statusBar(pc,lum(pc)<.42)}else statusBar(d?'#121212':'#F7F7F7',d)}
function applyLang(){L=db.settings.lang&&I[db.settings.lang]?db.settings.lang:detectLang();D.documentElement.lang=L;D.documentElement.dir=L==='ar'?'rtl':'ltr';D.title=T('app')}

/* ---------- ui state ---------- */
var ui={tab:'shop',pid:null,q:'',ob:0,dd:null};
var app=$('#app');
var stack=[];
var toastT=null;
function toast(m){var t=$('#toast');t.innerHTML='<span>'+esc(m)+'</span>';clearTimeout(toastT);toastT=setTimeout(function(){t.innerHTML=''},1800)}
function layer(id,html,onclose){stack=stack.filter(function(x){return x.id!==id});$('#'+id).innerHTML=html;stack.push({id:id,onclose:onclose});return $('#'+id)}
function closeLayer(id){$('#'+id).innerHTML='';stack=stack.filter(function(x){return x.id!==id})}
function closeTop(){var t=stack[stack.length-1];if(!t)return false;closeLayer(t.id);if(t.onclose)t.onclose();return true}
function render(){
  var v=$('.view',app),st=v?v.scrollTop:0;
  applyTheme();
  if(!db.settings.onboarded){app.innerHTML=obHTML();return}
  app.innerHTML=ui.pid?detailHTML():(ui.tab==='profile'?profileHTML():ui.tab==='stats'?statsHTML():homeHTML()+addBarHTML())+navHTML();
  var nv=$('.view',app);if(nv&&st)nv.scrollTop=st;
}

/* ---------- onboarding ---------- */
function obHTML(){
  var i=ui.ob,t=T('ob'+(i+1)+'t'),d=T('ob'+(i+1)+'d');
  return '<div class="ob"><div class="sk">'+(i<2?'<button data-a="obskip">'+T('skip')+'</button>':'')+'</div>'+
  '<div class="obm"><div class="tile" style="background:none">'+LOGO+'</div><h2>'+t+'</h2><p>'+d+'</p>'+
  (i===2?'<input id="obn" maxlength="30" placeholder="'+esc(T('ob3ph'))+'" value="'+esc(db.settings.shopName)+'" autocomplete="off">':'')+
  '<div class="dots"><i class="'+(i===0?'on':'')+'"></i><i class="'+(i===1?'on':'')+'"></i><i class="'+(i===2?'on':'')+'"></i></div></div>'+
  '<button class="nx" data-a="'+(i<2?'obnext':'obstart')+'">'+T(i<2?'next':'start')+'</button></div>';
}
function finishOb(){var n=$('#obn');if(n)db.settings.shopName=n.value.trim();db.settings.onboarded=true;save();render()}

/* ---------- home ---------- */
function secList(sec){return db.persons.filter(function(p){return p.sec===sec})}
function secStats(sec){var t=0,n=0,od=0,oa=0;secList(sec).forEach(function(p){var b=bal(p.id);if(b>0){t+=b;n++;var d=dueInfo(p.id);if(d&&dayDiff(d.due)>0){od++;oa+=d.amount}}});return{total:Math.round(t*100)/100,n:n,od:od,oa:Math.round(oa*100)/100}}
function homeHTML(){
  var sec=ui.tab,s=secStats(sec);
  return '<div class="view sec-'+sec+'"><div class="search"><input id="q" placeholder="'+esc(T('search'))+'" value="'+esc(ui.q)+'" autocomplete="off"></div>'+
  '<section class="sum"><div class="l">'+T(sec==='shop'?'totShop':'totPeople')+'</div><div class="b">'+fmt(s.total)+' <small>'+cur()+'</small></div></section>'+
  '<div class="list" id="list">'+listHTML()+'</div></div>';
}
function addBarHTML(){return '<div class="addbar"><button class="addb" data-a="add">'+T(ui.tab==='shop'?'addShop':'addPeople')+'</button></div>'}
function emptyBox(text,icon){var p=String(text).split('\n');return '<div class="empty"><div class="eic">'+ic(icon||'book')+'</div><b>'+esc(p[0])+'</b>'+(p[1]?'<span>'+esc(p[1])+'</span>':'')+'</div>'}
function listHTML(){
  var q=ui.q.trim().toLowerCase(),all=secList(ui.tab);
  function pre(p){var n=p.name.toLowerCase();return n.indexOf(q)===0?0:n.split(/\s+/).some(function(w){return w.indexOf(q)===0})?1:(p.phone||'').replace(/\s+/g,'').indexOf(q.replace(/\s+/g,''))>-1?2:9}
  var ps=all.filter(function(p){return !q||pre(p)<9});
  if(!all.length)return emptyBox(T(ui.tab==='shop'?'emptyShop':'emptyPeople'),'book');
  if(!ps.length)return emptyBox(T('noMatch'),'search');
  ps.sort(function(a,b){var sa=bal(a.id)>0?0:1,sb=bal(b.id)>0?0:1;return (q?pre(a)-pre(b):0)||sa-sb||lastAct(b)-lastAct(a)});
  return ps.map(cardHTML).join('');
}
function dueLine(p,open){if(!open)return '';var d=dueInfo(p.id);if(!d)return '';var x=dueTxt(d.due);return '<div class="dv'+(x.late?' late':'')+'">'+ic('cal')+x.t+' · '+fmt(d.amount)+' '+cur()+'</div>'}
function cardHTML(p){
  var b=bal(p.id),ld=lastDebt(p.id),open=b>0;
  return '<button class="card" data-a="open" data-id="'+p.id+'"><div class="r"><div class="av">'+esc(first(p.name))+'</div><div class="nm">'+esc(p.name)+'</div>'+
  '<div class="amt'+(open?'':' z')+'"><b class="'+(open?'':'st')+'">'+(open?fmt(b):T('settled'))+'</b>'+(open?'<small>'+cur()+'</small>':'')+'</div></div>'+
  '<div class="s"><span>'+(p.phone?ic('phone')+'<bdi>'+esc(p.phone)+'</bdi>':'')+'</span><span>'+(ld?T('lastDebt')+rel(ld):T('noDebt'))+'</span></div>'+dueLine(p,open)+'</button>';
}
function navHTML(){
  function b(k,i,l){return '<button class="'+(ui.tab===k?'on':'')+'" data-a="tab" data-v="'+k+'"><div class="pl">'+ic(i)+'</div>'+l+'</button>'}
  return '<nav class="nav">'+b('shop','up',T('shop'))+b('people','down',T('people'))+b('stats','chart',T('stats'))+b('profile','user',T('profile'))+'</nav>';
}

/* ---------- person detail ---------- */
function detailHTML(){
  var p=person(ui.pid);if(!p){ui.pid=null;return homeHTML()+navHTML()}
  var b=bal(p.id),sec=p.sec;
  var ents=db.entries.filter(function(e){return e.pid===p.id}).sort(function(a,b){return b.date<a.date?-1:b.date>a.date?1:b.at-a.at});
  return '<div class="view sec-'+sec+'"><div class="bar"><button class="cb" data-a="back">'+ic('arrowl','fwd')+'</button><button class="cb" data-a="more">'+ic('dots')+'</button></div>'+
  '<div class="hero"><div class="av big">'+esc(first(p.name))+'</div><b class="hn">'+esc(p.name)+'</b>'+
  (p.phone?'<a class="call" data-a="call" href="tel:'+esc(p.phone.replace(/[^\d+]/g,''))+'">'+ic('phonecall')+'<bdi>'+esc(p.phone)+'</bdi></a>':'')+
  '<div class="l">'+T(sec==='shop'?'remShop':'remPeople')+'</div><div class="b'+(b>0?'':' z')+'">'+fmt(b)+' <small>'+cur()+'</small></div>'+
  (p.limit?'<div class="lim'+(b>p.limit?' late':'')+'">'+T('limitLabel')+fmt(p.limit)+' '+cur()+'</div>':'')+
  '<div class="two"><button class="btn btn-sec" data-a="newdebt">'+ic('plus')+T('newDebt')+'</button><button class="btn btn-l" data-a="pay">'+ic('check')+T('addPay')+'</button></div></div>'+
  '<div class="h">'+T('history')+'</div><div class="hist">'+(ents.length?'<div class="grp">'+ents.map(entHTML).join('')+'</div>':emptyBox(T('noEntries'),'list'))+'</div></div>';
}
function entHTML(e){
  var d=e.type==='debt',col=d?'var(--sec)':'var(--oth)';
  return '<button class="en" data-a="entry" data-id="'+e.id+'"><div class="m"><b>'+T(d?'debt':'payment')+'</b><span>'+fdate(e.date)+(d&&e.due?' · '+T('due')+' '+fdate(e.due):'')+'</span>'+
  (d&&e.items?'<div><em class="chipb" data-a="items" data-id="'+e.id+'">'+ic('list')+T('purchases')+'</em></div>':'')+'</div><div class="a" style="color:'+col+'">'+fmt(e.amount)+'</div></button>';
}

/* ---------- profile ---------- */
function dd(key,opts,sel){
  if(ui.dd!==key)return '';
  return '<div class="dd">'+opts.map(function(o){return '<button class="'+(o[0]===sel?'on':'')+'" data-a="set'+key+'" data-v="'+o[0]+'"><span>'+esc(o[1])+'</span>'+(o[0]===sel?ic('check'):'')+'</button>'}).join('')+'</div>';
}
function profileHTML(){
  var s=db.settings,name=s.shopName||T('defShop'),lock=s.lock;
  var langs=[['ar','العربية'],['en','English'],['fr','Français']];
  var themes=[['light',T('light')],['dark',T('dark')],['system',T('system')]];
  var curs=Object.keys(CURS).map(function(k){return[k,k+' · '+(CURS[k][L]||CURS[k].en)]});
  var methods=[['pin',T('pin')]];if(bioOK||(lock&&lock.m==='bio'))methods.push(['bio',T('fingerprint')]);
  var delays=[['0',T('immediately')],['30',T('m30')],['60',T('m1')],['300',T('m5')],['900',T('m15')]];
  function nm(list,v){return list.filter(function(x){return x[0]===v})[0][1]}
  var acc=s.accent||ACCENTS[0],pr=amtPair();
  var secRows='';
  if(lock){
    secRows+='<div class="rw"><button class="row" data-a="dd" data-v="lockm">'+ic('finger')+'<span class="k">'+T('lockMethod')+'</span><span class="v">'+nm(methods,lock.m||'pin')+'</span>'+ic('sel')+'</button>'+dd('lockm',methods,lock.m||'pin')+'</div>';
    secRows+='<div class="rw"><button class="row" data-a="dd" data-v="lockd">'+ic('lock')+'<span class="k">'+T('lockAfter')+'</span><span class="v">'+nm(delays,String(s.lockDelay||0))+'</span>'+ic('sel')+'</button>'+dd('lockd',delays,String(s.lockDelay||0))+'</div>';
    if(lock.m!=='bio')secRows+='<div class="rw"><button class="row" data-a="lockchange">'+ic('pencil')+'<span class="k">'+T('changePin')+'</span>'+ic('chev','fwd')+'</button></div>';
  }
  return '<div class="view"><div class="pf"><div class="pav">'+esc(first(name))+'</div><b>'+esc(name)+'</b><button data-a="editname">'+ic('pencil')+T('editName')+'</button></div>'+
  '<div class="h">'+T('prefs')+'</div><div class="grp">'+
  '<div class="rw"><button class="row" data-a="dd" data-v="lang">'+ic('globe')+'<span class="k">'+T('lang')+'</span><span class="v">'+nm(langs,L)+'</span>'+ic('sel')+'</button>'+dd('lang',langs,L)+'</div>'+
  '<div class="rw"><button class="row" data-a="dd" data-v="theme">'+ic('contrast')+'<span class="k">'+T('theme')+'</span><span class="v">'+nm(themes,s.theme)+'</span>'+ic('sel')+'</button>'+dd('theme',themes,s.theme)+'</div>'+
  '<div class="rw"><button class="row" data-a="accent">'+ic('palette')+'<span class="k">'+T('accent')+'</span><span class="dot" style="background:'+acc+'"></span>'+ic('chev','fwd')+'</button></div>'+
  '<div class="rw"><button class="row" data-a="amts">'+ic('drop')+'<span class="k">'+T('amts')+'</span><span class="dot2"><i style="background:var(--org)"></i><i style="background:var(--grn)"></i></span>'+ic('chev','fwd')+'</button></div>'+
  '<div class="rw"><button class="row" data-a="togalerts">'+ic('bell')+'<span class="k">'+T('alerts')+'</span><span class="sw'+(s.alerts?' on':'')+'"></span></button></div></div>'+
  '<div class="h">'+T('security')+'</div><div class="grp">'+
  '<div class="rw"><button class="row" data-a="locktoggle">'+ic('lock')+'<span class="k">'+T('appLock')+'</span><span class="sw'+(lock?' on':'')+'"></span></button></div>'+secRows+'</div>'+
  '<div class="h">'+T('data')+'</div><div class="grp">'+
  '<div class="rw"><button class="row" data-a="dd" data-v="cur">'+ic('coin')+'<span class="k">'+T('currency')+'</span><span class="v">'+cur()+'</span>'+ic('sel')+'</button>'+dd('cur',curs,s.currency)+'</div>'+
  '<div class="rw"><button class="row" data-a="snaps">'+ic('book')+'<span class="k">'+T('snaps')+'</span><span class="v">'+loadSnaps().length+'</span>'+ic('chev','fwd')+'</button></div>'+
  '<div class="rw"><button class="row" data-a="csvall">'+ic('ul')+'<span class="k">'+T('csvAll')+'</span>'+ic('chev','fwd')+'</button></div>'+
  '<div class="rw"><button class="row" data-a="export">'+ic('ul')+'<span class="k">'+T('backup')+'</span>'+ic('chev','fwd')+'</button></div>'+
  '<div class="rw"><button class="row" data-a="import">'+ic('dl')+'<span class="k">'+T('restore')+'</span>'+ic('chev','fwd')+'</button></div></div></div>';
}

/* ---------- sheets ---------- */
function confirmBox(msg,okLabel,cb,danger){
  layer('ov2','<div class="bk" data-a="bk" data-l="ov2"></div><div class="sh"><div class="grab"></div><h3 style="margin-bottom:6px">'+esc(msg)+'</h3><div class="acts"><button class="btn btn-o" data-a="bk" data-l="ov2">'+T('cancel')+'</button><button class="btn '+(danger?'':'btn-pri')+'" style="'+(danger?'background:#E5483B;color:#fff':'')+'" data-a="okc">'+esc(okLabel)+'</button></div></div>');
  confirmCb=cb;
}
var confirmCb=null,purCb=null,form=null;
function openPurch(text,cb){
  purCb=cb;var n=lines(text).length;
  layer('ov2','<div class="bk" data-a="bk" data-l="ov2"></div><div class="sh half"><div class="grab"></div><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><h3>'+T('purchases')+'</h3><span id="pcn" style="font-size:13px;color:var(--mu)">'+(n?I[L].itm(n):'')+'</span></div><p class="hint">'+T('purSub')+'</p>'+
  '<textarea class="ta" id="pt" placeholder="'+esc(T('purPh'))+'">'+esc(text)+'</textarea><div class="acts"><button class="btn btn-o" data-a="pclear">'+T('clear')+'</button><button class="btn btn-pri w2" data-a="pdone">'+T('done')+'</button></div></div>');
  setTimeout(function(){var t=$('#pt');if(t)t.focus()},200);
}
function openDebtForm(sec,pid){
  var p=pid?person(pid):null;form={sec:sec,pid:pid||null,items:''};
  var names=secList(sec).map(function(x){return '<option value="'+esc(x.name)+'">'}).join('');
  var chips=[100,500,1000,5000,10000].map(function(v){return '<button data-a="chip" data-v="'+v+'">'+fmt(v)+'</button>'}).join('');
  layer('ov','<div class="full sec-'+sec+'"><div class="fh"><h3>'+T(sec==='shop'?'fDebtShop':'fDebtPeople')+'</h3><button class="cb" data-a="bk" data-l="ov">'+ic('x')+'</button></div><div class="body">'+
  '<div class="fg"><label class="lb">'+T('name')+'</label><div class="nrow"><input class="in" id="fn" list="dl" autocomplete="off" '+(p?'readonly value="'+esc(p.name)+'"':'')+'><datalist id="dl">'+names+'</datalist>'+(p?'':'<button class="cb" data-a="contact" aria-label="'+esc(T('contactBtn'))+'">'+ic('user')+'</button>')+'</div></div>'+
  '<div class="fg"><label class="lb">'+T('phone')+'</label><input class="in" id="fp" type="tel" inputmode="tel" value="'+esc(p?p.phone||'':'')+'"></div>'+
  '<div class="fg"><label class="lb">'+T('amount')+' ('+cur()+')</label><input class="in big" id="fa" inputmode="decimal" placeholder="0" autocomplete="off"><div class="chips">'+chips+'</div></div>'+
  '<div class="fg"><button class="pc" data-a="purch"><span class="i">'+ic('list')+'</span><span class="m"><b>'+T('purchases')+'</b><span id="pcs">'+T('purHint')+'</span></span>'+ic('chev','fwd')+'</button></div>'+
  '<div class="fg"><label class="lb">'+T('date')+'</label><input class="in" id="fd" type="date" value="'+todayStr()+'"></div>'+
  '<div class="fg"><label class="lb">'+T('dueDate')+' <span class="opt">('+T('dueOpt')+')</span></label><input class="in" id="fdd" type="date" value=""><div class="chips"><button data-a="dueadd" data-v="7">'+T('d7')+'</button><button data-a="dueadd" data-v="15">'+T('d15')+'</button><button data-a="dueadd" data-v="30">'+T('d30')+'</button><button data-a="dueadd" data-v="0">'+T('clearDue')+'</button></div></div></div>'+
  '<div class="foot"><button class="btn btn-sec" data-a="savedebt">'+ic('check')+T('saveDebt')+'</button></div></div>');
}
function addDays(str,n){var a=str.split('-'),d=new Date(+a[0],+a[1]-1,+a[2]+n);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function saveDebt(){
  var name=$('#fn').value.trim(),amt=num($('#fa').value),phone=$('#fp').value.trim(),due=$('#fdd').value||'';
  if(!name){toast(T('needName'));return}
  if(amt<=0){toast(T('needAmount'));return}
  var p=form.pid?person(form.pid):null;
  if(!p)p=secList(form.sec).filter(function(x){return x.name.toLowerCase()===name.toLowerCase()})[0]||null;
  var items=form.items.trim(),date=$('#fd').value||todayStr(),sec=form.sec;
  function commit(){
    if(!p){p={id:uid(),sec:sec,name:name,phone:phone,created:Date.now()};db.persons.push(p)}
    else if(!p.phone&&phone)p.phone=phone;
    db.entries.push({id:uid(),pid:p.id,type:'debt',amount:amt,date:date,due:due,items:items,at:Date.now()});
    save();closeLayer('ov2');closeLayer('ov');toast(T('saved'));render();
    if(due&&db.settings.alerts)ensureNotifPerm(function(ok){if(!ok)toast(T('alertsDenied'))});
  }
  if(p&&p.limit&&bal(p.id)+amt>p.limit)confirmBox(T('overLimit'),T('saveAnyway'),commit);else commit();
}
function openPay(pid){
  var p=person(pid),rem=bal(pid);form={pid:pid,rem:rem};
  layer('ov','<div class="bk" data-a="bk" data-l="ov"></div><div class="sh sec-'+p.sec+'"><div class="grab"></div><h3>'+T('fPay')+'</h3><p class="hint" style="margin-top:6px">'+esc(p.name)+' · '+T('remaining')+fmt(rem)+' '+cur()+'</p>'+
  '<label class="lb">'+T('amount')+' ('+cur()+')</label><input class="in big" id="fa" inputmode="decimal" placeholder="0" autocomplete="off"><div class="chips"><button data-a="payfull">'+T('full')+'</button></div>'+
  '<label class="lb">'+T('date')+'</label><input class="in" id="fd" type="date" value="'+todayStr()+'">'+
  '<div class="acts"><button class="btn btn-o" data-a="bk" data-l="ov">'+T('cancel')+'</button><button class="btn btn-pri w2" data-a="savepay">'+ic('check')+T('savePay')+'</button></div></div>');
}
function savePay(){
  var amt=num($('#fa').value);if(amt<=0){toast(T('needAmount'));return}
  db.entries.push({id:uid(),pid:form.pid,type:'payment',amount:amt,date:$('#fd').value||todayStr(),items:'',at:Date.now()});
  save();closeLayer('ov');toast(T('saved'));render();
}
function openMenu(html){layer('ov','<div class="bk" data-a="bk" data-l="ov"></div><div class="sh"><div class="grab"></div>'+html+'</div>')}
function openEditPerson(pid){
  var p=person(pid);form={pid:pid};
  layer('ov','<div class="bk" data-a="bk" data-l="ov"></div><div class="sh"><div class="grab"></div><h3>'+T('editPerson')+'</h3><label class="lb">'+T('name')+'</label><input class="in" id="fn" value="'+esc(p.name)+'" autocomplete="off"><label class="lb">'+T('phone')+'</label><input class="in" id="fp" type="tel" inputmode="tel" value="'+esc(p.phone||'')+'"><label class="lb">'+T('limit')+'</label><input class="in" id="fl" inputmode="decimal" value="'+(p.limit||'')+'" placeholder="0"><p class="hint" style="margin:6px 0 0">'+T('limitHint')+'</p><div class="acts"><button class="btn btn-o" data-a="bk" data-l="ov">'+T('cancel')+'</button><button class="btn btn-pri w2" data-a="saveperson">'+T('save')+'</button></div></div>');
}
function openEditName(){
  var n=db.settings.shopName;
  layer('ov','<div class="bk" data-a="bk" data-l="ov"></div><div class="sh"><div class="grab"></div><h3>'+T('editName')+'</h3><div class="avp"><div class="pav" id="pv">'+esc(first(n||T('defShop')))+'</div><div class="hint" style="margin:0">'+T('picHint')+'</div></div><label class="lb">'+T('shopName')+'</label><input class="in" id="nm" maxlength="30" value="'+esc(n)+'" autocomplete="off"><div class="acts"><button class="btn btn-o" data-a="bk" data-l="ov">'+T('cancel')+'</button><button class="btn btn-pri w2" data-a="savename">'+T('save')+'</button></div></div>');
}

function statsHTML(){
  var sh=secStats('shop'),pp=secStats('people'),net=Math.round((pp.total-sh.total)*100)/100,ym=todayStr().slice(0,7),m={shop:{d:0,p:0},people:{d:0,p:0}};
  db.entries.forEach(function(e){var p=person(e.pid);if(!p||e.date.slice(0,7)!==ym)return;m[p.sec][e.type==='debt'?'d':'p']+=e.amount});
  function top(sec){return secList(sec).map(function(p){return{p:p,b:bal(p.id)}}).filter(function(x){return x.b>0}).sort(function(a,b){return b.b-a.b}).slice(0,5)}
  function bars(list,col){if(!list.length)return '<div class="empty" style="min-height:90px;padding:14px">'+T('noData')+'</div>';var mx=list[0].b;return list.map(function(x){return '<button class="bar2" data-a="open" data-id="'+x.p.id+'"><div class="bt2"><span>'+esc(x.p.name)+'</span><b style="color:'+col+'">'+fmt(x.b)+'</b></div><div class="bk2"><i style="width:'+Math.max(4,Math.round(x.b/mx*100))+'%;background:'+col+'"></i></div></button>'}).join('')}
  function row(l,v,c){return '<div class="sr"><span>'+l+'</span><b'+(c?' style="color:'+c+'"':'')+'>'+fmt(v)+' '+cur()+'</b></div>'}
  return '<div class="view"><div class="top">'+T('stats')+'</div>'+
  '<section class="sum"><div class="l">'+T('net')+'</div><div class="b">'+(net>0?'+':'')+fmt(net)+' <small>'+cur()+'</small></div><div class="m" style="margin-bottom:0">'+T('netHint')+'</div></section>'+
  '<div class="pvw" style="margin:12px 14px 0"><div><span>'+T('people')+'</span><b style="color:var(--grn)">'+fmt(pp.total)+'</b></div><div><span>'+T('shop')+'</span><b style="color:var(--org)">'+fmt(sh.total)+'</b></div></div>'+
  '<div class="h">'+T('thisMonth')+'</div><div class="grp">'+row(T('people')+' · '+T('newDebts'),m.people.d,'var(--grn)')+row(T('people')+' · '+T('paymentsRec'),m.people.p)+row(T('shop')+' · '+T('newDebts'),m.shop.d,'var(--org)')+row(T('shop')+' · '+T('paymentsRec'),m.shop.p)+'</div>'+
  '<div class="h">'+T('overdueTot')+'</div><div class="grp">'+row(T('people')+' ('+pp.od+')',pp.oa,pp.od?'#E5483B':'')+row(T('shop')+' ('+sh.od+')',sh.oa,sh.od?'#E5483B':'')+'</div>'+
  '<div class="h">'+T('topCust')+'</div><div class="grp" style="padding:4px 14px">'+bars(top('people'),'var(--grn)')+'</div>'+
  '<div class="h">'+T('topSup')+'</div><div class="grp" style="padding:4px 14px">'+bars(top('shop'),'var(--org)')+'</div></div>';
}
function openAccent(){
  var cur0=db.settings.accent||ACCENTS[0];
  openMenu('<h3 style="margin-bottom:12px">'+T('accent')+'</h3><div class="sws">'+ACCENTS.map(function(c){return '<button class="swc" data-a="setacc" data-v="'+c+'" style="background:'+c+';color:'+onColor(c)+'">'+(c===cur0?ic('check'):'')+'</button>'}).join('')+'</div>');
}
function openAmts(){
  var s=db.settings,custom=s.amtMode==='custom',pr=amtPair();
  function sw(list,sel,act){return '<div class="sws">'+list.map(function(c){return '<button class="swc" data-a="'+act+'" data-v="'+c+'" style="background:'+c+';color:'+onColor(c)+'">'+(c.toLowerCase()===String(sel).toLowerCase()?ic('check'):'')+'</button>'}).join('')+'</div>'}
  openMenu('<h3 style="margin-bottom:12px">'+T('amts')+'</h3><div class="seg"><button class="'+(custom?'':'on')+'" data-a="amode" data-v="auto">'+T('auto')+'</button><button class="'+(custom?'on':'')+'" data-a="amode" data-v="custom">'+T('custom')+'</button></div>'+
  '<div class="pvw"><div><span>'+T('shop')+'</span><b style="color:var(--org)">35,000</b></div><div><span>'+T('people')+'</span><b style="color:var(--grn)">12,500</b></div></div>'+
  (custom?'<label class="lb">'+T('shopAmt')+'</label>'+sw(SHOPC,pr[0],'setshopc')+'<label class="lb">'+T('peopleAmt')+'</label>'+sw(PEOPLEC,pr[1],'setpplc'):'<p class="hint">'+T('amtAutoHint')+'</p>'));
}

/* ---------- app lock ---------- */
var lk=null,hiddenAt=0,skipNext=0,fails=0,blockedUntil=0,bioOK=false;
function sha(s){
  if(W.crypto&&W.crypto.subtle&&W.TextEncoder)return W.crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('')});
  var h=5381,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return Promise.resolve('f'+h);
}
function lockEl(){return $('#lock')}
function isBio(){return !!(db.settings.lock&&db.settings.lock.m==='bio')}
function showLock(mode,cb,cancelable){
  lk={mode:mode,buf:'',first:'',cb:cb||null,cancel:!!cancelable,busy:false};
  lockEl().classList.add('on');
  if(mode==='unlock'&&isBio()){drawBio('',false);bioUnlock();return}
  drawLock('');
}
function hideLock(){lk=null;lockEl().classList.remove('on');lockEl().innerHTML=''}
function lkTitle(){return T({unlock:'enterPin',verify:'curPin',set:'setPin',confirm:'confirmPin',setnew:'newPin'}[lk.mode])}
function drawLock(msg,err){
  var keys='';for(var n=1;n<=9;n++)keys+='<button data-a="lk" data-k="'+n+'">'+n+'</button>';
  keys+=lk.cancel?'<button class="ge" data-a="lkcancel">'+T('cancel')+'</button>':'<span></span>';
  keys+='<button data-a="lk" data-k="0">0</button><button class="ge" data-a="lk" data-k="del">'+ic('back')+'</button>';
  lockEl().innerHTML='<div class="lk"><div class="lt"><div class="lg">'+LOGO+'</div><h2>'+lkTitle()+'</h2><div class="sb'+(err?' err':'')+'" id="lkm">'+esc(msg||'')+'</div><div class="pd" id="pd"><i></i><i></i><i></i><i></i></div></div><div class="kp">'+keys+'</div></div>';
}
function drawBio(msg,off){
  lockEl().innerHTML='<div class="lk"><div class="lt"><div class="lg">'+LOGO+'</div><h2>'+T('app')+'</h2><div class="sb'+(msg?' err':'')+'">'+esc(msg||'')+'</div></div><div class="bt"><button class="btn btn-pri" data-a="bioretry">'+ic('finger')+T('bioBtn')+'</button>'+(off?'<button class="btn btn-o" style="margin-top:10px" data-a="biooff">'+T('bioOff')+'</button>':'')+'</div></div>';
}
function dots(){var d=lockEl().querySelectorAll('.pd i');for(var i=0;i<4;i++)d[i].className=i<lk.buf.length?'on':''}
function lkMsg(m,err){var e=$('#lkm');if(e){e.textContent=m;e.className='sb'+(err?' err':'')}}
function lkErr(m){
  lkMsg(m,true);var pd=$('#pd');if(pd){pd.classList.remove('sh2');void pd.offsetWidth;pd.classList.add('sh2')}
  lk.buf='';lk.busy=false;setTimeout(function(){if(lk&&$('#pd'))dots()},250);
}
function lkKey(k){
  if(!lk||lk.busy)return;
  if(k==='del'){lk.buf=lk.buf.slice(0,-1);dots();return}
  if(lk.buf.length>=4)return;
  if((lk.mode==='unlock'||lk.mode==='verify')&&Date.now()<blockedUntil){lkMsg(T('tooMany'),true);return}
  lk.buf+=k;dots();
  if(lk.buf.length<4)return;
  lk.busy=true;var pin=lk.buf,mode=lk.mode;
  setTimeout(function(){lkDone(mode,pin)},120);
}
function lkDone(mode,pin){
  var lock=db.settings.lock;
  if(mode==='unlock'||mode==='verify'){
    sha(lock.s+pin).then(function(h){
      if(!lk)return;
      if(h===lock.h){fails=0;var cb=lk.cb;hideLock();if(cb)cb()}
      else{fails++;if(fails>=5){blockedUntil=Date.now()+30000;fails=0;lkErr(T('tooMany'))}else lkErr(T('wrongPin'))}
    });return;
  }
  if(mode==='set'||mode==='setnew'){lk.first=pin;lk.buf='';lk.mode='confirm';lk.busy=false;drawLock('');return}
  if(mode==='confirm'){
    if(pin!==lk.first){lk.mode='set';lk.buf='';lk.first='';lk.busy=false;drawLock(T('pinMismatch'),true);return}
    var s=uid();sha(s+pin).then(function(h){db.settings.lock={m:'pin',s:s,h:h};save();hideLock();toast(T('lockSet'));render()});
  }
}
/* biometrics */
function bioAvail(cb){var B=PL('BiometricAuthNative');if(!B){cb(false);return}try{B.checkBiometry().then(function(r){cb(!!(r&&r.isAvailable))}).catch(function(){cb(false)})}catch(e){cb(false)}}
function bioAuth(cb){
  var B=PL('BiometricAuthNative');if(!B){cb(false,'unavailable');return}
  skipNext=Date.now()+120000;
  try{
    B.internalAuthenticate({reason:T('bioReason'),androidTitle:T('app'),cancelTitle:T('cancel'),allowDeviceCredential:true})
      .then(function(){skipNext=Date.now()+1500;cb(true)})
      .catch(function(e){skipNext=Date.now()+1500;var c=(e&&e.code)||'';cb(false,/NotAvailable|NotEnrolled|passcodeNotSet|noDeviceCredential/i.test(c)?'unavailable':c)});
  }catch(e){skipNext=0;cb(false,'unavailable')}
}
function bioUnlock(){bioAuth(function(ok,err){if(ok){hideLock();return}if(!lk)return;var un=err==='unavailable';drawBio(un?T('bioUnavail'):'',un)})}
function verifyThen(cb){if(isBio())bioAuth(function(ok){if(ok)cb()});else showLock('verify',cb,true)}
function startPin(){showLock('set',null,true);lkMsg(T('pinHint'))}
function startBio(){bioAuth(function(ok,err){if(ok){db.settings.lock={m:'bio'};save();toast(T('lockSet'));render()}else if(err==='unavailable')toast(T('bioUnavail'))})}
function lockToggle(){
  if(db.settings.lock){verifyThen(function(){db.settings.lock=null;save();toast(T('lockOff'));render()});return}
  bioAvail(function(ok){bioOK=ok;if(!ok){startPin();return}
    openMenu('<h3 style="margin-bottom:6px">'+T('lockMethod')+'</h3><button class="mi" data-a="mpin">'+ic('lock')+T('pin')+'</button><button class="mi" data-a="mbio">'+ic('finger')+T('fingerprint')+'</button>')});
}
function lockChange(){verifyThen(function(){showLock('setnew',null,true)})}
function markHidden(){if(db.settings.lock&&!lk&&!hiddenAt)hiddenAt=Date.now()}
function onShown(){
  if(skipNext&&Date.now()<skipNext){skipNext=0;hiddenAt=0;return}
  skipNext=0;
  if(!hiddenAt)return;
  var away=Date.now()-hiddenAt;hiddenAt=0;
  if(db.settings.lock&&!lk&&away>=(db.settings.lockDelay||0)*1000){stack.slice().forEach(function(x){closeLayer(x.id)});showLock('unlock')}
}

/* ---------- backup ---------- */
/* ---------- alerts ---------- */
function hash(x){var h=7;for(var i=0;i<x.length;i++)h=(h*31+x.charCodeAt(i))|0;return Math.abs(h)%1000000000}
var alT=null;
function scheduleAlerts(){clearTimeout(alT);alT=setTimeout(doAlerts,600)}
function doAlerts(){
  var LN=PL('LocalNotifications');if(!LN)return;
  var list=[],now=Date.now();
  if(db.settings.alerts)db.persons.forEach(function(p){
    var di=dueInfo(p.id);if(!di)return;
    var a=di.due.split('-'),dd=new Date(+a[0],+a[1]-1,+a[2],9,0,0),bd=new Date(dd.getTime()-864e5),amt=fmt(di.amount);
    if(bd.getTime()>now)list.push({id:hash('b'+p.id),title:T('app'),body:I[L].dueTomMsg(p.name,amt,cur()),schedule:{at:bd.toISOString()}});
    if(dd.getTime()>now)list.push({id:hash('d'+p.id),title:T('app'),body:I[L].dueTodayMsg(p.name,amt,cur()),schedule:{at:dd.toISOString()}});
  });
  try{
    LN.getPending().then(function(r){var ids=((r&&r.notifications)||[]).map(function(n){return{id:n.id}});return ids.length?LN.cancel({notifications:ids}):null})
      .then(function(){return list.length?LN.schedule({notifications:list}):null}).catch(function(){});
  }catch(e){}
}
function ensureNotifPerm(cb){
  var LN=PL('LocalNotifications');if(!LN){cb(false);return}
  try{LN.checkPermissions().then(function(r){if(r&&r.display==='granted')return true;return LN.requestPermissions().then(function(x){return !!(x&&x.display==='granted')})}).then(cb).catch(function(){cb(false)})}catch(e){cb(false)}
}

/* ---------- automatic snapshots ---------- */
var SNAPK='check.debts.snaps';
function loadSnaps(){try{return JSON.parse(localStorage.getItem(SNAPK)||'[]')}catch(e){return[]}}
function takeSnap(){
  if(!db.persons.length&&!db.entries.length)return;
  var t=todayStr(),a=loadSnaps();if(a.some(function(x){return x.d===t}))return;
  a.unshift({d:t,n:db.persons.length,e:db.entries.length,persons:db.persons,entries:db.entries});
  try{localStorage.setItem(SNAPK,JSON.stringify(a.slice(0,7)))}catch(x){}
}
function openSnaps(){
  var a=loadSnaps();
  openMenu('<h3 style="margin-bottom:4px">'+T('snaps')+'</h3><p class="hint">'+T('snapsHint')+'</p>'+(a.length?a.map(function(x,i){return '<div class="mi"><div style="flex:1"><b style="font-weight:500">'+fdate(x.d)+'</b><div class="hint" style="margin:0">'+I[L].cnt(x.n)+' · '+x.e+' '+T('entriesW')+'</div></div><button class="btn btn-l" style="width:auto;padding:9px 14px" data-a="snaprestore" data-v="'+i+'">'+T('restoreSnap')+'</button></div>'}).join(''):'<div class="empty" style="min-height:90px">'+T('noSnaps')+'</div>'));
}

/* ---------- export ---------- */
function b2u(b){var t=atob(b),u=new Uint8Array(t.length);for(var i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u}
function u2b(u){var t='';for(var i=0;i<u.length;i+=8192)t+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(t)}
function asciiName(p){var a=String(p.name||'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,24);return a||p.id.slice(0,5)}
function shareFile(name,data,b64){
  var FS=PL('Filesystem'),SH=PL('Share');
  if(FS&&SH){
    skipNext=Date.now()+90000;
    var o={path:name,data:data,directory:'CACHE'};if(!b64)o.encoding='utf8';
    FS.writeFile(o).then(function(r){return SH.share({title:name,url:r.uri,dialogTitle:name})}).then(function(){skipNext=Date.now()+1500}).catch(function(e){skipNext=0;if(!/cancel/i.test((e&&e.message)||''))toast('⚠')});
    return;
  }
  var blob=b64?new Blob([b2u(data)],{type:'application/octet-stream'}):new Blob([data],{type:'text/plain'});
  var a=D.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;D.body.appendChild(a);a.click();a.remove();
}
function exportBackup(){
  var copy=JSON.parse(JSON.stringify(db));copy.settings.lock=null;
  shareFile('check-backup-'+todayStr()+'.json',JSON.stringify({app:'check-debts',v:1,data:copy}),false);
}
function csvCell(v){v=String(v==null?'':v);return /[";,\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
function csvRows(persons){
  var rows=[[T('shop')+' / '+T('people'),T('name'),T('phone'),T('date'),T('kind'),T('amount'),T('due'),T('balance'),T('purchases')]];
  persons.forEach(function(p){
    var run=0;
    db.entries.filter(function(e){return e.pid===p.id}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:a.at-b.at}).forEach(function(e){
      run+=e.type==='debt'?e.amount:-e.amount;
      rows.push([T(p.sec),p.name,p.phone||'',e.date,T(e.type==='debt'?'debt':'payment'),e.amount,e.due||'',Math.round(run*100)/100,lines(e.items).join(' | ')]);
    });
  });
  return rows;
}
function csvText(rows){return '\ufeffsep=;\r\n'+rows.map(function(r){return r.map(csvCell).join(';')}).join('\r\n')}
function pdfFromJpegs(pages){
  var enc=new TextEncoder(),chunks=[],len=0,offs=[];
  function put(x){var u=typeof x==='string'?enc.encode(x):x;chunks.push(u);len+=u.length}
  put('%PDF-1.4\n');put(new Uint8Array([37,226,227,207,211,10]));
  var kids=[],n=pages.length,i;
  for(i=0;i<n;i++)kids.push((3+3*i)+' 0 R');
  offs[1]=len;put('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  offs[2]=len;put('2 0 obj\n<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>\nendobj\n');
  for(i=0;i<n;i++){
    var pg=3+3*i,ct=4+3*i,im=5+3*i,c='q 595 0 0 842 0 0 cm /Im0 Do Q';
    offs[pg]=len;put(pg+' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+ct+' 0 R >>\nendobj\n');
    offs[ct]=len;put(ct+' 0 obj\n<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream\nendobj\n');
    offs[im]=len;put(im+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+pages[i].w+' /Height '+pages[i].h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+pages[i].u.length+' >>\nstream\n');
    put(pages[i].u);put('\nendstream\nendobj\n');
  }
  var total=3+3*n,xr=len,x='xref\n0 '+total+'\n0000000000 65535 f \n';
  for(i=1;i<total;i++)x+=('0000000000'+offs[i]).slice(-10)+' 00000 n \n';
  put(x+'trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
  var out=new Uint8Array(len),pos=0;chunks.forEach(function(u){out.set(u,pos);pos+=u.length});return out;
}
function statementPDF(p){
  var fl=D.fonts&&D.fonts.load?Promise.all([D.fonts.load('500 30px Tajawal'),D.fonts.load('700 30px Tajawal')]).catch(function(){}):Promise.resolve();
  return fl.then(function(){
    var Wd=1240,Ht=1754,pad=90,rtl=L==='ar',dir=rtl?-1:1,X0=rtl?Wd-pad:pad,al=rtl?'right':'left',pages=[],cv,cx,y;
    var cols=[0,215,355,535,715].map(function(o){return X0+dir*o}),itemW=Wd-2*pad-715;
    function np(){cv=D.createElement('canvas');cv.width=Wd;cv.height=Ht;cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,Wd,Ht);cx.direction=rtl?'rtl':'ltr';cx.textAlign=al;cx.textBaseline='alphabetic';pages.push(cv);y=pad+30}
    function tx(t,x,yy,f,col){cx.font=f+' Tajawal, sans-serif';cx.fillStyle=col;cx.textAlign=al;cx.fillText(t,x,yy)}
    function fit(t,w,f){cx.font=f+' Tajawal, sans-serif';if(cx.measureText(t).width<=w)return t;while(t.length>1&&cx.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'}
    function line(yy,col){cx.strokeStyle=col;cx.lineWidth=2;cx.beginPath();cx.moveTo(pad,yy);cx.lineTo(Wd-pad,yy);cx.stroke()}
    function head(){var h=[T('date'),T('kind'),T('amount'),T('balance'),T('purchases')];h.forEach(function(t,i){tx(t,cols[i],y,'700 26px','#555')});y+=16;line(y,'#222');y+=44}
    np();
    var b=bal(p.id),sec=p.sec,ac=sec==='shop'?'#D9480F':'#0F9D58';
    tx(db.settings.shopName||T('defShop'),X0,y,'700 46px','#111');y+=52;
    tx(T('stmtTitle')+' · '+todayStr(),X0,y,'400 28px','#666');y+=26;line(y,'#ddd');y+=64;
    tx(p.name,X0,y,'700 40px','#111');y+=46;
    if(p.phone){tx(p.phone,X0,y,'400 28px','#666');y+=40}
    y+=30;tx(T(sec==='shop'?'remShop':'remPeople'),X0,y,'400 26px','#666');y+=66;
    tx(fmt(b)+' '+cur(),X0,y,'700 60px',b>0?ac:'#888');y+=64;
    head();
    var run=0,rows=db.entries.filter(function(e){return e.pid===p.id}).sort(function(a,c){return a.date<c.date?-1:a.date>c.date?1:a.at-c.at}).map(function(e){run+=e.type==='debt'?e.amount:-e.amount;return{e:e,run:Math.round(run*100)/100}});
    rows.forEach(function(r){
      if(y>Ht-pad-100){np();head()}
      var e=r.e,d=e.type==='debt';
      tx(e.date,cols[0],y,'400 28px','#222');
      tx(T(d?'debt':'payment'),cols[1],y,'400 28px',d?'#D9480F':'#0F9D58');
      tx(fmt(e.amount),cols[2],y,'700 28px','#111');
      tx(fmt(r.run),cols[3],y,'400 28px','#444');
      if(e.items)tx(fit(lines(e.items).join('، '),itemW,'400 24px'),cols[4],y,'400 24px','#666');
      y+=22;line(y,'#eee');y+=40;
    });
    pages.forEach(function(c,i){var g=c.getContext('2d');g.direction='ltr';g.font='400 22px Tajawal, sans-serif';g.fillStyle='#999';g.textAlign='center';g.fillText((i+1)+' / '+pages.length,Wd/2,Ht-48)});
    var jp=pages.map(function(c){return{u:b2u(c.toDataURL('image/jpeg',.92).split(',')[1]),w:Wd,h:Ht}});
    return pdfFromJpegs(jp);
  });
}

function importBackup(file){
  var r=new FileReader();
  r.onload=function(){
    try{
      var o=JSON.parse(r.result),d=o&&o.data;
      if(!d||!Array.isArray(d.persons)||!Array.isArray(d.entries))throw 0;
      confirmBox(T('impAsk'),T('impBtn'),function(){
        var keep=db.settings,f=defaults();
        db={v:1,settings:Object.assign(f.settings,d.settings||{}),persons:d.persons,entries:d.entries};
        db.settings.lock=keep.lock;db.settings.lockDelay=keep.lockDelay;db.settings.onboarded=true;
        save();ui.pid=null;applyLang();render();toast(T('impOk'));
      });
    }catch(e){toast(T('impBad'))}
  };
  r.readAsText(file);
}

/* ---------- actions ---------- */
var A={
obnext:function(){var n=$('#obn');ui.ob=Math.min(2,ui.ob+1);render()},
obskip:function(){finishOb()},
obstart:function(){finishOb()},
tab:function(el){ui.tab=el.dataset.v;ui.q='';ui.dd=null;render()},
open:function(el){ui.pid=el.dataset.id;render()},
back:function(){ui.pid=null;render()},
add:function(){openDebtForm(ui.tab)},
newdebt:function(){var p=person(ui.pid);openDebtForm(p.sec,p.id)},
pay:function(){openPay(ui.pid)},
more:function(){openMenu('<button class="mi" data-a="stmt">'+ic('dl')+T('stmt')+'</button><button class="mi" data-a="csvp">'+ic('ul')+T('csvPerson')+'</button><button class="mi" data-a="menuedit">'+ic('pencil')+T('editPerson')+'</button><button class="mi red" data-a="menudel">'+ic('trash')+T('delPersonBtn')+'</button>')},
menuedit:function(){closeLayer('ov');openEditPerson(ui.pid)},
menudel:function(){closeLayer('ov');confirmBox(T('delPerson'),T('del'),function(){var id=ui.pid;db.entries=db.entries.filter(function(e){return e.pid!==id});db.persons=db.persons.filter(function(p){return p.id!==id});save();ui.pid=null;toast(T('deleted'));render()},true)},
saveperson:function(){var n=$('#fn').value.trim();if(!n){toast(T('needName'));return}var p=person(form.pid);p.name=n;p.phone=$('#fp').value.trim();p.limit=num($('#fl').value)||0;save();closeLayer('ov');render()},
entry:function(el){
  var e=db.entries.filter(function(x){return x.id===el.dataset.id})[0];if(!e)return;
  openMenu('<h3 style="margin-bottom:4px">'+T(e.type==='debt'?'debt':'payment')+' · '+fmt(e.amount)+' '+cur()+'</h3><p class="hint">'+fdate(e.date)+'</p><button class="mi red" data-a="entrydel" data-id="'+e.id+'">'+ic('trash')+T('del')+'</button>');
},
entrydel:function(el){var id=el.dataset.id;closeLayer('ov');confirmBox(T('delEntry'),T('del'),function(){db.entries=db.entries.filter(function(e){return e.id!==id});save();toast(T('deleted'));render()},true)},
items:function(el){var e=db.entries.filter(function(x){return x.id===el.dataset.id})[0];openPurch(e.items,function(v){e.items=v.trim();save();render()})},
purch:function(){openPurch(form.items,function(v){form.items=v;var n=lines(v).length,s=$('#pcs');if(s)s.textContent=n?I[L].itm(n):T('purHint')})},
pclear:function(){var t=$('#pt');t.value='';t.focus();$('#pcn').textContent=''},
pdone:function(){var v=$('#pt').value,cb=purCb;closeLayer('ov2');if(cb)cb(v)},
okc:function(){var cb=confirmCb;closeLayer('ov2');if(cb)cb()},
chip:function(el){var f=$('#fa');var v=num(f.value)+Number(el.dataset.v);f.value=String(Math.round(v*100)/100)},
payfull:function(){$('#fa').value=String(Math.max(form.rem,0))},
savedebt:saveDebt,savepay:savePay,
bk:function(el){closeLayer(el.dataset.l)},
editname:openEditName,
savename:function(){db.settings.shopName=$('#nm').value.trim();save();closeLayer('ov');render()},
dd:function(el){ui.dd=ui.dd===el.dataset.v?null:el.dataset.v;render()},
setlang:function(el){db.settings.lang=el.dataset.v;ui.dd=null;save();applyLang();render()},
settheme:function(el){db.settings.theme=el.dataset.v;ui.dd=null;save();render()},
setcur:function(el){db.settings.currency=el.dataset.v;ui.dd=null;save();render()},
locktoggle:lockToggle,lockchange:lockChange,
mpin:function(){closeLayer('ov');startPin()},
mbio:function(){closeLayer('ov');startBio()},
setlockm:function(el){var v=el.dataset.v;ui.dd=null;render();if(v===((db.settings.lock&&db.settings.lock.m)||'pin'))return;verifyThen(v==='bio'?startBio:startPin)},
setlockd:function(el){db.settings.lockDelay=Number(el.dataset.v);ui.dd=null;save();render()},
bioretry:function(){bioUnlock()},
biooff:function(){db.settings.lock=null;save();hideLock();render()},
accent:openAccent,
contact:function(){var P=PL('PhonePicker');if(!P){toast(T('unavail'));return}skipNext=Date.now()+90000;P.pick().then(function(r){skipNext=Date.now()+1500;if(!r)return;var n=$('#fn'),f=$('#fp');if(n&&!n.readOnly&&r.name)n.value=r.name;if(f&&r.phone)f.value=r.phone}).catch(function(){skipNext=Date.now()+1500})},
dueadd:function(el){var f=$('#fdd'),n=Number(el.dataset.v);if(!n){f.value='';return}f.value=addDays($('#fd').value||todayStr(),n)},
togalerts:function(){if(db.settings.alerts){db.settings.alerts=false;save();render();return}ensureNotifPerm(function(ok){db.settings.alerts=ok;if(!ok)toast(T('alertsDenied'));save();render()})},
snaps:openSnaps,
snaprestore:function(el){var x=loadSnaps()[Number(el.dataset.v)];if(!x)return;confirmBox(T('snapRestoreAsk'),T('restoreSnap'),function(){db.persons=x.persons;db.entries=x.entries;save();ui.pid=null;closeLayer('ov');render();toast(T('impOk'))})},
stmt:function(){var p=person(ui.pid);closeLayer('ov');toast(T('preparing'));statementPDF(p).then(function(u){shareFile('statement-'+asciiName(p)+'-'+todayStr()+'.pdf',u2b(u),true)}).catch(function(){toast('⚠')})},
csvp:function(){var p=person(ui.pid);closeLayer('ov');shareFile('statement-'+asciiName(p)+'-'+todayStr()+'.csv',csvText(csvRows([p])),false)},
csvall:function(){shareFile('debts-'+todayStr()+'.csv',csvText(csvRows(db.persons)),false)},
setacc:function(el){db.settings.accent=el.dataset.v;save();closeLayer('ov');render()},
amts:openAmts,
amode:function(el){var s=db.settings;if(el.dataset.v==='custom'){var p=amtPair();s.amtShop=s.amtShop||p[0];s.amtPeople=s.amtPeople||p[1]}s.amtMode=el.dataset.v;save();render();openAmts()},
setshopc:function(el){db.settings.amtShop=el.dataset.v;save();render();openAmts()},
setpplc:function(el){db.settings.amtPeople=el.dataset.v;save();render();openAmts()},
lk:function(el){lkKey(el.dataset.k)},
lkcancel:function(){hideLock()},
call:function(){skipNext=Date.now()+90000},
export:exportBackup,
import:function(){skipNext=Date.now()+90000;$('#importFile').click()}
};
D.addEventListener('click',function(e){
  if(ui.dd&&!e.target.closest('.rw')){ui.dd=null;render()}
  var el=e.target.closest('[data-a]');if(!el)return;
  var f=A[el.dataset.a];if(f)f(el);
});
D.addEventListener('input',function(e){
  var t=e.target;
  if(t.id==='q'){ui.q=t.value;$('#list').innerHTML=listHTML()}
  else if(t.id==='nm'){$('#pv').textContent=first(t.value.trim()||T('defShop'))}
  else if(t.id==='pt'){var n=lines(t.value).length;$('#pcn').textContent=n?I[L].itm(n):''}
});
$('#importFile').addEventListener('change',function(e){var f=e.target.files&&e.target.files[0];if(f)importBackup(f);e.target.value=''});
D.addEventListener('visibilitychange',function(){if(D.hidden)markHidden();else onShown()});
var AP=PL('App');
if(AP){
  AP.addListener('appStateChange',function(s){if(s.isActive)onShown();else markHidden()});
  AP.addListener('backButton',function(){
    if(lk){if(lk.cancel)hideLock();else AP.exitApp();return}
    if(closeTop())return;
    if(ui.pid){ui.pid=null;render();return}
    if(ui.tab!=='shop'){ui.tab='shop';render();return}
    AP.exitApp();
  });
}
if(W.matchMedia)try{W.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(db.settings.theme==='system')render()})}catch(e){}

/* ---------- init ---------- */
applyLang();render();takeSnap();scheduleAlerts();
if(db.settings.lock)showLock('unlock');
bioAvail(function(ok){bioOK=ok;if(!ui.pid&&ui.tab==='profile'&&db.settings.onboarded)render()});
W.__app={db:function(){return db},ui:ui,render:render,pdf:pdfFromJpegs,stmt:statementPDF,csv:function(){return csvText(csvRows(db.persons))},dueInfo:dueInfo};
})();

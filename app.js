var APP_VERSION='0.7.2';
function start(GEN,GENA,MOD,TXT){
'use strict';
function S(inner){return '<svg class="ill" viewBox="0 0 320 230" aria-hidden="true" focusable="false"><rect class="f-ground" x="-500" y="196" width="1320" height="400"/>'+inner+'</svg>';}
var ILL={};
var B=[];
var P=[];
var ST=[
{k:'Romanik',t:'Rundbögen, dicke Mauern und kleine Fenster prägen die Romanik des 11. und 12. Jahrhunderts.'},
{k:'Gotik',t:'Spitzbögen, Rippengewölbe und Strebewerk machen hohe, lichte Räume möglich.'},
{k:'Renaissance',t:'Formen der Antike kehren zurück: Symmetrie, Säulen und Kuppeln bestimmen den Entwurf.'},
{k:'Barock',t:'Geschwungene Linien, Pracht und Bewegung kennzeichnen die Architektur des Barock.'}
];

/* ---------- Daten zusammenführen: erzeugte Bauwerke und Architekten ---------- */
var M3=(MOD&&!MOD.length)?MOD:{};
var TONES=['brick','patina','gold','stone','ink'];
ST=ST.concat([
{k:'Antike',t:'Bauten der griechischen und römischen Welt sowie früher Hochkulturen. Marmor, Säulenordnungen und Kuppeln aus Beton prägen diese Epoche.'},
{k:'Mittelalter',t:'Burgen, Klöster und Kathedralen: Von der Romanik bis zur Gotik entstehen die großen Bauten, die Städte über Jahrhunderte überragen.'},
{k:'Frühe Neuzeit',t:'Renaissance und Barock: Kuppeln, Paläste und Schlösser. Bauherren sind Päpste, Könige und reiche Bürger.'},
{k:'19. Jahrhundert',t:'Eisen, Glas und Stahl verändern das Bauen. Daneben stehen historistische Bauten, die ältere Stile neu aufgreifen.'},
{k:'Moderne',t:'Funktion, Material und klare Form: Beton, Stahl und Glas ersetzen Ornament. Bauhaus und Internationaler Stil prägen das 20. Jahrhundert.'},
{k:'Gegenwart',t:'Computergestützter Entwurf und neue Konstruktionen machen Formen möglich, die früher kaum baubar waren.'}
]);
(GEN||[]).forEach(function(g){
 g.styles=(g.styles||[]).slice();
 var sl=(g.styleLabel||'').toLowerCase();
 [['Romanik','romanik'],['Romanik','romanesque'],['Gotik','gotik'],['Gotik','gothic'],['Renaissance','renaissance'],['Barock','barock'],['Barock','baroque']].forEach(function(m){if(sl.indexOf(m[1])>=0&&g.styles.indexOf(m[0])<0){g.styles.push(m[0]);}});
 g.fun=g.fun||'';g.teaser=g.teaser||'';g.story=g.story||[];g.src=g.src||[];g.facts=g.facts||[];g.styleLabel=g.styleLabel||'';g.kind=g.kind||'Bauwerk';g.addr=g.addr||'';g.year=g.year||'';
 var t=TXT&&TXT[g.id];
 if(t){g.teaser=t.teaser||g.teaser;g.story=t.story||g.story;g.fun=t.fun||'';g.more=t.more||null;g.read=t.sources||[];g.textLicense='';
  g.src=g.src.filter(function(x){return String(x[0]).indexOf('Wikipedia')!==0;});}
 else{g.more=null;g.read=[];}
 B.push(g);
});
(GENA||[]).forEach(function(a,i){
 P.push({id:a.id,name:a.name,role:a.role||'Architekt',epoch:a.epoch||'',years:a.years||'',bio:a.bio||'',works:a.works||[],b:a.works||[],
  portrait:{tone:TONES[i%TONES.length]},img:a.img?a.img.url:null,imgInfo:a.img||null});
});
ST=ST.filter(function(s){return B.some(function(b){return b.styles.indexOf(s.k)>=0;});});
var COLL=[];
(function(){
 function pick(f){return B.filter(f).map(function(b){return b.id;});}
 function cov(l){for(var i=0;i<l.length;i++){var b=byId(l[i]);if(b&&b.photo)return b.id;}return l[0];}
 var defs=[
  ['welterbe','UNESCO-Welterbe','gold','Bauwerke, die Wikidata als Welterbestätten führt.',pick(function(b){return b.facts.some(function(f){return f[0]==='Welterbe';});})],
  ['moderne-bauten','Moderne und Gegenwart','ink','Von Villa und Hochhaus bis Konzerthaus: Bauwerke seit 1900.',pick(function(b){return b.styles.indexOf('Moderne')>=0||b.styles.indexOf('Gegenwart')>=0;})],
  ['prag','Prag','brick','Gotik, Jugendstil und Gegenwart in einer Stadt.',pick(function(b){return (b.addr||'').indexOf('Prag')>=0;})],
  ['wien','Wien','gold','Dom, Schloss und ein Haus von Hundertwasser.',pick(function(b){return (b.addr||'').indexOf('Wien')>=0;})],
  ['deutschland','Baukultur in Deutschland','patina','Vom Aachener Dom bis zur Elbphilharmonie.',pick(function(b){return (b.addr||'').indexOf('Deutschland')>=0;})],
  ['antike-mittelalter','Antike und Mittelalter','stone','Von Tempeln und Moscheen bis zu den großen Kathedralen.',pick(function(b){return b.styles.indexOf('Antike')>=0||b.styles.indexOf('Mittelalter')>=0;})]
 ];
 defs.forEach(function(d){if(d[4].length>=2){COLL.push({id:d[0],name:d[1],cover:cov(d[4]),tone:d[2],b:d[4],t:d[3]});}});
})();
var TABS=['heute','erkunden','suche','favoriten','einstellungen'];
var TABLBL={heute:'Baukunst',erkunden:'Erkunden',suche:'Suche',favoriten:'Favoriten',einstellungen:'Einstellungen'};
var I={
 heute:'<path d="M3.5 21V10l8.5-6 8.5 6v11"/><path d="M8 21v-6a4 4 0 0 1 8 0v6"/><path d="M2.5 21h19"/>',
 erkunden:'<rect x="4.5" y="4.5" width="15" height="15" rx="1.5"/><rect x="7.5" y="7.5" width="9" height="9"/>',
 suche:'<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
 favoriten:'<path d="M12 20s-8-4.9-8-10.7A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8 2.7C20 15.1 12 20 12 20z"/>',
 einstellungen:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 note:'<path d="M12 20H6.5A1.5 1.5 0 0 1 5 18.5v-14A1.5 1.5 0 0 1 6.5 3h8L19 7.5V12"/><path d="M8.5 10h6M8.5 13.5h3"/><path d="M15 20l.5-2.5L20 13l2 2-4.5 4.5z"/>',
 shuffle:'<path d="M3 7h3.5c3 0 4.5 2 6 5s3 5 6 5H21M3 17h3.5c1.5 0 2.7-.5 3.7-1.5M14 8.5c1-1 2.2-1.5 3.7-1.5H21"/><path d="M18.5 4.5L21.5 7l-3 2.5M18.5 14.5l3 2.5-3 2.5"/>',
 share:'<path d="M12 15V3.5M7.5 8L12 3.5 16.5 8"/><path d="M5 12v7.5h14V12"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 seen:'<rect x="6" y="4" width="12" height="17" rx="1.5"/><path d="M9.5 4V2.8h5V4M9.5 13l2 2 3.5-4"/>',
 want:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><path d="M12 7.5v4M10 9.5h4"/>',
 board:'<path d="M5 18V8l7-4 7 4v10z"/><path d="M12 12v6M9 15h6"/>',
 stamp:'<rect x="4.5" y="4.5" width="15" height="15" rx="1.5"/><rect x="7.5" y="7.5" width="9" height="9"/>'
};
function ic(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>';}
function heartI(){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I.favoriten+'</svg>';}

var KEY='baukunst-v2',store={fav:{},seen:{},want:{},boards:{},notes:{},theme:'system',text:'std'};
try{var raw=localStorage.getItem(KEY);if(raw){store=Object.assign(store,JSON.parse(raw));}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
function applyPrefs(){var r=document.documentElement;if(store.theme==='system'){r.removeAttribute('data-theme');}else{r.setAttribute('data-theme',store.theme);}r.style.setProperty('--fs',store.text==='large'?'1.16':'1');}
applyPrefs();

var st={more:{},v3:false,full:false,route:'heute',tab:'heute',hist:[],q:'',shuf:null,sheet:null};
function $(s){return document.querySelector(s);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function byId(id){for(var i=0;i<B.length;i++){if(B[i].id===id)return B[i];}return null;}
function pById(id){for(var i=0;i<P.length;i++){if(P[i].id===id)return P[i];}return null;}
function personOf(b){for(var i=0;i<b.facts.length;i++){if(b.facts[i][2])return pById(b.facts[i][2]);}return null;}
function initials(n){return n.split(' ').filter(function(w){return /^[A-ZÄÖÜ]/.test(w);}).map(function(w){return w[0];}).slice(0,2).join('');}
function img(id,mode,fit){var pb=byId(id);if(pb&&pb.photo){return '<img class="ill photo" src="'+esc(pb.photo.url)+'" alt="" loading="lazy" decoding="async">';}if(!ILL[id]){return '<svg class="ill" viewBox="0 0 100 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M20 58V34l30-18 30 18v24zM44 58V44h12v14" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="2.5" stroke-linejoin="round"/></svg>';}return ILL[id].replace('<svg ','<svg preserveAspectRatio="xMidY'+(fit||'Max')+' '+mode+'" ');}
function pic(b,mode,fit){return '<div class="img tone-'+b.tone+'" style="position:absolute;inset:0">'+img(b.id,mode,fit)+'</div>';}
function keys(o){return Object.keys(o).filter(function(k){return o[k];});}
function todayB(){var d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);return B[((n%B.length)+B.length)%B.length];}
function dayOf(off){var d=new Date();d.setDate(d.getDate()-off);var n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);return {date:d,b:B[((n%B.length)+B.length)%B.length]};}
var dfmt=new Intl.DateTimeFormat('de-DE',{weekday:'long',day:'numeric',month:'long'});


/* ---------- Porträts: Baukasten für Architekten ----------
 Jede Person steht im JSON-Block "architekten". Wahlweise "img" (Foto als data:-URI, später)
 oder "portrait" (Zeichnung aus Bausteinen: skin, hair, hairStyle, beard, hat, garment, collar, tone). */
function portrait(s){
 s=s||{};var sk=s.skin||'#d8b595',hr=s.hair||'#4a3a2e',gm=s.garment||'#3a4a52',sd='rgba(0,0,0,.13)',o='',i;
 var hs=s.hairStyle||'short',bd=s.beard||'none',ht=s.hat||'none',cl=s.collar||'plain';
 if(hs==='long'){o+='<path d="M31 46C28 26 38 18 50 18C62 18 72 26 69 46L71 70L60 64L40 64L29 70Z" fill="'+hr+'"/>';}
 if(hs==='wig'){o+='<ellipse cx="50" cy="42" rx="22" ry="24" fill="'+hr+'"/>';for(i=0;i<4;i++){o+='<circle cx="29" cy="'+(50+i*7)+'" r="5.5" fill="'+hr+'" stroke="rgba(0,0,0,.12)" stroke-width=".8"/><circle cx="71" cy="'+(50+i*7)+'" r="5.5" fill="'+hr+'" stroke="rgba(0,0,0,.12)" stroke-width=".8"/>';}}
 o+='<path d="M6 100C8 76 26 68 50 67C74 68 92 76 94 100Z" fill="'+gm+'"/><path d="M50 67C74 68 92 76 94 100L66 100C70 84 62 72 50 67Z" fill="'+sd+'"/>';
 o+='<path d="M43 54h14v15c-3 4-11 4-14 0z" fill="'+sk+'"/><path d="M50 58h7v11c-2 2-5 3-7 3z" fill="'+sd+'"/>';
 if(cl==='cravat'){o+='<path d="M41 68l9 15 9-15-9 4z" fill="#f4f1ea"/>';}
 else if(cl==='fur'){o+='<path d="M10 92C14 74 32 66 50 66S86 74 90 92C78 82 64 79 50 79S22 82 10 92Z" fill="#d6cdbd"/><path d="M14 88c8-6 14-8 20-9M86 88c-8-6-14-8-20-9" stroke="rgba(0,0,0,.15)" stroke-width="1.2" fill="none"/>';}
 else{o+='<path d="M41 68l9 10 9-10z" fill="#ece7dc"/>';}
 o+='<ellipse cx="34.5" cy="46" rx="2.8" ry="4.2" fill="'+sk+'"/><ellipse cx="65.5" cy="46" rx="2.8" ry="4.2" fill="'+sk+'"/>';
 o+='<ellipse cx="50" cy="44" rx="15.5" ry="19" fill="'+sk+'"/><path d="M50 25C62 25 65.5 36 65.5 44C65.5 55 59 63 50 63C56 56 57 34 50 25Z" fill="'+sd+'"/>';
 o+='<ellipse cx="43.5" cy="43" rx="1.8" ry="1.2" fill="#2a2220"/><ellipse cx="56.5" cy="43" rx="1.8" ry="1.2" fill="#2a2220"/>';
 o+='<path d="M39.5 39.5q4-2.2 8 0M52.5 39.5q4-2.2 8 0" stroke="'+(hr==='#f2f0ea'?'#b8b3a8':hr)+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
 o+='<path d="M50 44q-2.6 6 1.2 8" stroke="rgba(0,0,0,.28)" stroke-width="1.2" fill="none" stroke-linecap="round"/>';
 if(bd==='full'){o+='<path d="M34.5 47C34 62 41 71 50 71C59 71 66 62 65.5 47C62 55 58 58 50 58C42 58 38 55 34.5 47Z" fill="'+hr+'"/><path d="M43 55.5Q50 52.5 57 55.5Q50 58.6 43 55.5Z" fill="'+hr+'"/>';}
 else if(bd==='short'){o+='<path d="M35 49C36 60 42 64 50 64C58 64 64 60 65 49C61 55 57 56 50 56C43 56 39 55 35 49Z" fill="'+hr+'"/>';}
 else{o+='<path d="M45.5 57.2q4.5 2.2 9 0" stroke="#7a4a3f" stroke-width="1.3" fill="none" stroke-linecap="round"/>';}
 if(hs==='short'||hs==='long'){o+='<path d="M34.2 43C32 28 41 22.5 50 22.5C59 22.5 68 28 65.8 43C63 34.5 58 31.5 50 31.5C42 31.5 37 34.5 34.2 43Z" fill="'+hr+'"/>';}
 if(hs==='wig'){for(i=0;i<6;i++){o+='<circle cx="'+(34+i*6.4)+'" cy="'+(i===0||i===5?32:(i===1||i===4?27:25))+'" r="5.4" fill="'+hr+'" stroke="rgba(0,0,0,.12)" stroke-width=".8"/>';}}
 if(ht==='coronet'){o+='<path d="M34.5 31L36.5 19L43 25.5L50 15L57 25.5L63.5 19L65.5 31Z" fill="#d9a93a"/><rect x="34.5" y="28.5" width="31" height="4.2" fill="#b98a22"/><circle cx="50" cy="16.5" r="1.6" fill="#f2d67a"/>';}
 if(ht==='cap'){o+='<path d="M32 37C31 19 44 13 54 15C65 17 69 28 67.5 39C60 31 42 29 32 37Z" fill="#2b3236"/><path d="M30.5 39C40 31.5 60 31.5 69.5 39C60 37 40 37 30.5 39Z" fill="#1b2124"/>';}
 return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">'+o+'</svg>';
}
function avatar(p,extra){
 var tn=(p.portrait&&p.portrait.tone)||'stone';
 return '<span class="av por tone-'+tn+'"'+(extra?' style="'+extra+'"':'')+'>'+portrait(p.portrait)+(p.img?'<img src="'+esc(p.img)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span>';
}
/* ---------- 3D-Ansicht: eingebettete Modelle von Sketchfab (Urheber und Lizenz werden angezeigt) ---------- */
function m3url(m){return 'https://sketchfab.com/models/'+m.uid+'/embed?autostart=1&dnt=1&ui_infos=0&ui_hint=0&ui_help=0&ui_ar=0&ui_annotations=0&ui_watermark_link=0&preload=1';}
function m3lic(m){return m.license||'Lizenz nicht angegeben';}
function m3credit(m){var t='3D: '+m.author+' · '+m3lic(m);return '<a class="m3c" href="'+esc(m.page)+'" target="_blank" rel="noopener" aria-label="3D-Modell von '+esc(m.author)+' auf Sketchfab, '+esc(m3lic(m))+'">'+esc(t)+'</a>';}
function hintText(){return 'Ziehen zum Drehen · zwei Finger zum Zoomen';}
function setFull(on){
 st.full=!!on;var hero=$('.hero[data-b]');if(!hero)return;
 hero.classList.toggle('full',st.full);updateEdge();$('#app').classList.toggle('fs',st.full);
 var sp=hero.previousElementSibling;
 if(st.full){if(!sp||!sp.classList.contains('hsp')){var d=document.createElement('div');d.className='hsp';hero.parentNode.insertBefore(d,hero);}$('#view').scrollTop=0;}
 else if(sp&&sp.classList.contains('hsp')){sp.remove();}
}
function after3D(){
 var hero=$('.hero[data-b]');
 if(!hero||!hero.classList.contains('v3')){st.full=false;$('#app').classList.remove('fs');return;}
 $('#app').classList.toggle('fs',!!st.full);
 var host=hero.querySelector('.gl'),hint=hero.querySelector('.gh'),m=M3[hero.dataset.b];
 if(!host||!m||host.firstChild)return;
 var f=document.createElement('iframe');
 f.title='3D-Modell: '+m.title;f.setAttribute('allowfullscreen','');f.setAttribute('allow','autoplay; fullscreen; xr-spatial-tracking');
 f.referrerPolicy='strict-origin-when-cross-origin';f.src=m3url(m);host.appendChild(f);
 if(hint){clearTimeout(hint._t);hint._t=setTimeout(function(){hint.classList.add('off');},4500);}
}

function canBack(){return TABS.indexOf(st.route)<0&&!st.full&&!st.pv;}
function updateEdge(){var e=$('#edge');if(e){e.hidden=!canBack();}}
(function(){
 var e=$('#edge'),v=$('#view'),sx=0,t0=0,on=false,w=1;
 e.addEventListener('pointerdown',function(ev){on=true;sx=ev.clientX;t0=Date.now();w=$('#app').clientWidth;try{e.setPointerCapture(ev.pointerId);}catch(x){}v.style.transition='none';});
 e.addEventListener('pointermove',function(ev){if(!on)return;var dx=Math.max(0,ev.clientX-sx);v.style.transform='translateX('+dx+'px)';v.style.boxShadow='-10px 0 28px rgba(0,0,0,.4)';});
 function end(ev,cancel){if(!on)return;on=false;var dx=Math.max(0,ev.clientX-sx),dt=Math.max(1,Date.now()-t0),commit=!cancel&&(dx>w*0.33||(dx>40&&dx/dt>0.5));
  v.style.transition='transform .22s ease';
  if(commit){v.style.transform='translateX('+w+'px)';setTimeout(function(){v.style.transition='none';v.style.transform='';v.style.boxShadow='';back();},220);}
  else{v.style.transform='';setTimeout(function(){v.style.transition='';v.style.boxShadow='';},230);}}
 e.addEventListener('pointerup',function(ev){end(ev,false);});
 e.addEventListener('pointercancel',function(ev){end(ev,true);});
 document.addEventListener('pointerdown',function(ev){
  var gr=ev.target.closest&&ev.target.closest('.grab');if(!gr)return;
  var sh=gr.parentNode,y0=ev.clientY,tt=Date.now();try{gr.setPointerCapture(ev.pointerId);}catch(x){}sh.style.animation='none';sh.style.transition='none';
  gr.onpointermove=function(m){sh.style.transform='translateY('+Math.max(0,m.clientY-y0)+'px)';};
  gr.onpointerup=gr.onpointercancel=function(u){var dy=u.clientY-y0;gr.onpointermove=gr.onpointerup=gr.onpointercancel=null;sh.style.transition='transform .2s';
   if(dy>90||(dy>30&&dy/Math.max(1,Date.now()-tt)>0.5)){sh.style.transform='translateY(100%)';setTimeout(function(){st.sheet=null;renderSheet();},200);}else{sh.style.transform='';}};
 });
})();

/* ---------- Wischen zwischen Bauwerken (nur horizontal; vertikal scrollt die Seite) ---------- */
(function(){
 var v=$('#view'),sx=0,sy=0,t0=0,mode='',id=-1,w=1;
 function curId(){var r=st.route;if(r.indexOf('b-')===0){return r.slice(2);}if(r==='heute'){return (st.shuf?byId(st.shuf):todayB()).id;}return null;}
 function idx(bid){for(var i=0;i<B.length;i++){if(B[i].id===bid){return i;}}return -1;}
 function blocked(t){return !t.closest||t.closest('.car,.rail,.gl,textarea,input,.sheet,.seg,.vt,.grab')||st.full||st.sheet;}
 function go2(dir){
  var cur=curId(),i=idx(cur),j=i+dir;if(i<0||j<0||j>=B.length){return false;}
  var r='b-'+B[j].id;
  if(TABS.indexOf(st.route)>=0){st.hist.push(st.route);}
  st.route=r;st.v3=false;st.more={};st.sheet=null;st.full=false;render(true);try{location.hash=r;}catch(e){}
  return true;
 }
 v.addEventListener('pointerdown',function(ev){
  mode='';if(ev.pointerType==='mouse'||!ev.isPrimary||curId()===null||blocked(ev.target)||ev.clientX<26){return;}
  mode='wait';sx=ev.clientX;sy=ev.clientY;t0=Date.now();w=$('#app').clientWidth;id=ev.pointerId;
 });
 v.addEventListener('pointermove',function(ev){
  if(mode===''||ev.pointerId!==id){return;}
  var dx=ev.clientX-sx,dy=ev.clientY-sy;
  if(mode==='wait'){
   if(Math.abs(dx)<10&&Math.abs(dy)<10){return;}
   if(Math.abs(dx)>Math.abs(dy)*1.6){mode='h';try{v.setPointerCapture(id);}catch(e){}v.style.transition='none';}
   else{mode='';return;}
  }
  if(mode==='h'){
   var i=idx(curId()),edge=(dx>0&&i<=0)||(dx<0&&i>=B.length-1);
   v.style.transform='translateX('+(edge?dx*0.25:dx)+'px)';
   ev.preventDefault();
  }
 });
 function end(ev,cancel){
  if(mode!=='h'||ev.pointerId!==id){mode='';return;}
  mode='';
  var dx=ev.clientX-sx,dt=Math.max(1,Date.now()-t0),dir=dx<0?1:-1,i=idx(curId()),ok=(dir===1&&i<B.length-1)||(dir===-1&&i>0);
  var commit=!cancel&&ok&&(Math.abs(dx)>w*0.28||(Math.abs(dx)>36&&Math.abs(dx)/dt>0.45));
  v.style.transition='transform .2s ease-out';
  if(commit){
   v.style.transform='translateX('+(-dir*w)+'px)';
   setTimeout(function(){
    go2(dir);v.style.transition='none';v.style.transform='translateX('+(dir*w*0.6)+'px)';
    void v.offsetWidth;v.style.transition='transform .22s ease-out';v.style.transform='';
    setTimeout(function(){v.style.transition='';},240);
   },200);
  }else{v.style.transform='';setTimeout(function(){v.style.transition='';},220);}
 }
 v.addEventListener('pointerup',function(ev){end(ev,false);});
 v.addEventListener('pointercancel',function(ev){end(ev,true);});
 document.addEventListener('keydown',function(e){
  if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(e.key==='ArrowRight'&&curId()!==null&&!st.full&&!st.sheet){go2(1);}
  else if(e.key==='ArrowLeft'&&curId()!==null&&!st.full&&!st.sheet){go2(-1);}
 });
})();
/* Bausteine */
function seclabel(t){return '<div class="seclabel">'+t+'</div>';}
function sec(t,act,arg,lbl){return '<div class="sec"><b>'+t+'</b>'+(act?'<button data-act="go" data-id="'+arg+'">'+(lbl||'Alles ansehen')+'</button>':'')+'</div>';}
function pcard(b,cls){return '<button class="pc '+(cls||'')+'" data-act="go" data-id="b-'+b.id+'">'+pic(b,'meet','Max')+'<span class="shade"></span><span class="t">'+b.name+'</span></button>';}
function rowB(b,sub){return '<button class="row" data-act="go" data-id="b-'+b.id+'"><span class="img tone-'+b.tone+'">'+img(b.id,'meet','Max')+'</span><span><b>'+b.name+'</b><span class="s">'+(sub||(b.styleLabel+' · '+b.year))+'</span></span></button>';}
function rowP(p){return '<button class="row" data-act="go" data-id="a-'+p.id+'">'+avatar(p)+'<span><b>'+p.name+'</b><span class="s">'+p.role+'</span></span></button>';}
function backBar(){return '<button class="back" data-act="back" aria-label="Zurück">'+ic('back')+'</button>';}
function empty(t){return '<div class="empty">'+t+'</div>';}

function credit(b){var f=b.photo;if(!f)return '';var t='Foto: '+(f.author||'unbekannt')+(f.license?' · '+f.license:'');return '<a class="credit" href="'+esc(f.page)+'" target="_blank" rel="noopener" aria-label="Bildnachweis: '+esc(t)+'">'+esc(t)+'</a>';}
function vDetail(b,isToday){
 var fav=!!store.fav[b.id],p=personOf(b),shuffled=isToday&&st.shuf,has3=!!M3[b.id],v3=st.v3&&has3;
 var left=isToday?'<button class="ico" style="left:14px" data-act="note" aria-label="Notiz schreiben">'+ic('note')+'</button>':'<button class="ico" style="left:14px" data-act="back" aria-label="Zurück">'+ic('back')+'</button>';
 var right=isToday?'<button class="ico" style="right:14px" data-act="shuffle" aria-label="Zufälliges Bauwerk">'+ic('shuffle')+'</button>':'<button class="ico" style="right:14px" data-act="note" aria-label="Notiz schreiben">'+ic('note')+'</button>';
 var lab=isToday&&!shuffled?'Heute':(isToday?'Zufall':b.styleLabel);
 var nArch=b.facts.filter(function(f){return f[0]==='Architekt';}).length,doneArch=false;
 var rows=b.facts.map(function(f){var cell=function(g){return g[2]?'<button data-act="go" data-id="a-'+g[2]+'">'+g[1]+'</button>':g[1];};
  if(f[0]==='Architekt'&&nArch>1){if(doneArch)return '';doneArch=true;return '<tr><th scope="row">Architekten</th><td class="arch">'+b.facts.filter(function(g){return g[0]==='Architekt';}).map(function(g){return '<span class="an">'+cell(g)+'</span>';}).join('')+'</td></tr>';}
  return '<tr><th scope="row">'+f[0]+'</th><td>'+cell(f)+'</td></tr>';}).join('');
 var who=p?'<button class="pill" data-act="go" data-id="a-'+p.id+'">'+avatar(p)+p.name+'</button>':'<button class="pill" data-act="go" data-id="s-'+b.styles[0]+'" style="padding:12px 20px">'+b.styleLabel+'</button>';
 var vt=!has3?'':'<div class="vt" role="group" aria-label="Ansicht"><button data-act="view" data-id="img" class="'+(v3?'':'on')+'" aria-pressed="'+!v3+'">Bild</button><button data-act="view" data-id="3d" class="'+(v3?'on':'')+'" aria-pressed="'+v3+'">3D</button>'+(v3?'<button data-act="fs" aria-label="Vollbild" class="fsb">'+ic('expand')+'</button>':'')+'</div>';
 var glh=v3?'<div class="gl" aria-label="3D-Modell, zum Drehen ziehen"></div><span class="gh">'+hintText()+'</span><button class="fsx" data-act="fsoff" aria-label="Vollbild verlassen">'+ic('close')+'</button><span class="fsn">'+b.name+'</span>'+m3credit(M3[b.id]):'';
 return (v3&&st.full?'<div class="hsp"></div>':'')+'<div class="hero img tone-'+b.tone+(v3?' v3':'')+(v3&&st.full?' full':'')+'" data-b="'+b.id+'">'+img(b.id,'slice','Max')+glh+(v3?'':credit(b))+left+right+vt+'</div>'+
 '<article class="dpanel"><div class="pills"><span class="pill clear" style="background:color-mix(in srgb,var(--ink) 16%,var(--bg));color:var(--ink);-webkit-backdrop-filter:none;backdrop-filter:none">'+lab+'</span><span class="sp"></span>'+
 '<button class="pill'+(fav?' on':'')+'" data-act="fav" data-id="'+b.id+'" aria-pressed="'+fav+'" aria-label="Favorit">'+ic('favoriten').replace('<svg ','<svg '+(fav?'style="fill:currentColor" ':''))+(fav?'Gemerkt':'Merken')+'</button>'+
 '<button class="circle" data-act="share" data-id="'+b.id+'" aria-label="Teilen">'+ic('share')+'</button></div>'+
 '<h1 class="dtitle">'+b.name+'</h1><p class="dsub">'+b.kind+' • '+b.addr+'</p>'+
 '<div class="who">'+who+'<span class="yr">'+b.year+'</span></div><hr>'+
 '<div class="story">'+b.story.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+(b.textLicense?'<p class="lic">'+esc(b.textLicense)+'</p>':'')+'</div>'+
 (b.fun?'<aside class="fun"><b>Wusstest du?</b><p>'+esc(b.fun)+'</p></aside>':'')+moreBlock(b)+
 '<div class="acts"><button class="chip'+(store.seen[b.id]?' on':'')+'" data-act="seen" data-id="'+b.id+'" aria-pressed="'+!!store.seen[b.id]+'">'+ic('seen')+'Vor Ort gesehen</button>'+
 '<button class="chip'+(store.want[b.id]?' on':'')+'" data-act="want" data-id="'+b.id+'" aria-pressed="'+!!store.want[b.id]+'">'+ic('want')+'Möchte ich sehen</button>'+
 '<button class="chip" data-act="addboard" data-id="'+b.id+'">'+ic('board')+'Zur Pinnwand</button></div>'+
 '<table class="plan"><tbody>'+rows+'</tbody></table>'+
 '<label class="nl" for="note">Deine Notiz</label><textarea id="note" data-id="'+b.id+'" rows="3" placeholder="Was ist dir aufgefallen?">'+esc(store.notes[b.id]||'')+'</textarea>'+
 '<h3 class="nl" style="margin-top:26px">Quellen</h3><ul class="src">'+(M3[b.id]?[['3D-Modell: '+M3[b.id].title+', '+M3[b.id].author+' ('+m3lic(M3[b.id])+') auf Sketchfab',M3[b.id].page]]:[]).concat(b.src).map(function(s){return '<li>'+(s[1]?'<a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a>':s[0])+'</li>';}).join('')+'</ul></article>';
}
var MORE=[['geschichte','Geschichte'],['bauweise','Bauweise und Technik'],['besonderes','Besonderheiten']];
function moreBlock(b){
 if(!b.more)return '';
 var h='<div class="more"><h3 class="nl">Mehr erfahren</h3>';
 MORE.forEach(function(m){
  var ps=b.more[m[0]];if(!ps||!ps.length)return;
  var key=b.id+':'+m[0];
  h+='<details data-mk="'+key+'"'+(st.more[key]?' open':'')+'><summary>'+m[1]+'</summary><div class="mb">'+ps.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'</div></details>';
 });
 if(b.read&&b.read.length){
  var key2=b.id+':weiter';
  h+='<details data-mk="'+key2+'"'+(st.more[key2]?' open':'')+'><summary>Weiterlesen</summary><div class="mb"><p>Die Texte sind eigene Darstellungen. Zum Nachlesen und Vertiefen:</p><ul class="src">'+b.read.map(function(s){return '<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[0])+'</a></li>';}).join('')+'</ul></div></details>';
 }
 return h+'</div>';
}
function vHeute(){return vDetail(st.shuf?byId(st.shuf):todayB(),true);}

function vErkunden(){
 var car=COLL.map(function(c){var b=byId(c.cover);return '<button class="big" data-act="go" data-id="c-'+c.id+'" aria-label="'+c.name+'"><span class="img tone-'+c.tone+'" style="position:absolute;inset:0;border-radius:22px">'+img(b.id,'meet','Mid')+'</span><span class="shade" style="border-radius:22px"></span><span class="tx"><span class="tag">Sammlung</span><h2>'+c.name+'</h2></span></button>';}).join('');
 return '<h1 class="h1">Entdecken</h1><div class="car" id="car">'+car+'</div><div class="dots" id="dots">'+COLL.map(function(c,i){return '<i class="'+(i===0?'on':'')+'"></i>';}).join('')+'</div>'+
 sec('Bauwerke',1,'l-bauwerke')+'<div class="rail">'+B.map(function(b){return pcard(b);}).join('')+'</div>'+
 sec('Stile',1,'l-stile')+'<div class="rail">'+ST.map(function(s){var n=B.filter(function(b){return b.styles.indexOf(s.k)>=0;});return '<button class="pc sq" data-act="go" data-id="s-'+s.k+'">'+pic(n[0],'meet','Max')+'<span class="shade"></span><span class="t">'+s.k+'</span></button>';}).join('')+'</div>'+
 sec('Archiv',1,'l-archiv')+'<div class="rail">'+[0,1,2,3,4,5,6].map(function(k){var d=dayOf(k);return pcard(d.b);}).join('')+'</div>';
}
var TILES=[['Bauwerke','l-bauwerke','parthenon'],['Architekten','l-architekten','sagrada-familia'],['Stile','l-stile','notre-dame-paris'],['Welterbe','c-welterbe','taj-mahal'],['Archiv','l-archiv','eiffelturm'],['Sammlungen','l-sammlungen','petersdom']];
function searchRes(q){
 q=q.trim().toLowerCase();var h='';
 var bl=B.filter(function(b){return (b.name+' '+b.kind+' '+b.styleLabel+' '+b.year+' '+b.addr+' '+b.teaser+' '+b.story.join(' ')+' '+b.facts.map(function(f){return f[1];}).join(' ')).toLowerCase().indexOf(q)>=0;});
 var pl=P.filter(function(p){return (p.name+' '+p.role+' '+p.bio).toLowerCase().indexOf(q)>=0;});
 var sl=ST.filter(function(s){return (s.k+' '+s.t).toLowerCase().indexOf(q)>=0;});
 if(bl.length){h+=seclabel('Bauwerke')+bl.map(function(b){return rowB(b);}).join('');}
 if(pl.length){h+=seclabel('Architekten und Bauherren')+pl.map(rowP).join('');}
 if(sl.length){h+=seclabel('Stile')+sl.map(function(s){return '<button class="row" data-act="go" data-id="s-'+s.k+'"><span><b>'+s.k+'</b></span></button>';}).join('');}
 return h||empty('Nichts gefunden. Versuche einen anderen Begriff.');
}
function vSuche(){
 return '<h1 class="h1">Suche</h1><div class="search"><label for="q">'+ic('suche')+'<input id="q" type="search" value="'+esc(st.q)+'" placeholder="Bauwerk, Architekt, Stil …" autocomplete="off"></label></div>'+
 '<div id="sres">'+sresInner()+'</div>';
}
function sresInner(){
 if(st.q.trim()){return searchRes(st.q);}
 return seclabel('Erkunden')+'<div class="tiles">'+TILES.map(function(t){var b=byId(t[2]);return '<button class="tile" data-act="go" data-id="'+t[1]+'">'+pic(b,'meet','Max')+'<span class="shade"></span><span class="t">'+t[0]+'</span></button>';}).join('')+'</div>';
}
function count(n,one,many){return n?(n+' '+(n===1?one:many)):'Hinzufügen';}
function vFavoriten(){
 var nf=keys(store.fav).length,ns=keys(store.seen).length,nw=keys(store.want).length,nn=keys(store.notes).length;
 var bn=Object.keys(store.boards);
 return '<h1 class="h1">Favoriten</h1><div class="tiles">'+
 '<button class="ftile" data-act="go" data-id="l-favs">'+ic('stamp')+'<b>Alle Favoriten</b><span>'+count(nf,'Bauwerk','Bauwerke')+'</span></button>'+
 '<button class="ftile" data-act="go" data-id="l-gesehen">'+ic('seen')+'<b>Vor Ort gesehen</b><span>'+count(ns,'Bauwerk','Bauwerke')+'</span></button>'+
 '<button class="ftile" data-act="go" data-id="l-wunsch">'+ic('want')+'<b>Möchte ich sehen</b><span>'+(nw?count(nw,'Bauwerk','Bauwerke'):'Elemente hinzufügen')+'</span></button>'+
 '<button class="ftile" data-act="go" data-id="l-notizen">'+ic('note')+'<b>Notizen</b><span>'+(nn?count(nn,'Notiz','Notizen'):'Eine schreiben')+'</span></button></div>'+
 sec('Deine Pinnwände',1,'new','Neu erstellen')+'<div class="tiles">'+
 bn.map(function(k){var l=store.boards[k];return '<button class="ftile" data-act="go" data-id="pw-'+encodeURIComponent(k)+'"><b>'+esc(k)+'</b><span>'+l.length+(l.length===1?' Bauwerk':' Bauwerke')+'</span></button>';}).join('')+
 '<button class="ftile" data-act="new"><span class="plus">'+ic('plus')+'</span>'+ic('board')+'<b>Neue Pinnwand</b></button></div>';
}
function vEinst(){
 function seg(name,items,cur){return '<div class="seg" role="group">'+items.map(function(i){return '<button class="'+(cur===i[0]?'on':'')+'" data-act="pref" data-k="'+name+'" data-id="'+i[0]+'" aria-pressed="'+(cur===i[0])+'">'+i[1]+'</button>';}).join('')+'</div>';}
 return '<h1 class="h1">Einstellungen</h1><div class="set">'+
 '<div class="sr"><span>Textgröße</span>'+seg('text',[['std','Standard'],['large','Groß']],store.text)+'</div>'+
 '<div class="sr"><span>Theme</span>'+seg('theme',[['light','Hell'],['dark','Dunkel'],['system','System']],store.theme)+'</div>'+
 '<p class="about"><b>Baukunst</b> zeigt bekannte Bauwerke aus aller Welt. Fotos, Jahreszahlen, Architekten und Stile stammen aus Wikidata und Wikimedia Commons, die Beschreibungen sind eigene Texte nach den unter „Weiterlesen“ genannten Quellen. Jedes Foto trägt Urheber und Lizenz. Die 3D-Modelle stammen von Nutzern der Plattform Sketchfab und werden von dort geladen. Urheber und Lizenz stehen am Modell. Favoriten, Pinnwände und Notizen werden nur in diesem Browser gespeichert.</p>'+
 '<div class="sr"><span>Version<small class="ver" id="verinfo">'+APP_VERSION+'</small></span><button class="chip" data-act="upd">Nach Updates suchen</button></div></div>';
}

/* Unterseiten */
function listPage(title,body,extra){return backBar()+'<h1 class="h1 sm">'+title+'</h1>'+(extra||'')+body;}
function bGrid(l,emptyTxt){return l.length?l.map(function(b){return rowB(b);}).join(''):empty(emptyTxt);}
function vList(k){
 if(k==='bauwerke'){return listPage('Bauwerke',B.map(function(b){return rowB(b);}).join(''));}
 if(k==='architekten'){return listPage('Architekten',P.map(rowP).join(''),'<p class="cap" style="margin:-6px 16px 10px">Architekten, Bauherren und Künstler, die in den Quellen genannt werden.</p>');}
 if(k==='stile'){return listPage('Stile',ST.map(function(s){var n=B.filter(function(b){return b.styles.indexOf(s.k)>=0;});return '<button class="row" data-act="go" data-id="s-'+s.k+'"><span class="img tone-'+n[0].tone+'">'+img(n[0].id,'meet','Max')+'</span><span><b>'+s.k+'</b><span class="s">'+n.length+(n.length===1?' Bauwerk':' Bauwerke')+'</span></span></button>';}).join(''));}
 if(k==='archiv'){var h='';for(var i=0;i<B.length;i++){var d=dayOf(i);h+=rowB(d.b,(i===0?'Heute':dfmt.format(d.date)));}return listPage('Archiv',h,'<p class="cap" style="margin:-6px 16px 10px">Die Bauwerke der letzten sieben Tage. Danach beginnt der Wochenrhythmus von vorn.</p>');}
 if(k==='sammlungen'){return listPage('Sammlungen',COLL.map(function(c){return '<button class="row" data-act="go" data-id="c-'+c.id+'"><span class="img tone-'+c.tone+'">'+img(c.cover,'meet','Max')+'</span><span><b>'+c.name+'</b><span class="s">'+c.b.length+' Bauwerke</span></span></button>';}).join(''));}
 var map={favs:['Alle Favoriten',store.fav,'Noch keine Favoriten. Tippe bei einem Bauwerk auf „Merken“.'],gesehen:['Vor Ort gesehen',store.seen,'Hier erscheinen Bauwerke, die du vor Ort gesehen hast.'],wunsch:['Möchte ich sehen',store.want,'Markiere Bauwerke, die du besuchen möchtest.']};
 if(map[k]){var l=B.filter(function(b){return map[k][1][b.id];});return listPage(map[k][0],bGrid(l,map[k][2]));}
 if(k==='notizen'){var nl=B.filter(function(b){return store.notes[b.id];});return listPage('Notizen',nl.length?nl.map(function(b){return rowB(b,esc(store.notes[b.id]).slice(0,80));}).join(''):empty('Noch keine Notizen. Schreibe unter einem Bauwerk, was dir aufgefallen ist.'));}
 return null;
}
function vColl(id){
 var c=null;COLL.forEach(function(x){if(x.id===id)c=x;});if(!c)return null;
 var b=byId(c.cover);
 return '<div class="hero img tone-'+c.tone+'" style="aspect-ratio:7/6">'+img(b.id,'meet','Mid')+'<button class="ico" style="left:14px" data-act="back" aria-label="Zurück">'+ic('back')+'</button></div>'+
 '<div class="dpanel"><div class="pills"><span class="pill" style="background:color-mix(in srgb,var(--ink) 16%,var(--bg))">Sammlung</span></div><h1 class="dtitle">'+c.name+'</h1><p class="dsub" style="line-height:1.5">'+c.t+'</p></div>'+
 c.b.map(function(i){return rowB(byId(i));}).join('');
}
function vStyle(k){
 var s=null;ST.forEach(function(x){if(x.k===k)s=x;});if(!s)return null;
 var n=B.filter(function(b){return b.styles.indexOf(k)>=0;});
 return listPage(k,n.map(function(b){return rowB(b);}).join(''),'<p class="cap" style="margin:-6px 16px 14px;font-size:18px;color:var(--ink)">'+s.t+'</p>');
}
function vPerson(id){
 var p=pById(id);if(!p)return null;
 return backBar()+'<div style="margin:18px 16px 0">'+avatar(p,'width:132px;height:132px')+'</div><h1 class="h1 sm" style="padding-top:14px;padding-bottom:6px">'+p.name+'</h1><p class="cap" style="margin:0 16px 4px">'+p.role+'</p><p class="cap" style="margin:0 16px 14px;font-size:15px">'+[p.epoch,p.years||'Lebensdaten nicht überliefert oder nicht geprüft'].filter(Boolean).join(' · ')+'</p><p style="margin:0 16px 8px;font-size:18px;line-height:1.55">'+p.bio+'</p>'+(p.imgInfo?'<p class="lic" style="margin:0 16px 8px">Foto: <a href="'+esc(p.imgInfo.page)+'" target="_blank" rel="noopener">'+esc(p.imgInfo.author||'unbekannt')+(p.imgInfo.license?', '+esc(p.imgInfo.license):'')+'</a> über Wikimedia Commons.</p>':(p.img?'':'<p class="cap" style="margin:0 16px 8px;font-size:14px">Symbolische Illustration. Ein Bildnis ist nicht eingebunden.</p>'))+seclabel('Bauwerke')+p.b.map(function(i){return rowB(byId(i));}).join('');
}
function vBoard(name){
 var l=store.boards[name];if(!l)return null;
 var bs=l.map(byId).filter(Boolean);
 return listPage(esc(name),bGrid(bs,'Noch leer. Füge Bauwerke über „Zur Pinnwand“ hinzu.')+'<button class="del" data-act="delboard" data-id="'+esc(name)+'">Pinnwand löschen</button>');
}

function renderSheet(){
 var w=$('#sheetwrap'),sh=st.sheet;
 if(!sh){w.innerHTML='';return;}
 var names=Object.keys(store.boards),body='';
 if(sh.t==='add'){
  body='<h3>Zur Pinnwand</h3>'+(names.length?names.map(function(k){var on=store.boards[k].indexOf(sh.id)>=0;return '<button class="srow'+(on?' on':'')+'" data-act="toggleboard" data-id="'+sh.id+'" data-board="'+esc(k)+'" aria-pressed="'+on+'"><span>'+esc(k)+'</span><span class="ck">'+(on?'✓':'')+'</span></button>';}).join(''):'<p style="margin:0;color:var(--muted)">Du hast noch keine Pinnwand. Lege hier die erste an.</p>');
 }else{body='<h3>Neue Pinnwand</h3>';}
 w.innerHTML='<div class="scrim" data-act="closesheet"></div><div class="sheet" role="dialog" aria-label="Pinnwand"><div class="grab" aria-hidden="true"></div><button class="del" style="float:right;margin:0" data-act="closesheet">Schließen</button>'+body+
  '<form class="nbform" id="nbform"><input id="nb" type="text" maxlength="40" placeholder="Name, z. B. Backsteingotik" aria-label="Name der neuen Pinnwand"><button class="btn" type="submit">Anlegen</button></form></div>';
}

function parse(r){if(TABS.indexOf(r)>=0)return {k:r};var i=r.indexOf('-');if(i<0)return {k:'heute'};var a=r.slice(i+1);try{a=decodeURIComponent(a);}catch(e){}return {k:r.slice(0,i),a:a};}
function html(r){
 var p=parse(r),h=null;
 if(p.k==='heute')h=vHeute();else if(p.k==='erkunden')h=vErkunden();else if(p.k==='suche')h=vSuche();else if(p.k==='favoriten')h=vFavoriten();else if(p.k==='einstellungen')h=vEinst();
 else if(p.k==='b'){var b=byId(p.a);if(b)h=vDetail(b,false);}
 else if(p.k==='l')h=vList(p.a);else if(p.k==='c')h=vColl(p.a);else if(p.k==='s')h=vStyle(p.a);else if(p.k==='a')h=vPerson(p.a);else if(p.k==='pw')h=vBoard(p.a);
 return h;
}
function renderTabs(){
 $('#tabs').innerHTML=TABS.map(function(t){return '<button data-act="tab" data-id="'+t+'" class="'+(st.tab===t?'on':'')+'"'+(st.tab===t?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+I[t]+'</svg>'+TABLBL[t]+'</button>';}).join('');
}
function render(reset){
 var v=$('#view'),sv=v.scrollTop,h=html(st.route);
 if(h===null){st.route=st.tab;h=html(st.tab);}
 var o=$('#pv');if(o){o.remove();st.pv=false;}v.innerHTML=h;renderTabs();renderSheet();updateEdge();v.scrollTop=reset?0:sv;after3D();
}
function show(r,keep){
 st.v3=false;st.more={};
 if(TABS.indexOf(r)>=0){st.tab=r;st.hist=[];}
 else if(keep!==true&&st.route&&st.route!==r){st.hist.push(st.route);}
 st.route=r;st.sheet=null;st.full=false;render(true);
}
function go(r){show(r);try{location.hash=r;}catch(e){}}
function back(){st.v3=false;st.more={};var r=st.hist.pop()||st.tab;st.route=r;st.sheet=null;st.full=false;render(true);try{location.hash=r;}catch(e){}}
document.addEventListener('toggle',function(e){var d=e.target;if(d&&d.tagName==='DETAILS'&&d.dataset.mk){if(d.open)st.more[d.dataset.mk]=true;else delete st.more[d.dataset.mk];}},true);
function applyUpdate(v){try{var u=location.pathname+'?u='+encodeURIComponent(v||String(Date.now()))+location.hash;location.replace(u);}catch(e){location.reload();}}
function showUpdateBar(v){
 var old=document.getElementById('updbar');if(old)old.remove();
 var d=document.createElement('div');d.id='updbar';d.className='updbar';d.setAttribute('role','status');
 d.innerHTML='<span>Neue Version '+esc(v)+' verfügbar</span><button data-act="reloadnew" data-v="'+esc(v)+'">Neu laden</button>';
 document.getElementById('app').appendChild(d);
}
function checkUpdate(manual){
 var u='version.json?t='+Date.now();
 fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('v');return r.json();}).then(function(j){
  if(j&&j.version&&j.version!==APP_VERSION){showUpdateBar(j.version);}
  else if(manual){toast('Du hast die neueste Version ('+APP_VERSION+')');}
 }).catch(function(){if(manual)toast('Update-Prüfung nicht möglich');});
}
setTimeout(function(){checkUpdate(false);},1500);
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show');},1900);}
function share(id){
 var b=byId(id),txt=b.name+' ('+b.year+'): '+b.teaser+' Aus der App Baukunst.';
 if(navigator.share){navigator.share({title:b.name,text:txt}).catch(function(){});return;}
 try{navigator.clipboard.writeText(txt).then(function(){toast('Text kopiert');},function(){toast('Teilen ist hier nicht möglich');});}catch(e){toast('Teilen ist hier nicht möglich');}
}
function toggle(map,id,msg){if(store[map][id]){delete store[map][id];}else{store[map][id]=true;if(msg)toast(msg);}save();render(false);}

document.addEventListener('click',function(e){
 var el=e.target.closest('[data-act]');if(!el)return;
 var a=el.dataset.act,id=el.dataset.id;
 if(a==='tab'){if(st.route===id){$('#view').scrollTop=0;}else{go(id);}}
 else if(a==='go'){go(id);}
 else if(a==='upd'){checkUpdate(true);}
 else if(a==='reloadnew'){applyUpdate(el.dataset.v);}
 else if(a==='back'){back();}
 else if(a==='fs'){setFull(true);}
 else if(a==='fsoff'){setFull(false);}
 else if(a==='view'){st.v3=(id==='3d');render(false);}
 else if(a==='fav'){toggle('fav',id,'Zu Favoriten hinzugefügt');}
 else if(a==='seen'){toggle('seen',id,'Als gesehen markiert');}
 else if(a==='want'){toggle('want',id,'Zur Wunschliste hinzugefügt');}
 else if(a==='share'){share(id);}
 else if(a==='shuffle'){var cur=st.shuf||todayB().id,o=B.filter(function(b){return b.id!==cur;});st.shuf=o[Math.floor(Math.random()*o.length)].id;render(true);}
 else if(a==='note'){var n=$('#note');if(n){n.scrollIntoView({block:'center'});n.focus();}}
 else if(a==='addboard'){st.sheet={t:'add',id:id};renderSheet();}
 else if(a==='new'){st.sheet={t:'new'};renderSheet();var nb=$('#nb');if(nb)nb.focus();}
 else if(a==='closesheet'){st.sheet=null;renderSheet();}
 else if(a==='toggleboard'){var k=el.dataset.board,l=store.boards[k]||[],i=l.indexOf(id);if(i>=0){l.splice(i,1);}else{l.push(id);}store.boards[k]=l;save();renderSheet();}
 else if(a==='delboard'){delete store.boards[id];save();toast('Pinnwand gelöscht');back();}
 else if(a==='pref'){store[el.dataset.k]=id;save();applyPrefs();render(false);}
});
document.addEventListener('input',function(e){
 var t=e.target;
 if(t.id==='q'){st.q=t.value;$('#sres').innerHTML=sresInner();}
 else if(t.id==='note'){if(t.value.trim()){store.notes[t.dataset.id]=t.value;}else{delete store.notes[t.dataset.id];}save();}
});
document.addEventListener('submit',function(e){
 if(e.target.id!=='nbform')return;e.preventDefault();
 var v=$('#nb').value.trim();if(!v)return;
 if(!store.boards[v]){store.boards[v]=[];}
 var sh=st.sheet;if(sh&&sh.t==='add'&&store.boards[v].indexOf(sh.id)<0){store.boards[v].push(sh.id);}
 save();st.sheet=null;render(false);toast('Pinnwand „'+v+'“ angelegt');
});
document.addEventListener('scroll',function(e){
 var c=e.target;if(!c||c.id!=='car')return;
 var i=Math.round(c.scrollLeft/(c.firstElementChild.getBoundingClientRect().width+10));
 var d=document.querySelectorAll('#dots i');for(var k=0;k<d.length;k++){d[k].classList.toggle('on',k===i);}
},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(st.pv){pvClose(false);}else if(st.full){setFull(false);}else if(st.sheet){st.sheet=null;renderSheet();}}});
window.addEventListener('hashchange',function(){var h=location.hash.slice(1);if(h&&h!==st.route){show(h,true);}});
/* ---------- Foto-Vollbild: auf der Detailseite nach unten ziehen öffnet das Bild, Tippen oder nach oben wischen schließt es ---------- */
function pvOpen(){
 var hero=$('.hero[data-b]');if(!hero||hero.classList.contains('v3')||st.pv)return;
 var b=byId(hero.dataset.b);if(!b||!b.photo)return;
 var d=document.createElement('div');d.className='pv';d.id='pv';d.setAttribute('role','dialog');d.setAttribute('aria-label','Foto: '+b.name);
 d.innerHTML='<img src="'+esc(b.photo.url)+'" alt="'+esc(b.name)+'" draggable="false"><span class="pvn">'+esc(b.name)+'</span>'+credit(b).replace('class="credit"','class="credit pvc"')+'<span class="pvh"><i></i>Tippen oder nach oben wischen</span>';
 $('#app').appendChild(d);st.pv=true;updateEdge();
 var y0=0,t0=0,moved=false,dy=0;
 d.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;y0=e.touches[0].clientY;t0=Date.now();moved=false;dy=0;d.style.transition='none';},{passive:true});
 d.addEventListener('touchmove',function(e){if(e.touches.length!==1)return;dy=e.touches[0].clientY-y0;if(Math.abs(dy)>8)moved=true;if(dy<0){d.style.transform='translateY('+dy+'px)';d.style.opacity=String(Math.max(.3,1+dy/500));}},{passive:true});
 d.addEventListener('touchend',function(e){
  if(e.target.closest&&e.target.closest('a')&&!moved)return;
  var up=-dy>70||(-dy>30&&-dy/Math.max(1,Date.now()-t0)>0.5);
  if(up){pvClose(true);}else if(!moved){pvClose(false);e.preventDefault();}else{d.style.transition='transform .2s,opacity .2s';d.style.transform='';d.style.opacity='';}
 });
 d.addEventListener('click',function(e){if(e.target.closest('a'))return;if(!('ontouchstart' in window))pvClose(false);});
}
function pvClose(slide){
 var d=$('#pv');st.pv=false;if(!d){updateEdge();return;}
 d.style.transition='transform .22s ease,opacity .22s ease';d.style.opacity='0';d.style.transform=slide?'translateY(-60%)':'scale(.96)';
 setTimeout(function(){if(d.parentNode)d.remove();updateEdge();},230);
}
(function(){
 var v=$('#view'),x0=0,y0=0,on=false,ok=false;
 v.addEventListener('touchstart',function(e){
  on=false;if(e.touches.length!==1||st.pv||st.full||st.sheet)return;
  var t=e.target;if(!t.closest||t.closest('.car,.rail,.gl,textarea,input,.sheet,.seg,.vt,.grab'))return;
  var hero=$('.hero[data-b]');if(!hero||hero.classList.contains('v3')||v.scrollTop>1)return;
  on=true;ok=false;x0=e.touches[0].clientX;y0=e.touches[0].clientY;
 },{passive:true});
 v.addEventListener('touchmove',function(e){if(!on)return;var dx=e.touches[0].clientX-x0,dy=e.touches[0].clientY-y0;ok=dy>90&&Math.abs(dx)<dy*0.6&&v.scrollTop<=1;},{passive:true});
 v.addEventListener('touchend',function(){if(on&&ok){pvOpen();}on=false;ok=false;},{passive:true});
 v.addEventListener('touchcancel',function(){on=false;ok=false;},{passive:true});
})();
var h0='';try{h0=location.hash.slice(1);}catch(e){}
show(h0&&html(h0)!==null?h0:'heute',true);
}

(function(){
 function j(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.json();}).catch(function(){return [];});}
 var q='?v='+APP_VERSION;
 Promise.all([j('buildings.json'+q),j('architects.json'+q),j('models.json'+q),j('texts.de.json'+q)]).then(function(r){start(r[0],r[1],r[2],(r[3]&&!r[3].length)?r[3]:{});});
})();

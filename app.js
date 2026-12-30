var APP_VERSION='0.13.0';
var DP='';
function detectLang(){var l='de';try{var s=JSON.parse(localStorage.getItem('baukunst-v2')||'{}');if(s.lang){return s.lang;}var n=((navigator.languages&&navigator.languages[0])||navigator.language||'de').slice(0,2).toLowerCase();if(['de','en','es','fr'].indexOf(n)>=0){l=n;}}catch(e){}return l;}
function start(GEN,GENA,MOD,TXT,TXL,LANG){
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
 var t=TXT&&TXT[g.id],t2=(LANG!=='de'&&TXL&&TXL[g.id])||null;g.fb=false;
 if(t2){t=t2;}else if(LANG!=='de'&&t){g.fb=true;}
 if(t){g.teaser=t.teaser||g.teaser;g.story=t.story||g.story;g.fun=t.fun||'';g.more=t.more||null;g.read=t.sources||[];g.textLicense='';
  g.src=g.src.filter(function(x){return String(x[0]).indexOf('Wikipedia')!==0;});}
 else{g.more=null;g.read=[];}
 B.push(g);
});
(GENA||[]).forEach(function(a,i){
 P.push({id:a.id,name:a.name,role:(a.info&&a.info.role)||a.role||'Architekt',info:a.info||null,epoch:a.epoch||'',years:(a.info&&a.info.years)||a.years||'',bio:a.bio||'',works:a.works||[],b:a.works||[],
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

var KEY='baukunst-v2',store={fav:{},seen:{},want:{},boards:{},notes:{},theme:'system',text:'std',gs:'a'};
try{var raw=localStorage.getItem(KEY);if(raw){store=Object.assign(store,JSON.parse(raw));}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
/* Schriftgröße aus den Einstellungen des Geräts: iPhone und iPad über die Systemschrift, sonst über die Grundgröße des Browsers */
function sysFs(){
 try{
  var e=document.createElement('span'),k;e.style.cssText='position:absolute;visibility:hidden;font-size:1rem';e.textContent='x';document.body.appendChild(e);
  k=parseFloat(getComputedStyle(e).fontSize)/16;
  if(window.CSS&&CSS.supports&&CSS.supports('font','-apple-system-body')&&navigator.maxTouchPoints>1){e.style.cssText='position:absolute;visibility:hidden;font:-apple-system-body';k=parseFloat(getComputedStyle(e).fontSize)/17;}
  e.remove();return Math.max(.85,Math.min(1.7,k||1));
 }catch(x){return 1;}
}
function applyPrefs(){var r=document.documentElement;if(store.theme==='system'){r.removeAttribute('data-theme');}else{r.setAttribute('data-theme',store.theme);}r.style.setProperty('--fs',String((({small:.9,large:1.16,xl:1.36})[store.text]||1)*sysFs()));}
applyPrefs();
var DICT=(TXL&&TXL._l)||{};

var st={more:{},v3:false,full:false,route:'heute',tab:'heute',hist:[],q:'',shuf:null,sheet:null,sc:{}};
function $(s){return document.querySelector(s);}

/* ---------- Sprachen: Texte der Oberfläche und Beschriftungen werden nach dem Rendern übersetzt ---------- */
var TOK=['v. Chr.','n. Chr.','ab dem','um','ab','bis','geboren','gestorben','Wiederaufbau'];
function roman(n){var r='',m=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']],i;n=+n;for(i=0;i<m.length;i++){while(n>=m[i][0]){r+=m[i][1];n-=m[i][0];}}return r;}
function ordn(n){n=+n;if(LANG==='en'){var x=n%100,sf=(x>=11&&x<=13)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th');return n+sf;}return roman(n);}
function centTr(t){
 return t.replace(/(\d+)\.([\/–-])(\d+)\.\s?Jh\./g,function(m,a,sp,b){
  if(LANG==='en')return ordn(a)+sp+ordn(b)+' c.';if(LANG==='es')return 's. '+roman(a)+sp+roman(b);return roman(a)+sp+roman(b)+'e s.';
 }).replace(/(\d+)\.\s?Jh\./g,function(m,a){
  if(LANG==='en')return ordn(a)+' c.';if(LANG==='es')return 's. '+roman(a);return roman(a)+'e s.';
 });
}
function trs(s){
 if(LANG==='de'||!s)return s;
 var d=DICT[s];if(d!==undefined)return d;
 var r=s,m;
 if(s.indexOf('3D-Modell: ')===0){return s.replace('3D-Modell: ',(DICT['3D-Modell']||'3D-Modell')+': ').replace('Lizenz nicht angegeben',DICT['Lizenz nicht angegeben']||'Lizenz nicht angegeben').replace(' auf Sketchfab',' '+(DICT['auf Sketchfab']||'auf Sketchfab'));}
 if(s.indexOf('UNESCO-Welterbe: ')===0&&DICT['UNESCO-Welterbe']){return DICT['UNESCO-Welterbe']+': '+s.slice(17).replace(/ und /g,' '+(DICT['_und']||'und')+' ');}
 if(s.length<90&&/\d/.test(s)){
  m=/^(\d+) (\S.*)$/.exec(s);if(m&&DICT[m[2]]!==undefined)return m[1]+' '+DICT[m[2]];
  var vk=s.replace(/\d+(\.\d+)+/,'#');
  if(vk!==s&&DICT[vk]!==undefined)return DICT[vk].replace('#',/\d+(\.\d+)+/.exec(s)[0]);
  r=centTr(s);
  TOK.forEach(function(t){if(DICT[t]!==undefined){r=r.replace(new RegExp('(^|[\\s(])'+t.replace(/\./g,'\\.')+'(?=$|[\\s)])','g'),function(x,p){return p+DICT[t];});}});
  if(r!==s)return r;
 }
 if(s.length<90){
  var seps=[' • ',' · ',', '];
  for(var i=0;i<seps.length;i++){if(s.indexOf(seps[i])>0){return s.split(seps[i]).map(trs).join(seps[i]);}}
  var k=s.indexOf(': ');if(k>1&&k<14&&DICT[s.slice(0,k)]!==undefined){return DICT[s.slice(0,k)]+': '+s.slice(k+2);}
 }
 return s;
}
function trNode(root){
 if(LANG==='de'||!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
 while((n=w.nextNode())){var pr=n.parentNode;if(pr&&(pr.tagName==='SCRIPT'||pr.tagName==='STYLE'||pr.tagName==='TEXTAREA'))continue;list.push(n);}
 list.forEach(function(n){var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(n.nodeValue);if(!m[2])return;var r=trs(m[2]);if(r!==m[2])n.nodeValue=m[1]+r+m[3];});
 var els=root.querySelectorAll?root.querySelectorAll('[aria-label],[placeholder],[title],[alt]'):[];
 Array.prototype.forEach.call(els,function(e){['aria-label','placeholder','title','alt'].forEach(function(a){var v=e.getAttribute(a);if(v){var r=trs(v);if(r!==v)e.setAttribute(a,r);}});});
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function byId(id){for(var i=0;i<B.length;i++){if(B[i].id===id)return B[i];}return null;}
function pById(id){for(var i=0;i<P.length;i++){if(P[i].id===id)return P[i];}return null;}
function personOf(b){for(var i=0;i<b.facts.length;i++){if(b.facts[i][2])return pById(b.facts[i][2]);}return null;}
function initials(n){return n.split(' ').filter(function(w){return /^[A-ZÄÖÜ]/.test(w);}).map(function(w){return w[0];}).slice(0,2).join('');}
function img(id,mode,fit){var pb=byId(id);if(pb&&pb.photo){return '<img class="ill photo" src="'+esc(pb.photo.url)+'" alt="" loading="lazy" decoding="async">';}if(!ILL[id]){return '<svg class="ill" viewBox="0 0 100 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M20 58V34l30-18 30 18v24zM44 58V44h12v14" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="2.5" stroke-linejoin="round"/></svg>';}return ILL[id].replace('<svg ','<svg preserveAspectRatio="xMidY'+(fit||'Max')+' '+mode+'" ');}
function pic(b,mode,fit){return '<div class="img tone-'+b.tone+'" style="position:absolute;inset:0">'+img(b.id,mode,fit)+'</div>';}
function keys(o){return Object.keys(o).filter(function(k){return o[k];});}
/* Tagesplan: wird von tools/tagesplan.py geschrieben, nicht von Hand ändern */
var TAG0=20811,TAGE='schloss-versailles eiffelturm neuschwanstein sagrada-familia bauhaus-dessau villa-savoye fallingwater karnak zwinger-dresden mont-saint-michel tanzendes-haus guggenheim-new-york tower-bridge aachener-dom villa-mueller schloss-schoenbrunn sainte-chapelle altes-museum-berlin oper-sydney borobudur parlament-budapest empire-state-building notre-dame-paris burj-khalifa basilius-kathedrale wartburg seagram-building palace-of-westminster kathedrale-chartres frauenkirche-dresden al-khazneh veitsdom ronchamp elbphilharmonie chichen-itza repraesentationshaus-prag registan schiefer-turm-pisa centre-pompidou suleymaniye-moschee felsendom kolosseum burg-himeji gherkin speyerer-dom hundertwasserhaus palais-garnier horyu-ji villa-tugendhat us-capitol stonehenge dom-florenz heidelberger-schloss casa-mila westminster-abbey verbotene-stadt sacre-coeur angkor-wat guggenheim-bilbao salk-institute wuerzburger-residenz karlsbruecke chinesische-mauer farnsworth-house kathedrale-santiago machu-picchu pont-du-gard berliner-philharmonie himmelstempel tuchhallen-krakau persepolis villa-rotonda hagia-sophia cheops-pyramide reichstagsgebaeude teynkirche pantheon-rom unite-d-habitation alhambra st-pauls-cathedral walt-disney-concert-hall koelner-dom casa-batllo heydar-aliyev-zentrum astronomische-uhr-prag louvre-pyramide schloss-sanssouci san-vitale petronas-towers parthenon mezquita-cordoba brandenburger-tor nationaltheater-prag chrysler-building durham-cathedral petersdom stephansdom barcelona-pavillon taj-mahal markusdom'.split(' ');
function dayNum(d){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);}
function dayB(n){var k=n-TAG0,L=TAGE.length;return byId(TAGE[((k%L)+L)%L])||B[((n%B.length)+B.length)%B.length];}
function todayB(){return dayB(dayNum(new Date()));}
function dayOf(off){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-off);return {date:d,b:dayB(dayNum(d))};}
function archN(){return Math.max(1,Math.min(100,dayNum(new Date())-TAG0+1));}
var dfmt=new Intl.DateTimeFormat(LANG==='de'?'de-DE':LANG,{weekday:'long',day:'numeric',month:'long'});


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
var FS={s:null,r:null};
function setFull(on){
 var hero=$('.hero[data-b]');if(!hero)return;
 if(!FS.s)FS.s=new Spring(function(q){
  var h=$('.hero.full'),r=FS.r,i=1-clamp(q,0,1);if(!h||!r)return;
  h.style.clipPath=i>0?'inset('+r.t*i+'px '+r.x*i+'px '+r.b*i+'px '+r.l*i+'px round '+28*i+'px)':'';
 },0.003);
 st.full=!!on;updateEdge();var sp=hero.previousElementSibling,A=$('#app').getBoundingClientRect(),R;
 if(on){
  if(!hero.classList.contains('full')){
   VW.scrollTop=0;R=hero.getBoundingClientRect();FS.r={t:R.top-A.top,l:R.left-A.left,x:A.right-R.right,b:A.bottom-R.bottom};
   var d=document.createElement('div');d.className='hsp';hero.parentNode.insertBefore(d,hero);hero.classList.add('full');$('#app').classList.add('fs');FS.s.set(0);
  }
  FS.s.to(1,{d:1,r:0.38});
 }else if(hero.classList.contains('full')){
  FS.s.to(0,{d:1,r:0.38,done:function(){hero.classList.remove('full');hero.style.clipPath='';$('#app').classList.remove('fs');if(sp&&sp.classList.contains('hsp'))sp.remove();}});
 }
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

/* ---------- Bewegung: eine Feder für alles. Startet immer beim sichtbaren Wert und behält die Geschwindigkeit ---------- */
var VW=$('#view');
function RM(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);}
function appW(){return $('#app').clientWidth;}
function appH(){return $('#app').clientHeight;}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
/* Ziel nach dem Loslassen: Ort, an dem das Element auslaufen würde. v in Einheiten pro Sekunde */
function project(x,v,d){d=d||0.998;return x+(v/1000)*d/(1-d);}
function nearest(x,list){return list.reduce(function(a,b){return Math.abs(b-x)<Math.abs(a-x)?b:a;});}
/* Gummiband: je weiter, desto weniger */
function rubber(x,dim){var a=Math.abs(x);return (x<0?-1:1)*(1-1/(a*0.55/dim+1))*dim;}
function unrubber(y,dim){var a=Math.min(Math.abs(y),dim*0.98);return (y<0?-1:1)*(dim/0.55)*(1/(1-a/dim)-1);}
function Spring(apply,eps){this.x=0;this.v=0;this.t=0;this.on=false;this.f=apply;this.eps=eps||0.4;}
Spring.prototype.set=function(x){this.halt();this.x=x;this.v=0;this.f(x);};
Spring.prototype.halt=function(){this.on=false;this.done=null;if(this.id){cancelAnimationFrame(this.id);this.id=0;}};
/* o: d Dämpfung (1 = kein Nachwippen), r Response in Sekunden, v Startgeschwindigkeit, done */
Spring.prototype.to=function(t,o){
 var s=this;o=o||{};s.t=t;s.z=o.d||1;s.w=2*Math.PI/(o.r||0.35);if(o.v!=null)s.v=o.v;s.done=o.done||null;
 if(RM()){var dn=s.done;s.set(t);if(dn)dn();return;}
 if(s.on)return;
 s.on=true;s.l=performance.now();
 function step(now){
  if(!s.on)return;
  var dt=clamp((now-s.l)/1000,0,0.034),y=s.x-s.t,w=s.w,e,a,b;s.l=now;
  if(s.z>=1){a=y;b=s.v+w*y;e=Math.exp(-w*dt);y=(a+b*dt)*e;s.v=(b-w*(a+b*dt))*e;}
  else{var wd=w*Math.sqrt(1-s.z*s.z),zw=s.z*w,c,q;a=y;b=(s.v+zw*y)/wd;e=Math.exp(-zw*dt);c=Math.cos(wd*dt);q=Math.sin(wd*dt);y=e*(a*c+b*q);s.v=-zw*y+e*wd*(b*c-a*q);}
  s.x=s.t+y;
  if(Math.abs(y)<s.eps&&Math.abs(s.v)<s.eps*12){var f=s.done;s.on=false;s.id=0;s.x=s.t;s.v=0;s.done=null;s.f(s.x);if(f)f();return;}
  s.f(s.x);if(s.on)s.id=requestAnimationFrame(step);
 }
 s.id=requestAnimationFrame(step);
};
/* Geschwindigkeit des Fingers aus den letzten 90 ms, in px pro Sekunde */
function Track(){this.p=[];}
Track.prototype.add=function(x){var n=performance.now();this.p.push([n,x]);while(this.p.length>2&&n-this.p[0][0]>90)this.p.shift();};
Track.prototype.vel=function(){var p=this.p,n=p.length;if(n<2||performance.now()-p[n-1][0]>80)return 0;var dt=p[n-1][0]-p[0][0];return dt<4?0:clamp((p[n-1][1]-p[0][1])/dt*1000,-6000,6000);};
/* Haptik nur bei Einrasten, Erfolg und Fehler (Android; iPhone-Browser bieten das nicht an) */
function hap(k){try{if(navigator.vibrate)navigator.vibrate(k==='err'?[18,50,18]:(k==='ok'?14:8));}catch(e){}}

/* Druckreaktion: sofort beim Berühren, bricht ab, wenn der Finger wegzieht. Ausgelöst wird beim Loslassen (click). */
(function(){
 var el=null,id=-1,box=null;
 function off(){if(el)el.classList.remove('pr');}
 document.addEventListener('pointerdown',function(e){
  NOCLICK=0;off();el=null;if(!e.isPrimary||e.button>0||!e.target.closest)return;
  el=e.target.closest('button,a[href],summary,[data-act]');if(!el||el.classList.contains('scrim')||el.classList.contains('exover')){el=null;return;}
  id=e.pointerId;box=el.getBoundingClientRect();el.classList.add('pr');
 },true);
 document.addEventListener('pointermove',function(e){
  if(!el||e.pointerId!==id)return;
  el.classList.toggle('pr',e.clientX>box.left-12&&e.clientX<box.right+12&&e.clientY>box.top-12&&e.clientY<box.bottom+12);
 },true);
 ['pointerup','pointercancel'].forEach(function(t){document.addEventListener(t,function(){off();el=null;},true);});
 document.addEventListener('press-off',function(){off();el=null;});
 document.addEventListener('touchstart',function(){},{passive:true});
})();
function pressOff(){document.dispatchEvent(new Event('press-off'));}
/* Nach einer Ziehgeste darf der abschließende Klick nichts auslösen */
var NOCLICK=0;
document.addEventListener('click',function(e){if(NOCLICK&&performance.now()-NOCLICK<350){NOCLICK=0;e.preventDefault();e.stopPropagation();}},true);

/* ---------- Seitenwechsel: von rechts herein, nach rechts hinaus ---------- */
function mkGhost(){var g=document.createElement('div');g.className='ghost';g.setAttribute('aria-hidden','true');g.setAttribute('inert','');return g;}
function stripIds(g){
 Array.prototype.forEach.call(g.querySelectorAll('[id]'),function(e){if(e.id!=='gmap')e.removeAttribute('id');});
 Array.prototype.forEach.call(g.querySelectorAll('.hero[data-b]'),function(e){e.removeAttribute('data-b');});
 Array.prototype.forEach.call(g.querySelectorAll('.gl'),function(e){e.remove();});
}
/* Der sichtbare Inhalt wandert unverändert in eine stille Ebene; #view ist sofort frei für die neue Seite */
function ghostify(){
 var g=mkGhost(),y=VW.scrollTop;while(VW.firstChild)g.appendChild(VW.firstChild);
 stripIds(g);$('#app').insertBefore(g,$('#sheetwrap'));g.scrollTop=y;return g;
}
/* Vorschau einer Seite, die beim Ziehen schon zu sehen ist */
function preview(r,y){
 var g=mkGhost(),v3=st.v3,more=st.more;st.v3=false;st.more={};
 try{g.innerHTML=html(r)||'';}finally{st.v3=v3;st.more=more;}
 linkTermsIn(g,r);trNode(g);stripIds(g);$('#app').insertBefore(g,$('#sheetwrap'));g.scrollTop=y||0;return g;
}
/* Schon geladene Bilder der Vorschau übernehmen, damit beim Umschalten nichts flackert */
function adopt(from){
 if(!from)return;var m={};
 Array.prototype.forEach.call(from.querySelectorAll('img'),function(i){if(i.complete&&i.naturalWidth)(m[i.src]=m[i.src]||[]).push(i);});
 Array.prototype.forEach.call(VW.querySelectorAll('img'),function(i){var l=m[i.src];if(l&&l.length&&l[0].className===i.className)i.parentNode.replaceChild(l.shift(),i);});
}
function shift(e,x){e.style.transform=x?'translate3d('+x+'px,0,0)':'none';}
var NV={top:null,und:null,ub:0};
function undX(x){var w=appW(),q=clamp(x/w,0,1);return NV.ub*q-0.28*w*(1-q);}
NV.s=new Spring(function(x){
 if(NV.top)shift(NV.top,x);
 if(NV.und){shift(NV.und,undX(x));NV.und.style.setProperty('--dim',(0.24*(1-clamp(x/appW(),0,1))).toFixed(3));}
});
function dropGhosts(){Array.prototype.forEach.call(document.querySelectorAll('.ghost'),function(g){g.remove();});if(GEO.map&&GEO.el&&!document.body.contains(GEO.el))geoDestroy();}
function navClear(){
 NV.s.halt();NV.s.x=0;NV.s.v=0;NV.top=NV.und=null;NV.ub=0;PG.s.halt();PG.s.x=0;PG.s.v=0;PG.g={};
 dropGhosts();VW.classList.remove('nv','ntop','nund');VW.style.transform='';VW.style.removeProperty('--dim');
}
function layer(e,k){e.classList.remove('ntop','nund');e.classList.add(k);if(e===VW)e.classList.add('nv');}
function vwX(){return NV.top===VW?NV.s.x:(NV.und===VW?undX(NV.s.x):(PG.s.x||0));}
function flyOut(g,x,v){g.classList.add('nout');var s=new Spring(function(y){shift(g,y);});s.x=x;s.to(appW()+30,{v:v,r:0.4,done:function(){g.remove();}});}
function crossfade(fn){
 navClear();var g=ghostify();g.classList.add('ntop');fn();
 requestAnimationFrame(function(){requestAnimationFrame(function(){g.classList.add('fade');});});
 setTimeout(function(){if(g.parentNode){g.remove();if(GEO.map&&GEO.el&&!document.body.contains(GEO.el))geoDestroy();}},190);
}
function navPush(fn){
 if(RM()){crossfade(fn);return;}
 var x0=vwX(),w=appW();if(PG.s.on||PG.s.x){navClear();x0=0;}
 if(NV.top&&NV.top!==VW)flyOut(NV.top,NV.s.x,NV.s.v);
 var g=ghostify();fn();
 NV.s.halt();NV.und=g;NV.ub=x0;NV.top=VW;layer(g,'nund');layer(VW,'ntop');
 NV.s.x=w;NV.s.v=0;NV.s.f(w);NV.s.to(0,{d:1,r:0.4,done:navClear});
}
function navPop(fn,v){
 if(RM()){crossfade(fn);return;}
 var x0=vwX(),v0=v!=null?v:(NV.top===VW?NV.s.v:0),pre=NV.top===VW?NV.und:null;if(PG.s.on||PG.s.x){navClear();x0=0;v0=0;pre=null;}
 if(NV.top&&NV.top!==VW)flyOut(NV.top,NV.s.x,NV.s.v);
 var g=ghostify();fn();adopt(pre);if(pre)pre.remove();
 NV.s.halt();NV.top=g;NV.und=VW;NV.ub=0;layer(g,'ntop');layer(VW,'nund');
 NV.s.x=x0;NV.s.f(x0);NV.s.to(appW()+24,{v:v0,d:1,r:0.4,done:navClear});
}
function canBack(){return TABS.indexOf(st.route)<0&&!st.full&&!st.pv;}
function updateEdge(){var e=$('#edge');if(e){e.hidden=!canBack();}}
(function(){
 var e=$('#edge'),sx=0,base=0,on=false,go=false,tr=null;
 e.addEventListener('pointerdown',function(ev){
  if(!ev.isPrimary)return;on=true;go=false;sx=ev.clientX;tr=new Track();tr.add(ev.clientX);base=0;
  try{e.setPointerCapture(ev.pointerId);}catch(x){}
  if(NV.s.on&&NV.top===VW){NV.s.halt();base=NV.s.x;go=true;}   /* laufende Bewegung auffangen */
 });
 e.addEventListener('pointermove',function(ev){
  if(!on)return;var dx=ev.clientX-sx;tr.add(ev.clientX);
  if(!go){
   if(Math.abs(dx)<4)return;navClear();go=true;sx=ev.clientX;dx=0;pressOff();
   var r=backTo();NV.und=preview(r,st.sc[r]);NV.ub=0;NV.top=VW;layer(NV.und,'nund');layer(VW,'ntop');
  }
  var x=base+dx;NV.s.x=x<0?rubber(x,appW()):x;NV.s.f(NV.s.x);
 });
 function end(ev,cancel){
  if(!on)return;on=false;if(!go)return;
  var w=appW(),v=cancel?0:tr.vel(),t=cancel?0:nearest(project(NV.s.x,v),[0,w]);
  if(t){hap('snap');navPop(backNow,v);}else{NV.s.to(0,{v:v,d:1,r:0.4,done:navClear});}
 }
 e.addEventListener('pointerup',function(ev){end(ev,false);});
 e.addEventListener('pointercancel',function(ev){end(ev,true);});
})();

/* ---------- Wischen zwischen Bauwerken: das Nachbar-Bauwerk ist schon beim Ziehen zu sehen ---------- */
var PG={g:{},s:null,gap:14};
function curId(){var r=st.route;if(r.indexOf('b-')===0){return r.slice(2);}if(r==='heute'){return (st.shuf?byId(st.shuf):todayB()).id;}return null;}
function pgIdx(){var c=curId();for(var i=0;i<B.length;i++){if(B[i].id===c){return i;}}return -1;}
function pgHas(d){var j=pgIdx()+d;return j>=0&&j<B.length;}
function pgNeed(d){if(!PG.g[d]&&pgHas(d)){PG.g[d]=preview('b-'+B[pgIdx()+d].id);PG.g[d].classList.add('nside');}}
PG.s=new Spring(function(x){
 var W=appW()+PG.gap;shift(VW,x);VW.classList.add('nv','nside');
 if(x>0)pgNeed(-1);else if(x<0)pgNeed(1);
 [-1,1].forEach(function(d){if(PG.g[d])shift(PG.g[d],x+d*W);});
});
function pgEnd(){VW.classList.remove('nside');navClear();}
function pgCommit(d,v){
 var W=appW()+PG.gap,r='b-'+B[pgIdx()+d].id,pre,g;
 function swap(){if(TABS.indexOf(st.route)>=0){st.hist.push(st.route);}st.route=r;st.v3=false;st.more={};st.sheet=null;st.full=false;render(true);try{location.hash=r;}catch(e){}}
 if(RM()){PG.s.halt();crossfade(swap);VW.classList.remove('nside');return;}
 pgNeed(d);pre=PG.g[d];if(PG.g[-d])PG.g[-d].remove();
 g=ghostify();g.classList.add('nside');swap();adopt(pre);if(pre)pre.remove();
 PG.g={};PG.g[-d]=g;PG.s.halt();PG.s.x+=d*W;PG.s.f(PG.s.x);PG.s.to(0,{v:v,d:v?0.8:1,r:0.4,done:pgEnd});
}
function pgStep(d){if(!pgHas(d))return;if(NV.s.on)navClear();if(!PG.s.on)PG.s.v=0;pgCommit(d,PG.s.v);}
(function(){
 var v=$('#app'),sx=0,sy=0,base=0,mode='',id=-1,tr=null;
 function blocked(t){return !t.closest||t.closest('.gal,.car,.rail,.gl,textarea,input,.sheet,.seg,.vt')||st.full||modal()||st.pv;}
 v.addEventListener('pointerdown',function(ev){
  mode='';if(!VW.contains(ev.target)&&!(PG.s.on&&ev.target===v))return;
  if(ev.pointerType==='mouse'||!ev.isPrimary||curId()===null||blocked(ev.target)||ev.clientX<26){return;}
  mode='wait';sx=ev.clientX;sy=ev.clientY;id=ev.pointerId;base=0;tr=new Track();tr.add(ev.clientX);
  if(PG.s.on){var d=PG.s.done;PG.s.halt();PG.s.done=d;base=PG.s.x;}   /* laufende Bewegung auffangen */
 });
 v.addEventListener('pointermove',function(ev){
  if(mode===''||ev.pointerId!==id){return;}
  var dx=ev.clientX-sx,dy=ev.clientY-sy,x,W=appW()+PG.gap;tr.add(ev.clientX);
  if(mode==='wait'){
   if(Math.abs(dx)<8&&Math.abs(dy)<8){return;}
   if(Math.abs(dx)>Math.abs(dy)*1.4){mode='h';sx=ev.clientX;dx=0;if(NV.s.on)navClear();pressOff();try{v.setPointerCapture(id);}catch(e){}if(base&&Math.abs(base)<W)base=((base>0&&pgHas(-1))||(base<0&&pgHas(1)))?base:unrubber(base,W);}
   else{mode='';settle(0);return;}
  }
  x=base+dx;if((x>0&&!pgHas(-1))||(x<0&&!pgHas(1)))x=rubber(x,W);
  PG.s.x=clamp(x,-W,W);PG.s.f(PG.s.x);
 });
 function settle(vel){if(PG.s.x||PG.s.on){PG.s.to(0,{v:vel,d:vel?0.8:1,r:0.4,done:pgEnd});}}
 function end(ev,cancel){
  if(ev.pointerId!==id||mode===''){return;}
  var m=mode;mode='';if(m!=='h'){settle(0);return;}
  NOCLICK=performance.now();
  var W=appW()+PG.gap,vel=cancel?0:tr.vel(),pts=[0];if(pgHas(1))pts.push(-W);if(pgHas(-1))pts.push(W);
  var t=cancel?0:nearest(clamp(project(PG.s.x,vel),-W,W),pts);
  if(t){hap('snap');pgCommit(t<0?1:-1,vel);}else{settle(vel);}
 }
 v.addEventListener('pointerup',function(ev){end(ev,false);});
 v.addEventListener('pointercancel',function(ev){end(ev,true);});
 document.addEventListener('keydown',function(e){
  if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if((e.key!=='ArrowRight'&&e.key!=='ArrowLeft')||st.pv||st.full||modal()||curId()===null||(e.target.closest&&e.target.closest('.gal')))return;
  pgStep(e.key==='ArrowRight'?1:-1);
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

function credit(b,i){var f=(b.photos||[])[i||0]||b.photo;if(!f)return '';var t=(f.model?'Modell, Foto: ':'Foto: ')+(f.author||'unbekannt')+(f.license?' · '+f.license:'');return '<a class="credit" href="'+esc(f.page)+'" target="_blank" rel="noopener" aria-label="Bildnachweis: '+esc(t)+'">'+esc(t)+'</a>';}
/* Fotogalerie: bis zu 5 Fotos, seitlich wischen. Weitere Fotos laden erst, wenn sie gebraucht werden. */
var BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function capOf(b,f,i){return f.cap&&(LANG==='de'||DICT[f.cap]!==undefined)?f.cap:(i?'Weitere Ansicht':b.name);}
function galImgs(b,cls){return b.photos.map(function(f,i){return '<div class="gs"><img class="'+cls+'"'+(i<2?' src="'+esc(f.url)+'"':' src="'+BLANK+'" data-src="'+esc(f.url)+'"')+' alt="'+esc(capOf(b,f,i))+'" decoding="async" draggable="false"></div>';}).join('');}
function dots(n){var h='';for(var i=0;i<n;i++)h+='<i'+(i?'':' class="on"')+'></i>';return '<span class="gd" aria-hidden="true">'+h+'</span>';}
function gallery(b){
 var n=(b.photos||[]).length;if(n<2)return img(b.id,'slice','Max');
 return '<div class="gal" tabindex="0" role="group" aria-label="Fotos">'+galImgs(b,'ill photo')+'</div><button class="ga ga-l" data-act="gal" data-id="-1" aria-label="Vorheriges Foto" hidden>'+ic('back')+'</button><button class="ga ga-r" data-act="gal" data-id="1" aria-label="Nächstes Foto">'+ic('back')+'</button>'+dots(n);
}
function galIdx(g){return Math.max(0,Math.min(g.children.length-1,Math.round(g.scrollLeft/Math.max(1,g.clientWidth))));}
function galGo(g,i,quick){g.scrollTo({left:i*g.clientWidth,behavior:quick?'instant':'smooth'});}
function galSync(g){
 var box=g.closest('[data-b]'),i=galIdx(g),b=box&&byId(box.dataset.b);if(!b)return;
 Array.prototype.forEach.call(g.querySelectorAll('img[data-src]'),function(m){var k=Array.prototype.indexOf.call(g.children,m.parentNode);if(k<=i+1){m.src=m.dataset.src;m.removeAttribute('data-src');}});
 if(g._i===i)return;g._i=i;
 Array.prototype.forEach.call(box.querySelectorAll('.gd i'),function(d,k){d.className=k===i?'on':'';});
 var c=box.querySelector('.credit');if(c){var t=document.createElement('div');t.innerHTML=credit(b,i);var nc=t.firstChild;if(c.classList.contains('pvc'))nc.classList.add('pvc');c.parentNode.replaceChild(nc,c);trNode(nc);}
 var cp=box.querySelector('.pvcap');if(cp){cp.textContent=(i||b.photos[i].cap)?capOf(b,b.photos[i],i):'';trNode(cp);}
 var l=box.querySelector('.ga-l'),r=box.querySelector('.ga-r');if(l)l.hidden=i===0;if(r)r.hidden=i===g.children.length-1;
}
document.addEventListener('scroll',function(e){var g=e.target;if(g&&g.classList&&g.classList.contains('gal'))galSync(g);},true);
window.addEventListener('resize',function(){Array.prototype.forEach.call(document.querySelectorAll('.gal'),function(g){if(g._i)galGo(g,g._i,true);});});
function vDetail(b,isToday){
 var fav=!!store.fav[b.id],p=personOf(b),shuffled=isToday&&st.shuf,has3=!!M3[b.id],v3=st.v3&&has3;
 var left=isToday?'<button class="ico" style="left:14px" data-act="note" aria-label="Notiz schreiben">'+ic('note')+'</button>':'<button class="ico" style="left:14px" data-act="back" aria-label="Zurück">'+ic('back')+'</button>';
 var right=isToday?'<button class="ico" style="right:14px" data-act="shuffle" aria-label="Zufälliges Bauwerk">'+ic('shuffle')+'</button>':'<button class="ico" style="right:14px" data-act="note" aria-label="Notiz schreiben">'+ic('note')+'</button>';
 var lab=isToday&&!shuffled?'Heute':(isToday?'Zufall':b.styleLabel);
 var nArch=b.facts.filter(function(f){return f[0]==='Architekt';}).length,doneArch=false;
 var rows=b.facts.map(function(f){var cell=function(g){return g[2]?'<button data-act="go" data-id="a-'+g[2]+'">'+g[1]+'</button>':g[1];};
  if(f[0]==='Architekt'&&nArch>1){if(doneArch)return '';doneArch=true;return '<tr><th scope="row">Architekten</th><td class="arch">'+b.facts.filter(function(g){return g[0]==='Architekt';}).map(function(g){return '<span class="an">'+cell(g)+'</span>';}).join('')+'</td></tr>';}
  return '<tr><th scope="row">'+f[0]+'</th><td>'+((f[0]==='Ort'&&b.lat!=null)?'<button data-act="go" data-id="m-'+b.id+'">'+f[1]+'</button>':cell(f))+'</td></tr>';}).join('');
 var who=p?'<button class="pill" data-act="go" data-id="a-'+p.id+'">'+avatar(p)+p.name+'</button>':'<button class="pill" data-act="go" data-id="s-'+b.styles[0]+'" style="padding:12px 20px">'+b.styleLabel+'</button>';
 var vt=!has3?'':'<div class="vt" role="group" aria-label="Ansicht"><button data-act="view" data-id="img" class="'+(v3?'':'on')+'" aria-pressed="'+!v3+'">Bild</button><button data-act="view" data-id="3d" class="'+(v3?'on':'')+'" aria-pressed="'+v3+'">3D</button>'+(v3?'<button data-act="fs" aria-label="Vollbild" class="fsb">'+ic('expand')+'</button>':'')+'</div>';
 var glh=v3?'<div class="gl" aria-label="3D-Modell, zum Drehen ziehen"></div><span class="gh">'+hintText()+'</span><button class="fsx" data-act="fsoff" aria-label="Vollbild verlassen">'+ic('close')+'</button><span class="fsn">'+b.name+'</span>'+m3credit(M3[b.id]):'';
 return (v3&&st.full?'<div class="hsp"></div>':'')+'<div class="hero img tone-'+b.tone+(v3?' v3':'')+(v3&&st.full?' full':'')+'" data-b="'+b.id+'">'+(v3?img(b.id,'slice','Max'):gallery(b))+glh+(v3?'':credit(b))+left+right+vt+'</div>'+
 '<article class="dpanel"><div class="pills"><span class="pill clear" style="background:color-mix(in srgb,var(--ink) 16%,var(--bg));color:var(--ink);-webkit-backdrop-filter:none;backdrop-filter:none">'+lab+'</span><span class="sp"></span>'+
 '<button class="pill'+(fav?' on':'')+'" data-act="fav" data-id="'+b.id+'" aria-pressed="'+fav+'" aria-label="Favorit">'+ic('favoriten').replace('<svg ','<svg '+(fav?'style="fill:currentColor" ':''))+(fav?'Gemerkt':'Merken')+'</button>'+
 '<button class="circle" data-act="share" data-id="'+b.id+'" aria-label="Teilen">'+ic('share')+'</button></div>'+
 (isToday?'<p class="dday">'+(shuffled?'<button data-act="today">Zurück zum Bauwerk des Tages</button>':'<span>Bauwerk des Tages</span><span class="dd">'+dfmt.format(new Date())+'</span>')+'</p>':'')+'<h1 class="dtitle">'+b.name+'</h1><p class="dsub">'+b.kind+' • '+b.addr+'</p>'+
 '<div class="who">'+who+'<span class="yr">'+b.year+'</span></div><hr>'+
 '<div class="story">'+(b.fb?'<p class="lic fb">Dieser Text ist noch nicht in deiner Sprache verfügbar.</p>':'')+b.story.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+(b.textLicense?'<p class="lic">'+esc(b.textLicense)+'</p>':'')+'</div>'+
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
  h+='<details data-mk="'+key2+'"'+(st.more[key2]?' open':'')+'><summary>Weiterlesen</summary><div class="mb"><p>Die Texte sind eigene Darstellungen. Zum Nachlesen und Vertiefen:</p><ul class="src">'+b.read.map(function(s){return '<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[0])+'</a></li>';}).join('')+'</ul></div></details>'+(KONTAKT?'<a class="rep" href="'+esc(mailTo(b))+'">Fehler melden</a>':'');
 }
 return h+'</div>';
}
function vHeute(){return vDetail(st.shuf?byId(st.shuf):todayB(),true);}

var ERR=[['Antike','bis 500'],['Mittelalter','500–1400'],['Frühe Neuzeit','1400–1800'],['19. Jahrhundert','1800–1900'],['Moderne','1900–1990'],['Gegenwart','ab 1990']];
function GSN(){return 'e';}
function exGlobe(){
 var open=MS.ex==='open';if(!open){MS.z=1;MS.lat=20;}MS.sel=null;
 var leg=Object.keys(ERC).map(function(k){var on=MS.eras[k];return '<button class="lg'+(on?' on':'')+'" data-act="mapera" data-id="'+k+'" aria-pressed="'+(!!on)+'"><i style="background:'+ERC[k]+'"></i>'+k+'</button>';}).join('');
 return '<div class="exhold"><section class="exmap'+(open?'':' mini')+'" id="exmap" data-gs="'+GSN()+'">'+
  '<div class="mapw"><canvas id="mapc" role="img" aria-label="Weltkarte mit Bauwerken"></canvas>'+
  '<button class="exover" data-act="exopen" aria-label="Globus öffnen"></button></div>'+
  '<div class="exui"><button class="exx" data-act="exclose" aria-label="Schließen">×</button>'+
  '<div class="seg mapseg" role="group"><button data-act="mapmode" data-id="globe" class="'+(MS.mode==='globe'?'on':'')+'" aria-pressed="'+(MS.mode==='globe')+'">Globus</button><button data-act="mapmode" data-id="flat" class="'+(MS.mode==='flat'?'on':'')+'" aria-pressed="'+(MS.mode==='flat')+'">Karte</button></div>'+
  '<div class="mapz"><button data-act="mz" data-id="in" aria-label="Vergrößern">+</button><button data-act="mz" data-id="out" aria-label="Verkleinern">−</button><button data-act="mz" data-id="home" aria-label="Ansicht zurücksetzen">⌂</button></div>'+
  '<div class="exbot"><div id="mapcard"></div><div class="mapleg">'+leg+'</div></div></div></section></div>';
}
function exTime(){
 var L=B.slice().sort(function(a,b){return (a.yn||0)-(b.yn||0);}),h='',cur='';
 L.forEach(function(b){
  var e=eraOf(b.yn||0);
  if(e!==cur){cur=e;var r='';ERR.forEach(function(x){if(x[0]===e)r=x[1];});h+='<button class="erad" data-act="go" data-id="l-zeitstrahl" style="--c:'+ERC[e]+'"><b>'+e+'</b><i>'+r+'</i></button>';}
  h+='<button class="tlc" data-act="go" data-id="b-'+b.id+'" style="--c:'+ERC[e]+'"><span class="y">'+b.year+'</span><span class="im">'+pic(b,'meet','Mid')+'</span><span class="n">'+b.name+'</span></button>';
 });
 return sec('Zeitreise',1,'l-zeitstrahl','Zeitstrahl')+'<div class="rail tlr">'+h+'</div>';
}
function exTerm(){
 var n=Math.floor(Date.now()/864e5),g=GL[((n%GL.length)+GL.length)%GL.length];
 return sec('Begriff des Tages',1,'l-glossar','Glossar')+
  '<div class="botd"><button class="botd-c" data-act="term" data-id="'+esc(g.k)+'"><span class="k">'+g.k+'</span><span class="d">'+g.d+'</span><span class="m">Mehr ›</span></button>'+
  '<div class="rail botd-r">'+GL.map(function(x){return '<button class="chip" data-act="term" data-id="'+esc(x.k)+'">'+x.k+'</button>';}).join('')+'</div></div>';
}
function vErkunden(){
 var car=COLL.map(function(c){var b=byId(c.cover);return '<button class="big" data-act="go" data-id="c-'+c.id+'" aria-label="'+c.name+'"><span class="img tone-'+c.tone+'" style="position:absolute;inset:0;border-radius:22px">'+img(b.id,'meet','Mid')+'</span><span class="shade" style="border-radius:22px"></span><span class="tx"><span class="tag">Sammlung</span><h2>'+c.name+'</h2></span></button>';}).join('');
 return '<h1 class="h1">Entdecken</h1>'+exGlobe()+'<div class="car" id="car">'+car+'</div><div class="dots" id="dots">'+COLL.map(function(c,i){return '<i class="'+(i===0?'on':'')+'"></i>';}).join('')+'</div>'+
 exTime()+exTerm()+
 sec('Bauwerke',1,'l-bauwerke')+'<div class="rail">'+B.map(function(b){return pcard(b);}).join('')+'</div>'+
 sec('Stile',1,'l-stile')+'<div class="rail">'+ST.map(function(s){var n=B.filter(function(b){return b.styles.indexOf(s.k)>=0;});return '<button class="pc sq" data-act="go" data-id="s-'+s.k+'">'+pic(n[0],'meet','Max')+'<span class="shade"></span><span class="t">'+s.k+'</span></button>';}).join('')+'</div>'+
 sec('Archiv',1,'l-archiv')+'<div class="rail">'+[0,1,2,3,4,5,6].filter(function(k){return k<archN();}).map(function(k){var d=dayOf(k);return pcard(d.b);}).join('')+'</div>';
}
var TILES=[['Karte','l-karte','burj-khalifa'],['Zeitstrahl','l-zeitstrahl','kolosseum'],['Glossar','l-glossar','kathedrale-chartres'],['Bauwerke','l-bauwerke','parthenon'],['Architekten','l-architekten','sagrada-familia'],['Stile','l-stile','notre-dame-paris'],['Welterbe','c-welterbe','taj-mahal'],['Archiv','l-archiv','eiffelturm'],['Sammlungen','l-sammlungen','petersdom']];
function searchRes(q){
 q=q.trim().toLowerCase();var h='';
 var bl=B.filter(function(b){return (b.name+' '+trs(b.name)+' '+trs(b.kind)+' '+trs(b.styleLabel)+' '+trs(b.addr)+' '+b.kind+' '+b.styleLabel+' '+b.year+' '+b.addr+' '+b.teaser+' '+b.story.join(' ')+' '+b.facts.map(function(f){return f[1];}).join(' ')).toLowerCase().indexOf(q)>=0;});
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
/* Öffentliche Adresse für Fehlermeldungen. Solange sie leer ist, sind „Fehler melden“ und der Link am Bauwerk ausgeblendet. */
var KONTAKT='';
function mailTo(b){
 var su='Baukunst: '+(b?'Fehler bei '+b.name:'Fehler oder Frage');
 var bo=(b?'Bauwerk: '+b.name+'\n':'')+'Was stimmt nicht?\n\n\nQuelle oder Hinweis (falls vorhanden):\n\n\nApp-Version '+APP_VERSION;
 return 'mailto:'+KONTAKT+'?subject='+encodeURIComponent(su)+'&body='+encodeURIComponent(bo);
}
function cnt(n,one,many){return n+' '+trs(n===1?one:many);}
function dataInfo(){return [cnt(keys(store.fav).length,'Favorit','Favoriten'),cnt(Object.keys(store.boards).length,'Pinnwand','Pinnwände'),cnt(keys(store.notes).length,'Notiz','Notizen')].join(' · ');}
function vEinst(){
 function seg(name,items,cur){return '<div class="seg" role="group">'+items.map(function(i){return '<button class="'+(cur===i[0]?'on':'')+'" data-act="pref" data-k="'+name+'" data-id="'+i[0]+'" aria-pressed="'+(cur===i[0])+'"'+(i[2]?' aria-label="'+i[2]+'"':'')+'>'+i[1]+'</button>';}).join('')+'</div>';}
 function sec(t,h){return '<h2 class="nl seth">'+t+'</h2><div class="setg">'+h+'</div>';}
 function nav(t,sub,act){return '<button class="sr snav" '+act+'><span>'+t+(sub?'<small class="ver">'+sub+'</small>':'')+'</span>'+ic('back')+'</button>';}
 setTimeout(photoInfo,0);
 return '<h1 class="h1">Einstellungen</h1><div class="set">'+
 sec('Darstellung',
  '<div class="sr lng"><span>Textgröße</span>'+seg('text',[['small','<i style="font-size:15px">A</i>','Klein'],['std','<i style="font-size:19px">A</i>','Standard'],['large','<i style="font-size:23px">A</i>','Groß'],['xl','<i style="font-size:28px">A</i>','Sehr groß']],({small:1,large:1,xl:1})[store.text]?store.text:'std')+'<p class="txtp">So groß erscheinen die Texte zu den Bauwerken.</p></div>'+
  '<div class="sr lng"><span>Hell oder dunkel</span>'+seg('theme',[['light','Hell'],['dark','Dunkel'],['system','System']],store.theme)+'</div>'+
  '<div class="sr lng"><span>Sprache</span>'+seg('lang',[['de','Deutsch'],['en','English'],['es','Español'],['fr','Français']],LANG)+'</div>')+
 sec('Offline und Speicher',
  '<div class="sr"><span>Fotos offline<small class="ver" id="offinfo">Texte und Karte sind offline verfügbar</small></span><button class="chip" data-act="offask">Fotos laden</button></div>'+
  '<div class="sr" id="delph" hidden><span>Speicher freigeben<small class="ver">Fotos laden später bei Bedarf neu</small></span><button class="chip" data-act="delphotos">Fotos löschen</button></div>')+
 sec('Meine Daten',
  '<div class="sr"><span>Auf diesem Gerät<small class="ver">'+dataInfo()+'</small></span><button class="chip" data-act="delask">Löschen</button></div>')+
 sec('Hilfe',
  (KONTAKT?'<a class="sr snav" href="'+esc(mailTo(null))+'"><span>Fehler melden<small class="ver">Falsches Foto, falsche Angabe oder eine Frage</small></span>'+ic('back')+'</a>':'')+
  nav('App auf den Home-Bildschirm','Anleitung für iPhone, iPad und Android','data-act="go" data-id="l-installieren"')+
  nav('App weiterempfehlen','','data-act="shareapp"'))+
 sec('Über Baukunst',
  nav('Was ist neu','','data-act="go" data-id="l-neu"')+
  nav('Über die App','Inhalte, Karten und Daten','data-act="go" data-id="l-ueber"')+
  nav('Lizenzen und Quellen','Fotos, 3D-Modelle, Karten, Schriften','data-act="go" data-id="l-lizenzen"')+
  '<div class="sr"><span>Version<small class="ver" id="verinfo">'+APP_VERSION+'</small></span><button class="chip" data-act="upd">Nach Updates suchen</button></div>')+
 '</div>';
}
function vUeber(){return backBar()+'<h1 class="h1 sm">Über die App</h1><div class="set">'+'<p class="about"><b>Baukunst</b> zeigt bekannte Bauwerke aus aller Welt. Fotos, Jahreszahlen, Architekten und Stile stammen aus Wikidata und Wikimedia Commons, die Beschreibungen sind eigene Texte nach den unter „Weiterlesen“ genannten Quellen. Jedes Foto trägt Urheber und Lizenz. Die 3D-Modelle stammen von Nutzern der Plattform Sketchfab und werden von dort geladen. Urheber und Lizenz stehen am Modell. Favoriten, Pinnwände und Notizen werden nur in diesem Browser gespeichert.</p>'+'<p class="about">Karten: Straßenkarte von OpenFreeMap mit Daten der OpenStreetMap-Mitwirkenden (ODbL) und OpenMapTiles, Darstellung mit MapLibre GL JS. Der einfache Globus nutzt Natural-Earth-Daten (gemeinfrei). Die Karte braucht eine Internetverbindung; ohne sie zeigt die App den einfachen Globus. Alle Lizenzen und Quellen findest du unter „Lizenzen und Quellen“.</p>'+'</div>';}
/* Kurzfassung für Nutzer. Ausführlich: CHANGELOG.md */
var NEU=[
 ['0.13.0',['Karte erscheint sofort im neuen Design','Wischen, Zurückgehen und Fenster folgen dem Finger','Fotos wachsen aus der Seite ins Vollbild','Schriftgröße des Geräts wird übernommen']],
 ['0.12.0',['Einstellungen neu geordnet','Vier Textgrößen mit Vorschau','Gespeicherte Fotos und eigene Daten lassen sich löschen','Eigenes Symbol für den Home-Bildschirm']],
 ['0.11.0',['Bis zu fünf Fotos je Bauwerk zum Wischen','Texte zu allen Architekten']],
 ['0.10.0',['Jeden Tag ein Bauwerk, 100 Tage ohne Wiederholung']]
];
function vNeu(){return backBar()+'<h1 class="h1 sm">Was ist neu</h1><div class="set">'+NEU.map(function(n){return '<h2 class="nl seth">Version '+n[0]+'</h2><ul class="neu">'+n[1].map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul>';}).join('')+'</div>';}
function vInstall(){
 function ol(a){return '<ol class="neu">'+a.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ol>';}
 var me=keys(store.fav).length+Object.keys(store.boards).length+keys(store.notes).length;
 return backBar()+'<h1 class="h1 sm">App auf den Home-Bildschirm</h1><div class="set"><p class="about">Baukunst öffnet sich dann wie eine normale App, ohne Browserleiste.</p>'+
 '<h2 class="nl seth">iPhone und iPad</h2>'+ol(['Öffne Baukunst in Safari.','Tippe auf „Teilen“.','Wähle „Zum Home-Bildschirm“.','Tippe auf „Hinzufügen“.'])+
 '<h2 class="nl seth">Android</h2>'+ol(['Öffne Baukunst in Chrome.','Tippe oben rechts auf das Menü mit den drei Punkten.','Wähle „Zum Startbildschirm hinzufügen“ oder „App installieren“.'])+
 '<aside class="fun"><b>Gut zu wissen</b><p>Auf dem iPhone speichert die App auf dem Home-Bildschirm getrennt von Safari. Favoriten, Pinnwände und Notizen aus Safari erscheinen dort nicht.</p></aside></div>';
}

/* Unterseiten */
function listPage(title,body,extra){return backBar()+'<h1 class="h1 sm">'+title+'</h1>'+(extra||'')+body;}
function bGrid(l,emptyTxt){return l.length?l.map(function(b){return rowB(b);}).join(''):empty(emptyTxt);}
function vList(k){
 if(k==='bauwerke'){return listPage('Bauwerke',B.map(function(b){return rowB(b);}).join(''));}
 if(k==='architekten'){return listPage('Architekten',P.map(rowP).join(''),'<p class="cap" style="margin:-6px 16px 10px">Architekten, Bauherren und Künstler, die in den Quellen genannt werden.</p>');}
 if(k==='stile'){return listPage('Stile',ST.map(function(s){var n=B.filter(function(b){return b.styles.indexOf(s.k)>=0;});return '<button class="row" data-act="go" data-id="s-'+s.k+'"><span class="img tone-'+n[0].tone+'">'+img(n[0].id,'meet','Max')+'</span><span><b>'+s.k+'</b><span class="s">'+n.length+(n.length===1?' Bauwerk':' Bauwerke')+'</span></span></button>';}).join(''));}
 if(k==='archiv'){var h='';for(var i=0,an=archN();i<an;i++){var d=dayOf(i);h+=rowB(d.b,(i===0?'Heute':dfmt.format(d.date)));}return listPage('Archiv',h,'<p class="cap" style="margin:-6px 16px 10px">Jeden Tag ein Bauwerk. Hier findest du die vergangenen Tage.</p>');}
 if(k==='sammlungen'){return listPage('Sammlungen',COLL.map(function(c){return '<button class="row" data-act="go" data-id="c-'+c.id+'"><span class="img tone-'+c.tone+'">'+img(c.cover,'meet','Max')+'</span><span><b>'+c.name+'</b><span class="s">'+c.b.length+' Bauwerke</span></span></button>';}).join(''));}
 if(k==='karte'){MS.sel=null;return vMap(null);}
 if(k==='zeitstrahl'){return vTimeline();}
 if(k==='glossar'){return vGloss();}
 if(k==='lizenzen'){return vLic();}
 if(k==='neu'){return vNeu();}
 if(k==='ueber'){return vUeber();}
 if(k==='installieren'){return vInstall();}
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
 var f=p.info,wb=p.b.map(byId).filter(Boolean),cv=null;wb.forEach(function(b){if(!cv&&b.photo)cv=b;});
 var pc=p.imgInfo?'<p class="lic" style="margin:0 16px 8px">Porträt: <a href="'+esc(p.imgInfo.page)+'" target="_blank" rel="noopener">'+esc(p.imgInfo.author||'unbekannt')+(p.imgInfo.license?', '+esc(p.imgInfo.license):'')+'</a> über Wikimedia Commons.</p>':'<p class="cap" style="margin:0 16px 8px;font-size:14px">Gezeichnetes Symbolbild, kein echtes Porträt.</p>';
 return (cv?'<div class="hero phero img tone-'+cv.tone+'">'+img(cv.id,'slice','Max')+credit(cv)+'<button class="ico" style="left:14px" data-act="back" aria-label="Zurück">'+ic('back')+'</button></div>':backBar())+
 '<div class="pav'+(cv?' up':'')+'">'+avatar(p,'width:132px;height:132px')+'</div><h1 class="h1 sm" style="padding-top:14px;padding-bottom:6px">'+esc(p.name)+'</h1><p class="cap" style="margin:0 16px 4px">'+esc(p.role)+'</p><p class="cap" style="margin:0 16px 14px;font-size:15px">'+esc(p.years||'Lebensdaten nicht überliefert oder nicht geprüft')+'</p>'+
 (f?'<div class="story pstory">'+(LANG!=='de'?'<p class="lic fb">Dieser Text ist noch nicht in deiner Sprache verfügbar.</p>':'')+f.text.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'</div>'+(f.fun?'<aside class="fun pfun"><b>Wusstest du?</b><p>'+esc(f.fun)+'</p></aside>':''):'<p style="margin:0 16px 8px;font-size:18px;line-height:1.55">'+esc(p.bio)+'</p>')+
 seclabel('Bauwerke')+wb.map(function(b){return rowB(b);}).join('')+
 (f&&f.src.length?'<div style="margin:22px 16px 0"><h3 class="nl">Quellen</h3><ul class="src">'+f.src.map(function(q){return '<li><a href="'+esc(q[1])+'" target="_blank" rel="noopener">'+esc(q[0])+'</a></li>';}).join('')+'</ul></div>':'')+pc;
}
function vBoard(name){
 var l=store.boards[name];if(!l)return null;
 var bs=l.map(byId).filter(Boolean);
 return listPage(esc(name),bGrid(bs,'Noch leer. Füge Bauwerke über „Zur Pinnwand“ hinzu.')+'<button class="del" data-act="delboard" data-id="'+esc(name)+'">Pinnwand löschen</button>');
}

/* Entscheidungen dunkeln ab und schieben den Hintergrund zurück; das Glossar schwebt nur, die Seite bleibt bedienbar */
function modal(){return !!st.sheet&&st.sheet.t!=='term';}
var SH={el:null,mod:false,s:null};
function shH(){return SH.el?SH.el.offsetHeight+(SH.mod?0:appH()-SH.el.offsetTop-SH.el.offsetHeight)+24:1;}
SH.s=new Spring(function(y){
 if(!SH.el)return;var q=clamp(1-y/SH.h,0,1),t=$('#tabs'),sc=$('#sheetwrap .scrim');
 SH.el.style.transform='translate3d(0,'+y+'px,0)';
 if(!SH.mod)return;
 if(sc)sc.style.opacity=q.toFixed(3);
 if(RM())return;
 VW.style.scale=t.style.scale=String(1-0.05*q);t.style.transformOrigin='50% '+(-(appH()/2-t.offsetHeight))+'px';VW.style.borderRadius=(24*q)+'px';
});
function shGone(){
 SH.el=null;$('#sheetwrap').innerHTML='';$('#app').classList.remove('modal');
 [VW,$('#tabs')].forEach(function(e){e.style.scale='';e.style.transformOrigin='';e.style.borderRadius='';});
}
function sheetBody(sh){
 var names=Object.keys(store.boards),body='',cl='<button class="del shx" data-act="closesheet">Schließen</button>';
 if(sh.t==='term'){var g=glById(sh.id);return {l:'Glossar',h:cl+'<h3>'+(g?g.k:'')+'</h3><p style="margin:0 0 14px;line-height:1.5">'+(g?g.d:'')+'</p><button class="btn" data-act="go" data-id="l-glossar">Zum Glossar</button>'};}
 if(sh.t==='offask'||sh.t==='delask'){
  var q=sh.t==='offask'?{h:'Fotos offline laden',p:'Am besten im WLAN. Die Porträts der Architekten sind immer dabei. Du kannst alles später wieder löschen.',b:'<button class="btn" data-act="offline" data-id="1">Ein Foto je Bauwerk ('+photoUrls(1).length+')</button><button class="btn btn2" data-act="offline" data-id="all">Alle Fotos ('+photoUrls().length+')</button>'}:
   {h:'Deine Daten löschen?',p:'Favoriten, Pinnwände, Notizen, „Vor Ort gesehen“ und „Möchte ich sehen“ werden auf diesem Gerät gelöscht. Das lässt sich nicht rückgängig machen. Textgröße, Farben und Sprache bleiben.',b:'<button class="btn" data-act="deldata">Endgültig löschen</button><button class="btn btn2" data-act="closesheet">Abbrechen</button>'};
  return {l:q.h,h:'<h3>'+q.h+'</h3><p style="margin:0 0 18px;line-height:1.5">'+q.p+'</p><div class="shb">'+q.b+'</div>'};}
 if(sh.t==='add'){
  body='<h3>Zur Pinnwand</h3>'+(names.length?names.map(function(k){var on=store.boards[k].indexOf(sh.id)>=0;return '<button class="srow'+(on?' on':'')+'" data-act="toggleboard" data-id="'+sh.id+'" data-board="'+esc(k)+'" aria-pressed="'+on+'"><span>'+esc(k)+'</span><span class="ck">'+(on?'✓':'')+'</span></button>';}).join(''):'<p style="margin:0;color:var(--muted)">Du hast noch keine Pinnwand. Lege hier die erste an.</p>');
 }else{body='<h3>Neue Pinnwand</h3>';}
 return {l:'Pinnwand',h:cl+body+
  '<form class="nbform" id="nbform"><input id="nb" type="text" maxlength="40" placeholder="Name, z. B. Backsteingotik" aria-label="Name der neuen Pinnwand"><button class="btn" type="submit">Anlegen</button></form>'};
}
function renderSheet(v){
 var w=$('#sheetwrap'),sh=st.sheet;
 if(!sh){
  if(!SH.el)return;
  w.classList.add('out');SH.h=shH();
  if(RM()){w.classList.add('fade');var e0=SH.el;setTimeout(function(){if(SH.el===e0&&!st.sheet){w.classList.remove('fade','out');shGone();}},170);return;}
  SH.s.to(SH.h,{v:v||(SH.s.on?SH.s.v:0),d:1,r:0.3,done:function(){w.classList.remove('out');shGone();}});return;
 }
 var c=sheetBody(sh),mod=modal(),fresh=!SH.el||SH.mod!==mod;
 if(fresh){
  if(SH.el)shGone();
  w.innerHTML=(mod?'<div class="scrim" data-act="closesheet"></div>':'')+'<div class="sheet'+(mod?'':' card')+'" role="dialog"'+(mod?' aria-modal="true"':'')+'><div class="grab" aria-hidden="true"></div><div class="shi"></div></div>';
  SH.el=w.querySelector('.sheet');SH.mod=mod;$('#app').classList.toggle('modal',mod);
 }
 w.classList.remove('out','fade');
 var inn=SH.el.querySelector('.shi'),y=inn.scrollTop;inn.innerHTML=c.h;SH.el.setAttribute('aria-label',trs(c.l));trNode(inn);inn.scrollTop=fresh?0:y;
 SH.el.classList.toggle('fit',inn.scrollHeight<=inn.clientHeight+1);SH.h=shH();
 if(fresh){SH.s.halt();SH.s.v=0;SH.s.x=RM()?0:SH.h;SH.s.f(SH.s.x);if(RM()){w.classList.add('fade');void w.offsetWidth;w.classList.remove('fade');}}
 if(fresh||SH.s.t!==0)SH.s.to(0,{d:1,r:0.3});
}
/* Sheet ziehen: 1:1 ab der Stelle, an der man es anfasst */
(function(){
 var w=$('#sheetwrap'),on=false,go=false,y0=0,base=0,id=-1,tr=null;
 w.addEventListener('pointerdown',function(e){
  on=false;if(!e.isPrimary||!SH.el||!e.target.closest)return;
  var g=e.target.closest('.grab');if(!g&&!(e.target.closest('.sheet.fit')&&!e.target.closest('input')))return;
  on=true;go=!!g;id=e.pointerId;y0=e.clientY;tr=new Track();tr.add(y0);base=0;
  if(SH.s.on){SH.s.halt();go=true;}base=SH.s.x<0?unrubber(SH.s.x,260):SH.s.x;
  if(go){try{SH.el.setPointerCapture(id);}catch(x){}}
 });
 w.addEventListener('pointermove',function(e){
  if(!on||e.pointerId!==id)return;tr.add(e.clientY);
  if(!go){if(Math.abs(e.clientY-y0)<7)return;go=true;y0=e.clientY;pressOff();try{SH.el.setPointerCapture(id);}catch(x){}}
  var y=base+e.clientY-y0;SH.s.x=y<0?rubber(y,260):y;SH.s.v=0;SH.s.f(SH.s.x);
 });
 function end(e,cancel){
  if(!on||e.pointerId!==id)return;on=false;if(!go)return;
  if(Math.abs(e.clientY-y0)>6)NOCLICK=performance.now();
  var v=cancel?0:tr.vel();SH.h=shH();
  if(!cancel&&nearest(project(SH.s.x,v),[0,SH.h])){hap('snap');st.sheet=null;SH.s.v=v;renderSheet(v);}
  else SH.s.to(0,{v:v,d:0.8,r:0.3});
 }
 w.addEventListener('pointerup',function(e){end(e,false);});w.addEventListener('pointercancel',function(e){end(e,true);});
})();
function parse(r){if(TABS.indexOf(r)>=0)return {k:r};var i=r.indexOf('-');if(i<0)return {k:'heute'};var a=r.slice(i+1);try{a=decodeURIComponent(a);}catch(e){}return {k:r.slice(0,i),a:a};}
function html(r){
 var p=parse(r),h=null;
 if(p.k==='heute')h=vHeute();else if(p.k==='erkunden')h=vErkunden();else if(p.k==='suche')h=vSuche();else if(p.k==='favoriten')h=vFavoriten();else if(p.k==='einstellungen')h=vEinst();
 else if(p.k==='b'){var b=byId(p.a);if(b)h=vDetail(b,false);}
 else if(p.k==='m')h=vMap(p.a);else if(p.k==='l')h=vList(p.a);else if(p.k==='c')h=vColl(p.a);else if(p.k==='s')h=vStyle(p.a);else if(p.k==='a')h=vPerson(p.a);else if(p.k==='pw')h=vBoard(p.a);
 return h;
}
function renderTabs(){var _t=renderTabs0();trNode($('#tabs'));return _t;}
function renderTabs0(){
 $('#tabs').innerHTML=TABS.map(function(t){return '<button data-act="tab" data-id="'+t+'" class="'+(st.tab===t?'on':'')+'"'+(st.tab===t?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+I[t]+'</svg>'+TABLBL[t]+'</button>';}).join('');
}
function render(reset){
 if(reset){MS.ex='mini';MS.mode='globe';}
 var v=$('#view'),sv=v.scrollTop,h=html(st.route),og=reset?null:v.querySelector('.hero .gal'),oi=og?galIdx(og):0;
 if(h===null){st.route=st.tab;h=html(st.tab);}
 pvDrop();v.innerHTML=h;renderTabs();renderSheet();updateEdge();linkTermsAll();trNode(v);v.scrollTop=reset?0:sv;if(oi&&(og=v.querySelector('.hero .gal'))){galGo(og,oi,true);galSync(og);}after3D();afterMap();
}
function show(r,keep){
 st.v3=false;st.more={};if(dayNum(new Date())!==DAYN){DAYN=dayNum(new Date());st.shuf=null;}
 if(TABS.indexOf(r)>=0){st.tab=r;st.hist=[];}
 else if(keep!==true&&st.route&&st.route!==r){st.hist.push(st.route);}
 st.route=r;st.sheet=null;st.full=false;render(true);
}
/* Neuer Tag: auch eine offen gebliebene App zeigt das neue Bauwerk, ohne beim Lesen oder Schreiben zu stören */
var DAYN=dayNum(new Date());
function newDay(back){
 var n=dayNum(new Date());if(n===DAYN)return;
 var ae=document.activeElement,busy=ae&&/TEXTAREA|INPUT/.test(ae.tagName);
 if(st.route==='heute'&&(st.sheet||st.full||st.pv||busy||(!back&&$('#view').scrollTop>200)))return;
 DAYN=n;st.shuf=null;if(st.route==='heute'){st.v3=false;st.more={};render(true);}
}
document.addEventListener('visibilitychange',function(){if(!document.hidden){applyPrefs();newDay(true);}});
window.addEventListener('pageshow',function(){newDay(true);});
setInterval(function(){if(!document.hidden)newDay(false);},30000);
function go(r){
 function f(){show(r);try{location.hash=r;}catch(e){}}
 if(r===st.route){if(st.sheet){st.sheet=null;renderSheet();}return;}
 if(TABS.indexOf(r)>=0){if(r===st.tab){st.hist=[];navPop(f);}else{navClear();f();}return;}
 st.sc[st.route]=VW.scrollTop;navPush(f);
}
function backTo(){return st.hist[st.hist.length-1]||st.tab;}
function backNow(){st.v3=false;st.more={};var r=st.hist.pop()||st.tab;st.route=r;st.sheet=null;st.full=false;render(true);VW.scrollTop=st.sc[r]||0;try{location.hash=r;}catch(e){}}
function back(){navPop(backNow);}
document.addEventListener('toggle',function(e){var d=e.target;if(d&&d.tagName==='DETAILS'&&d.dataset.mk){if(d.open)st.more[d.dataset.mk]=true;else delete st.more[d.dataset.mk];}},true);
function applyUpdate(v){try{var u=location.pathname+'?u='+encodeURIComponent(v||String(Date.now()))+location.hash;location.replace(u);}catch(e){location.reload();}}
function showUpdateBar(v){
 var old=document.getElementById('updbar');if(old)old.remove();
 var d=document.createElement('div');d.id='updbar';d.className='updbar';d.setAttribute('role','status');
 d.innerHTML='<span>Neue Version '+esc(v)+' verfügbar</span><button data-act="reloadnew" data-v="'+esc(v)+'">Neu laden</button>';trNode(d);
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
var tt;function toast(m){var t=$('#toast');m=trs(m);t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show');},1900);}
function share(id){
 var b=byId(id),txt=b.name+' ('+b.year+'): '+b.teaser+' Aus der App Baukunst.';
 if(navigator.share){navigator.share({title:b.name,text:txt}).catch(function(){});return;}
 try{navigator.clipboard.writeText(txt).then(function(){toast('Text kopiert');},function(){toast('Teilen ist hier nicht möglich');});}catch(e){toast('Teilen ist hier nicht möglich');}
}
function shareApp(){
 var u=location.origin+location.pathname,no=function(){toast('Teilen ist hier nicht möglich');};
 if(navigator.share){navigator.share({title:'Baukunst',text:trs('Jeden Tag ein Bauwerk entdecken'),url:u}).catch(function(){});return;}
 try{navigator.clipboard.writeText(u).then(function(){toast('Link kopiert');},no);}catch(e){no();}
}
function toggle(map,id,msg){if(store[map][id]){delete store[map][id];}else{store[map][id]=true;hap('ok');if(msg)toast(msg);}save();render(false);}

document.addEventListener('click',function(e){
 var hh=e.target.closest&&e.target.closest('.hero[data-b]');
 if(hh&&!hh.classList.contains('v3')&&!e.target.closest('[data-act],a,button')){pvOpen();return;}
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
 else if(a==='gal'){var gg=el.parentNode.querySelector('.gal');if(gg)galGo(gg,galIdx(gg)+(+el.dataset.id));}
 else if(a==='today'){st.shuf=null;render(true);}
 else if(a==='shuffle'){var cur=st.shuf||todayB().id,o=B.filter(function(b){return b.id!==cur;});st.shuf=o[Math.floor(Math.random()*o.length)].id;render(true);}
 else if(a==='note'){var n=$('#note');if(n){n.scrollIntoView({block:'center'});n.focus();}}
 else if(a==='addboard'){st.sheet={t:'add',id:id};renderSheet();}
 else if(a==='new'){st.sheet={t:'new'};renderSheet();var nb=$('#nb');if(nb)nb.focus({preventScroll:true});}
 else if(a==='closesheet'){st.sheet=null;renderSheet();}
 else if(a==='toggleboard'){var k=el.dataset.board,l=store.boards[k]||[],i=l.indexOf(id);if(i>=0){l.splice(i,1);}else{l.push(id);}store.boards[k]=l;save();hap('snap');renderSheet();}
 else if(a==='delboard'){delete store.boards[id];save();toast('Pinnwand gelöscht');back();}
 else if(a==='pref'){if(store[el.dataset.k]!==id)hap('snap');store[el.dataset.k]=id;save();if(el.dataset.k==='lang'){location.reload();return;}applyPrefs();render(false);}
 else if(a==='offask'){if(offBusy){toast('Fotos werden gerade geladen');}else{st.sheet={t:'offask'};renderSheet();}}
 else if(a==='offline'){st.sheet=null;renderSheet();offlineLoad(id==='1'?1:0);}
 else if(a==='delphotos'){if(offBusy){toast('Fotos werden gerade geladen');}else{caches.delete('baukunst-img').then(function(){toast('Fotos gelöscht');photoInfo();}).catch(function(){});}}
 else if(a==='delask'){st.sheet={t:'delask'};renderSheet();}
 else if(a==='deldata'){store.fav={};store.seen={};store.want={};store.boards={};store.notes={};save();st.sheet=null;render(false);hap('ok');toast('Deine Daten sind gelöscht');}
 else if(a==='shareapp'){shareApp();}
 else if(a==='mapmode'){MS.mode=id;if(GEO.map){geoMode(id);geoSyncSeg();}else if($('#exmap')){Array.prototype.forEach.call(document.querySelectorAll('#exmap .mapseg button'),function(x){var on=x.getAttribute('data-id')===id;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});if(MS.redraw)MS.redraw();}else{render(false);}}
 else if(a==='gscycle'){var o=['a','b','c'],n=o[(o.indexOf(store.gs||'a')+1)%3];store.gs=n;save();var ex2=$('#exmap');if(ex2)ex2.setAttribute('data-gs',n);if(MS.redraw)MS.redraw();}
 else if(a==='exopen'||a==='exclose'){exSet(a==='exopen');}
 else if(a==='mz'){if(GEO.map){geoZoom(id);}else if(MS.zoomBy){MS.zoomBy(id==='home'?'home':(id==='in'?1.7:1/1.7));}}
 else if(a==='mapera'){if(MS.eras[id]){delete MS.eras[id];}else{MS.eras[id]=true;}if(GEO.map){Array.prototype.forEach.call(document.querySelectorAll('.mapleg .lg'),function(x){var on=!!MS.eras[x.getAttribute('data-id')];x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});geoEras();}else{render(false);}}
 else if(a==='tl'){var te=document.getElementById('tl-'+id);if(te){$('#view').scrollTop=te.offsetTop-70;}}
 else if(a==='term'){st.sheet={t:'term',id:id};renderSheet();}
});
document.addEventListener('input',function(e){
 var t=e.target;
 if(t.id==='q'){st.q=t.value;$('#sres').innerHTML=sresInner();trNode($('#sres'));}
 else if(t.id==='note'){if(t.value.trim()){store.notes[t.dataset.id]=t.value;}else{delete store.notes[t.dataset.id];}save();}
});
document.addEventListener('submit',function(e){
 if(e.target.id!=='nbform')return;e.preventDefault();
 var v=$('#nb').value.trim();if(!v)return;
 if(!store.boards[v]){store.boards[v]=[];}
 var sh=st.sheet;if(sh&&sh.t==='add'&&store.boards[v].indexOf(sh.id)<0){store.boards[v].push(sh.id);}
 save();st.sheet=null;render(false);hap('ok');toast('Pinnwand „'+v+'“ angelegt');
});
document.addEventListener('scroll',function(e){
 var c=e.target;if(!c||c.id!=='car')return;
 var i=Math.round(c.scrollLeft/(c.firstElementChild.getBoundingClientRect().width+10));
 var d=document.querySelectorAll('#dots i');for(var k=0;k<d.length;k++){d[k].classList.toggle('on',k===i);}
},true);
document.addEventListener('keydown',function(e){if(st.pv&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){var kg=$('#pv .gal');if(kg){e.preventDefault();galGo(kg,galIdx(kg)+(e.key==='ArrowRight'?1:-1));}return;}
 if(e.key==='Escape'){if(st.pv){pvClose(0);}else if(st.full){setFull(false);}else if(st.sheet){st.sheet=null;renderSheet();}}});
window.addEventListener('hashchange',function(){var h=location.hash.slice(1);if(h&&h!==st.route){navClear();show(h,true);}});
/* ---------- Foto-Vollbild: das Bild wächst aus der Seite heraus und kehrt dorthin zurück ----------
   q = 0 (in der Seite) bis 1 (Vollbild), ty = Verschiebung durch den Finger */
var PV={el:null,g:null,ty:0};
function pvGeo(){
 var hero=$('.hero[data-b]'),A=$('#app').getBoundingClientRect(),H,d=PV.el;if(!hero||!d)return;
 H=hero.getBoundingClientRect();
 var gal=d.querySelector('.gal'),im=gal?gal.children[galIdx(gal)].querySelector('img'):d.querySelector('img'),W=A.width,HH=A.height,nw=im&&im.naturalWidth>1?im.naturalWidth:3,nh=im&&im.naturalWidth>1?im.naturalHeight:2,k=Math.min(W/nw,HH/nh,im&&im.naturalWidth>1?1:1e9),iw=nw*k,ih=nh*k;
 var sc=Math.max(H.width/iw,H.height/ih);
 PV.g={dy:(H.top+H.height/2)-(A.top+HH/2),sc:sc,cx:Math.max(0,W/2-H.width/2/sc),cy:Math.max(0,HH/2-H.height/2/sc),r:28/sc,H:HH};
}
function pvPaint(){
 var d=PV.el,g=PV.g,q,p,ty,wr;if(!d||!g)return;q=PV.q.x;p=clamp(q,0,1);ty=PV.t.x;wr=d.querySelector('.pvw');
 wr.style.transform='translate3d(0,'+((1-q)*g.dy+ty)+'px,0) scale('+(g.sc+(1-g.sc)*p)+')';
 wr.style.clipPath=p<1?'inset('+(1-p)*g.cy+'px '+(1-p)*g.cx+'px round '+(1-p)*g.r+'px)':'none';
 d.style.setProperty('--bgo',(p*(1-Math.min(0.7,Math.abs(ty)/g.H*1.4))).toFixed(3));
 d.style.setProperty('--lbo',(clamp(p*2-1,0,1)*clamp(1-Math.abs(ty)/160,0,1)).toFixed(3));
}
PV.q=new Spring(pvPaint,0.002);PV.t=new Spring(pvPaint);
function lift(on){var h=$('.hero[data-b]');if(h)h.classList.toggle('lift',on);}
function pvDrop(){if(PV.el){PV.q.halt();PV.t.halt();PV.el.remove();PV.el=null;}st.pv=false;lift(false);}
function pvOpen(drag){
 var hero=$('.hero[data-b]');if(!hero||hero.classList.contains('v3')||(st.pv&&!drag))return false;
 if(PV.el){PV.el.classList.remove('out');st.pv=true;updateEdge();if(!drag){PV.q.to(1,{d:1,r:0.38});PV.t.to(0,{r:0.38});}return true;}   /* noch beim Schließen: umkehren */
 var b=byId(hero.dataset.b);if(!b||!b.photo)return false;
 var d=document.createElement('div');d.className='pv';d.id='pv';d.setAttribute('role','dialog');d.setAttribute('aria-label','Foto: '+b.name);
 var hg=hero.querySelector('.gal'),n=b.photos.length,i0=hg?galIdx(hg):0;d.dataset.b=b.id;
 d.innerHTML='<div class="pvw">'+(n>1?'<div class="gal pvt" tabindex="0" role="group" aria-label="Fotos">'+galImgs(b,'pvi')+'</div>':'<img src="'+esc(b.photo.url)+'" alt="'+esc(b.name)+'" draggable="false">')+'</div>'+
  (n>1?'<button class="ga ga-l" data-act="gal" data-id="-1" aria-label="Vorheriges Foto" hidden>'+ic('back')+'</button><button class="ga ga-r" data-act="gal" data-id="1" aria-label="Nächstes Foto">'+ic('back')+'</button>'+dots(n):'')+
  '<span class="pvn">'+esc(b.name)+'<small class="pvcap">'+esc(b.photos[0].cap||'')+'</small></span>'+credit(b).replace('class="credit"','class="credit pvc"')+'<span class="pvh"><i></i>'+(n>1?'Zum Schließen antippen':'Antippen oder wischen zum Schließen')+'</span>';
 $('#app').appendChild(d);trNode(d);PV.el=d;st.pv=true;updateEdge();
 var pg=d.querySelector('.gal');if(pg&&i0){galGo(pg,i0,true);galSync(pg);}
 PV.q.halt();PV.t.halt();PV.q.x=PV.q.v=PV.t.x=PV.t.v=0;pvGeo();lift(true);pvPaint();
 Array.prototype.forEach.call(d.querySelectorAll('img'),function(im){im.addEventListener('load',function(){if(PV.el===d){pvGeo();pvPaint();}},{once:true});});
 if(!drag){if(RM()){d.classList.add('fade');void d.offsetWidth;d.classList.remove('fade');}PV.q.to(1,{d:1,r:0.38});}
 var x0=0,y0=0,base=0,moved=false,dir='',tr=null,touch=false;
 d.addEventListener('touchstart',function(e){touch=true;if(e.touches.length!==1){moved=true;return;}x0=e.touches[0].clientX;y0=e.touches[0].clientY;moved=false;dir='';tr=new Track();tr.add(y0);if(PV.t.on){PV.t.halt();dir='y';moved=true;}base=PV.t.x;},{passive:true});
 d.addEventListener('touchmove',function(e){if(e.touches.length!==1||!tr)return;var dx=e.touches[0].clientX-x0,yy=e.touches[0].clientY-y0;tr.add(e.touches[0].clientY);
  if(!dir&&(Math.abs(dx)>8||Math.abs(yy)>8)){moved=true;dir=Math.abs(dx)>Math.abs(yy)?'x':'y';y0=e.touches[0].clientY;yy=0;}
  if(dir==='y'){PV.t.x=base+yy;pvPaint();}},{passive:true});
 function fin(e,cancel){
  var bt=e.target.closest&&e.target.closest('a,button');
  if(dir==='y'){var v=cancel?0:tr.vel(),t=cancel?0:nearest(project(PV.t.x,v),[-PV.g.H/2,0,PV.g.H/2]);if(t){hap('snap');pvClose(v);}else{PV.t.to(0,{v:v,d:0.8,r:0.4});}}
  else if(!moved&&!bt&&!cancel){e.preventDefault();pvClose(0);}
 }
 d.addEventListener('touchend',function(e){fin(e,false);});d.addEventListener('touchcancel',function(e){fin(e,true);});
 d.addEventListener('click',function(e){if(e.target.closest('a,button')||touch)return;pvClose(0);});
 return true;
}
function pvClose(v){
 var d=PV.el;st.pv=false;if(!d){updateEdge();return;}
 var pg=d.querySelector('.gal'),hg=$('.hero .gal');if(pg&&hg&&galIdx(hg)!==galIdx(pg)){galGo(hg,galIdx(pg),true);galSync(hg);}
 pvGeo();d.classList.add('out');updateEdge();
 function end(){if(PV.el===d&&!st.pv)pvDrop();}
 if(RM()){d.classList.add('fade');setTimeout(end,170);return;}
 PV.t.to(0,{v:v||0,d:1,r:0.38});PV.q.to(0,{d:1,r:0.38,done:end});
}
/* Seite ganz oben nach unten ziehen: das Foto folgt dem Finger ins Vollbild */
(function(){
 var x0=0,y0=0,on=false,go=false,tr=null;
 VW.addEventListener('touchstart',function(e){
  on=go=false;if(e.touches.length!==1||st.pv||st.full||modal()||PG.s.on||NV.s.on)return;
  var t=e.target,hero=$('.hero[data-b]');if(!t.closest||t.closest('.car,.rail,.gl,textarea,input,.seg,.vt'))return;
  if(!hero||hero.classList.contains('v3')||VW.scrollTop>1)return;
  on=true;x0=e.touches[0].clientX;y0=e.touches[0].clientY;tr=new Track();tr.add(y0);
 },{passive:true});
 VW.addEventListener('touchmove',function(e){
  if(!on||e.touches.length!==1)return;var dx=e.touches[0].clientX-x0,dy=e.touches[0].clientY-y0;tr.add(e.touches[0].clientY);
  if(!go){
   if(dy<=0||Math.abs(dx)>dy){if(Math.abs(dx)>6||dy<-2)on=false;return;}
   if(e.cancelable)e.preventDefault();if(dy<7)return;
   if(!pvOpen(true)){on=false;return;}go=true;pressOff();y0=e.touches[0].clientY;dy=0;
  }
  if(e.cancelable)e.preventDefault();
  var D=Math.abs(PV.g.dy)||280,q=dy/D;PV.q.x=q<0?0:(q>1?1+rubber((q-1)*D,D)/D:q);PV.t.x=0;pvPaint();
 },{passive:false});
 function end(cancel){
  if(!on)return;on=false;if(!go)return;go=false;NOCLICK=performance.now();
  var D=Math.abs(PV.g.dy)||280,v=cancel?0:tr.vel()/D;
  if(!cancel&&nearest(project(PV.q.x,v),[0,1])){hap('snap');PV.q.to(1,{v:v,d:0.8,r:0.4});}
  else{st.pv=false;PV.el.classList.add('out');updateEdge();var d=PV.el;PV.q.to(0,{v:v,d:1,r:0.38,done:function(){if(PV.el===d&&!st.pv)pvDrop();}});}
 }
 VW.addEventListener('touchend',function(){end(false);},{passive:true});VW.addEventListener('touchcancel',function(){end(true);},{passive:true});
})();
/* ---------- Offline: Fotos auf Wunsch laden (Texte, Karte und App-Dateien lädt der Service Worker) ---------- */
var offBusy=false;
function photoUrls(max){
 var urls=[];
 B.forEach(function(b){(b.photos||[]).slice(0,max||5).forEach(function(f){if(f.url)urls.push(f.url);});});
 P.forEach(function(p){if(p.img)urls.push(p.img);});
 return urls.filter(function(u,i){return urls.indexOf(u)===i;});
}
function offText(t){var e=$('#offinfo');if(e){e.textContent=t;trNode(e);}}
function photoInfo(){
 if(offBusy||!$('#offinfo')||!('caches' in window))return;
 caches.has('baukunst-img').then(function(h){return h?caches.open('baukunst-img').then(function(c){return c.keys();}):[];}).then(function(k){
  if(offBusy)return;var d=$('#delph');if(d)d.hidden=!k.length;
  if(!k.length){offText('Texte und Karte sind offline verfügbar');return;}
  offText(k.length+' '+(k.length===1?'Foto gespeichert':'Fotos gespeichert'));
 }).catch(function(){});
}
function offlineLoad(max){
 if(!('caches' in window)){toast('Offline-Speicher ist hier nicht verfügbar');return;}
 if(offBusy)return;offBusy=true;
 var urls=photoUrls(max),i=0,done=0,bad=0;
 offText('0 / '+urls.length);
 caches.open('baukunst-img').then(function(c){
  function one(){
   if(i>=urls.length)return Promise.resolve();
   var u=urls[i++];
   return c.match(u).then(function(m){
    if(m)return;
    return fetch(u,{mode:'cors',credentials:'omit'}).then(function(r){if(r.ok)return c.put(u,r);bad++;});
   }).catch(function(){bad++;}).then(function(){done++;offText(done+' / '+urls.length);return one();});
  }
  return Promise.all([one(),one()]);
 }).then(function(){
  offBusy=false;photoInfo();hap(bad?'err':'ok');toast(bad?'Nicht alle Fotos konnten geladen werden':'Offline bereit');
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();}catch(e){}
 }).catch(function(){offBusy=false;photoInfo();toast('Offline-Speicher ist hier nicht verfügbar');});
}

/* ---------- Glossar: Fachbegriffe, im Text antippbar ---------- */
var GL=[
{k:'Apsis',m:['Apsis','Apsiden'],d:'Halbrunder oder vieleckiger Raumabschluss, meist am Ostende einer Kirche hinter dem Altar.'},
{k:'Arkade',m:['Arkade','Arkaden'],d:'Eine Reihe von Bögen auf Pfeilern oder Säulen, oft als Laubengang oder zur Gliederung einer Wand.'},
{k:'Atrium',m:['Atrium'],d:'Offener oder überdachter Innenhof, in römischen Häusern der zentrale Raum, heute oft eine Halle mit Glasdach.'},
{k:'Bauhaus',m:['Bauhaus'],d:'Deutsche Gestaltungsschule von 1919, die Kunst, Handwerk und Industrie verbinden wollte. Ihr Stil setzt auf klare Formen und schlichte Funktion.'},
{k:'Béton brut',m:['Béton brut','béton brut'],d:'Französisch für „roher Beton“: Beton, der unverputzt bleibt und die Spuren der Schalung zeigt.'},
{k:'Brutalismus',m:['Brutalismus'],d:'Architekturstil der Jahre um 1950 bis 1975 mit massiven Baukörpern aus sichtbarem Beton.'},
{k:'Dekonstruktivismus',m:['Dekonstruktivismus'],d:'Architektur, die klare Ordnung bewusst aufbricht: schiefe Flächen, verschobene Körper, scheinbar zersplitterte Formen.'},
{k:'Fassade',m:['Fassade','Fassaden'],d:'Die äußere Ansichtsseite eines Gebäudes, meist die Straßenseite.'},
{k:'Fresko',m:['Fresko','Fresken','Freskenmalerei'],d:'Wandmalerei auf frischem, noch feuchtem Putz. Die Farbe verbindet sich mit dem Putz.'},
{k:'Gewölbe',m:['Gewölbe','Gewölbes','Gewölben'],d:'Gebogene Raumdecke aus Stein oder Ziegel, die ihre Last über Bögen in die Wände ableitet.'},
{k:'Historismus',m:['Historismus'],d:'Baustil des 19. Jahrhunderts, der ältere Stile wie Gotik, Renaissance oder Barock neu aufgreift.'},
{k:'Jugendstil',m:['Jugendstil'],d:'Kunstrichtung um 1900 mit geschwungenen, pflanzenhaften Linien und kunstvollen Details.'},
{k:'Kapitell',m:['Kapitell','Kapitelle','Kapitells'],d:'Der obere Abschluss einer Säule oder eines Pfeilers, auf dem das Gebälk oder der Bogen ruht.'},
{k:'Klassizismus',m:['Klassizismus'],d:'Stil um 1770 bis 1840, der Formen der griechischen und römischen Antike aufnimmt: Säulen, Giebel, strenge Symmetrie.'},
{k:'Kreuzgang',m:['Kreuzgang','Kreuzgänge'],d:'Vierseitiger, überdachter Bogengang um einen Innenhof eines Klosters.'},
{k:'Kuppel',m:['Kuppel','Kuppeln','Kuppeldach'],d:'Gewölbte, meist halbkugelförmige Überdachung eines runden oder quadratischen Raumes.'},
{k:'Langhaus',m:['Langhaus','Langhauses'],d:'Der lange Hauptraum einer Kirche zwischen Eingang und Chor.'},
{k:'Loggia',m:['Loggia','Loggien'],d:'Zu einer Seite offene, überdachte Halle, die in ein Gebäude eingebunden ist.'},
{k:'Maßwerk',m:['Maßwerk'],d:'Geometrisches Steinornament in gotischen Fenstern, das die Glasflächen unterteilt.'},
{k:'Minarett',m:['Minarett','Minarette','Minaretts'],d:'Schlanker Turm einer Moschee, von dem zum Gebet gerufen wird.'},
{k:'Pendentif',m:['Pendentif','Pendentifs'],d:'Gewölbtes Dreieck, das den Übergang vom quadratischen Raum zum runden Kuppelansatz herstellt.'},
{k:'Pilotis',m:['Pilotis'],d:'Stützen, die ein Gebäude über dem Erdboden tragen. Das Erdgeschoss bleibt dadurch offen.'},
{k:'Portikus',m:['Portikus'],d:'Eine von Säulen getragene Vorhalle vor dem Eingang eines Gebäudes.'},
{k:'Querschiff',m:['Querschiff','Querhaus','Querschiffs'],d:'Raum quer zum Langhaus einer Kirche. Mit dem Langhaus ergibt sich der kreuzförmige Grundriss.'},
{k:'Rippengewölbe',m:['Rippengewölbe','Rippengewölbes'],d:'Gewölbe mit Rippen aus Stein, die das Gewicht auf die Stützen lenken. Die Flächen dazwischen sind dünner.'},
{k:'Risalit',m:['Risalit','Risaliten'],d:'Teil der Fassade, der über die Flucht der Wand hervortritt.'},
{k:'Rotunde',m:['Rotunde'],d:'Kreisrunder Raum oder Rundbau, oft mit Kuppel.'},
{k:'Säulenordnung',m:['Säulenordnung','Säulenordnungen'],d:'Festes System aus Säule, Kapitell und Gebälk. Die klassischen Ordnungen heißen dorisch, ionisch und korinthisch.'},
{k:'Skelettbau',m:['Skelettbau','Stahlskelett','Skelett'],d:'Bauweise, bei der ein Gerüst aus Stahl oder Beton die Last trägt. Die Wände müssen dann nichts mehr tragen.'},
{k:'Strebebogen',m:['Strebebogen','Strebebögen','Strebewerk','Strebepfeiler'],d:'Außen liegender Bogen, der den Schub hoher Gewölbe auf Pfeiler am Rand des Gebäudes ableitet.'},
{k:'Tambour',m:['Tambour'],d:'Zylindrischer oder vieleckiger Unterbau einer Kuppel, oft mit Fenstern.'},
{k:'Tympanon',m:['Tympanon'],d:'Das Feld über einem Portal oder in einem Giebel, oft mit Reliefs geschmückt.'},
{k:'Vierung',m:['Vierung'],d:'Der Kreuzungsbereich von Langhaus und Querschiff in einer Kirche.'},
{k:'Vorhangfassade',m:['Vorhangfassade','Vorhangfassaden'],d:'Außenwand aus Glas oder Metall, die nicht trägt, sondern vor dem Tragwerk hängt.'},
{k:'Westwerk',m:['Westwerk'],d:'Wuchtiger Baukörper am Westende mancher romanischer Kirchen, oft mit Türmen.'},
{k:'Ziggurat',m:['Ziggurat'],d:'Gestufter Tempelturm im alten Mesopotamien.'}
];
GL.sort(function(a,b){return a.k.localeCompare(b.k,'de');});
function glById(k){for(var i=0;i<GL.length;i++){if(GL[i].k===k)return GL[i];}return null;}
function glForms(g,lang){return lang==='de'?g.m:((TXL&&TXL._gm&&TXL._gm[g.k])||[]);}
var WCH='A-Za-zÀ-ÿ0-9_';
function linkTerms(root,lang){
 if(!root)return;var used={};
 GL.forEach(function(g){
  var forms=glForms(g,lang);if(!forms.length)return;
  var rx=new RegExp('(^|[^'+WCH+'])('+forms.map(function(f){return f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}).join('|')+')(?![' +WCH+'])');
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,nodes=[];
  while((n=w.nextNode())){nodes.push(n);}
  for(var i=0;i<nodes.length&&!used[g.k];i++){
   var nd=nodes[i];if(nd.parentNode.closest('button,a,summary,h1,h2,h3'))continue;
   var m=rx.exec(nd.nodeValue);if(!m)continue;
   var at=m.index+m[1].length,term=m[2],after=nd.splitText(at+term.length),mid=nd.splitText(at);
   var bt=document.createElement('button');bt.className='term';bt.setAttribute('data-act','term');bt.setAttribute('data-id',g.k);bt.textContent=term;bt.setAttribute('translate','no');
   mid.parentNode.replaceChild(bt,mid);used[g.k]=1;
  }
 });
}
function linkTermsAll(){linkTermsIn(VW,st.route);}
function linkTermsIn(root,r){
 var b=null;if(r.indexOf('b-')===0){b=byId(r.slice(2));}else if(r==='heute'){b=st.shuf?byId(st.shuf):todayB();}
 if(!b){if(r.indexOf('a-')===0){Array.prototype.forEach.call(root.querySelectorAll('.pstory'),function(e){linkTerms(e,'de');});}return;}var lang=b.fb?'de':LANG;
 Array.prototype.forEach.call(root.querySelectorAll('.story,.mb'),function(e){linkTerms(e,lang);});
}
function fileT(f){var t=String(f.page).split('File:').pop();try{t=decodeURIComponent(t);}catch(e){}return t.replace(/_/g,' ').replace(/\.(jpe?g|png|tiff?)$/i,'');}
function vLic(){
 function a(u,t){return '<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t)+'</a>';}
 var h='<p class="cap" style="margin:-6px 16px 14px">Hier stehen die Urheber und Lizenzen aller Fotos, Porträts und 3D-Modelle sowie die Quellen der Karten, Schriften und Programmteile.</p><div class="lic-p">';
 h+='<h3 class="nl">Fotos der Bauwerke</h3><p class="cap">Die App zeigt die Fotos verkleinert und zum Teil im Ausschnitt. Sonst sind sie unverändert.</p><ul class="src">'+B.filter(function(b){return b.photo;}).map(function(b){return '<li><b>'+esc(b.name)+'</b>'+b.photos.map(function(f,k){return '<br>'+(b.photos.length>1?(k+1)+'. ':'')+esc(f.author||'unbekannt')+', '+(f.licenseUrl?a(f.licenseUrl,f.license||'Lizenz'):esc(f.license||'Lizenz'))+', '+'„'+a(f.page,fileT(f))+'“, Wikimedia Commons';}).join('')+'</li>';}).join('')+'</ul>';
 var pl=P.filter(function(x){return x.imgInfo;});
 h+='<h3 class="nl">Porträts</h3><ul class="src">'+pl.map(function(x){var f=x.imgInfo;return '<li>'+esc(x.name)+': '+esc(f.author||'unbekannt')+', '+esc(f.license||'Lizenz')+', '+a(f.page,'Wikimedia Commons')+'</li>';}).join('')+'</ul>';
 var ml=B.filter(function(b){return M3[b.id];});
 h+='<h3 class="nl">3D-Modelle (Sketchfab)</h3><ul class="src">'+ml.map(function(b){var m=M3[b.id];return '<li>'+esc(b.name)+': '+esc(m.title)+' von '+esc(m.author)+', '+esc(m3lic(m))+', '+a(m.page,'Sketchfab')+'</li>';}).join('')+'</ul>';
 h+='<h3 class="nl">Karten und Programmteile</h3><ul class="src">'+
  '<li>Straßenkarte: '+a('https://openfreemap.org','OpenFreeMap')+', Daten von '+a('https://www.openstreetmap.org/copyright','OpenStreetMap-Mitwirkenden')+' (ODbL) und '+a('https://openmaptiles.org','OpenMapTiles')+'</li>'+
  '<li>Kartendarstellung: '+a('https://maplibre.org','MapLibre GL JS')+', BSD-3-Clause-Lizenz</li>'+
  '<li>Einfacher Globus: '+a('https://www.naturalearthdata.com','Natural Earth')+', gemeinfrei</li>'+
  '<li>Bauwerksdaten, Jahreszahlen, Architekten: '+a('https://www.wikidata.org','Wikidata')+', CC0</li>'+
  '<li>Überschriften in der Schrift Instrument Serif: SIL Open Font License 1.1. Alle anderen Texte in der Systemschrift des Geräts.</li>'+
  '<li>Beschreibungen und Glossar: eigene Texte von Baukunst nach den bei jedem Bauwerk genannten Quellen</li></ul></div>';
 return backBar()+'<h1 class="h1 sm">Lizenzen und Quellen</h1>'+h;
}
function vGloss(){
 return listPage('Glossar',GL.map(function(g){return '<details class="gt"><summary>'+g.k+'</summary><p>'+g.d+'</p></details>';}).join(''),'<p class="cap" style="margin:-6px 16px 10px">Fachbegriffe aus den Texten. Im Text sind sie unterstrichen und lassen sich antippen.</p>');
}

/* ---------- Zeitstrahl (Test) ---------- */
function eraOf(y){if(y<500)return 'Antike';if(y<1400)return 'Mittelalter';if(y<1800)return 'Frühe Neuzeit';if(y<1900)return '19. Jahrhundert';if(y<1990)return 'Moderne';return 'Gegenwart';}
function vTimeline(){
 var L=B.slice().sort(function(a,b){return (a.yn||0)-(b.yn||0);}),h='',cur='',eras=[];
 L.forEach(function(b){
  var e=eraOf(b.yn||0);
  if(e!==cur){cur=e;eras.push(e);var s=null;ST.forEach(function(x){if(x.k===e)s=x;});h+='<h2 class="tle" id="tl-'+e+'">'+e+'</h2>'+(s?'<p class="tlt">'+s.t+'</p>':'');}
  h+='<button class="tli" data-act="go" data-id="b-'+b.id+'"><span class="ty">'+b.year+'</span><span class="img tone-'+b.tone+'">'+img(b.id,'meet','Max')+'</span><span class="tc"><b>'+b.name+'</b><span class="s">'+b.addr+'</span></span></button>';
 });
 var chips='<div class="tlchips">'+eras.map(function(e){return '<button class="chip" data-act="tl" data-id="'+e+'">'+e+'</button>';}).join('')+'</div>';
 return backBar()+'<h1 class="h1 sm">Zeitstrahl</h1><p class="cap" style="margin:-6px 16px 8px">Die Bauwerke in der Reihenfolge ihrer Entstehung. Dies ist eine Testansicht.</p>'+chips+'<div class="tl">'+h+'</div>';
}

/* ---------- Karte und Globus ---------- */
var DOTS=null,WORLD=null,WB=null,MS={mode:'globe',lon:12,lat:38,z:1,sel:null,eras:{}},MAPDRAW=null;
var ERC={'Antike':'#C79B3B','Mittelalter':'#8E5B3A','Frühe Neuzeit':'#C2452B','19. Jahrhundert':'#2E8B73','Moderne':'#3F75B5','Gegenwart':'#8E56B8'};
var CONT=[['Europa',50,14],['Asien',46,88],['Afrika',4,20],['Nordamerika',48,-102],['Südamerika',-14,-60],['Australien',-25,134],['Antarktis',-79,40],['Atlantik',25,-38],['Pazifik',8,-150],['Indischer Ozean',-14,78]];
function worldLoad(cb){
 if(WORLD){cb();return;}
 fetch(DP+'world.json?v='+APP_VERSION).then(function(r){return r.json();}).then(function(w){
  var sc=w.s;
  function dec(f){var n=f.length/2,o={n:n,sl:new Float32Array(n),cl:new Float32Array(n),sp:new Float32Array(n),cp:new Float32Array(n),lon:new Float32Array(n),lat:new Float32Array(n)},x=0,y=0,i;
   for(i=0;i<n;i++){x+=f[2*i];y+=f[2*i+1];var lo=x/sc,la=y/sc,lr=lo*Math.PI/180,pr=la*Math.PI/180;o.lon[i]=lo;o.lat[i]=la;o.sl[i]=Math.sin(lr);o.cl[i]=Math.cos(lr);o.sp[i]=Math.sin(pr);o.cp[i]=Math.cos(pr);}return o;}
  WORLD=w.land.map(function(rings){var pg=rings.map(dec),mn=1e9,mx=-1e9,i,m,sh=0;
   for(i=0;i<pg[0].n;i++){var v=pg[0].lon[i];if(v<mn)mn=v;if(v>mx)mx=v;}
   m=(mn+mx)/2;if(m<-180)sh=360;else if(m>180)sh=-360;
   if(sh){pg.forEach(function(r){for(i=0;i<r.n;i++){r.lon[i]+=sh;}});}
   var mnL=1e9,mxL=-1e9,mnO=1e9,mxO=-1e9;for(i=0;i<pg[0].n;i++){var la=pg[0].lat[i],lo=pg[0].lon[i];if(la<mnL)mnL=la;if(la>mxL)mxL=la;if(lo<mnO)mnO=lo;if(lo>mxO)mxO=lo;}
   pg.ice=mnL<-60||(mnL>58&&mxO<-8&&mnO>-75&&pg[0].n>300);
   return pg;});
  WB=(w.b||[]).map(dec);cb();
 }).catch(function(){WORLD=[];WB=[];cb();});
}
function isDark(){var r=document.documentElement,t=r.getAttribute('data-theme');return t==='dark'||(!t&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);}
function mapEra(b){return eraOf(b.yn||0);}
function mapOn(b){var any=false,k;for(k in MS.eras){if(MS.eras[k]){any=true;}}return !any||!!MS.eras[mapEra(b)];}
function vMap(id){
 var b=id?byId(id):null;
 if(b&&b.lat!=null){MS.lon=b.lon;MS.lat=b.lat;MS.z=14;MS.sel=b.id;MS.eras={};}
 var leg=Object.keys(ERC).map(function(k){var on=MS.eras[k];return '<button class="lg'+(on?' on':'')+'" data-act="mapera" data-id="'+k+'" aria-pressed="'+(!!on)+'"><i style="background:'+ERC[k]+'"></i>'+k+'</button>';}).join('');
 return backBar()+'<h1 class="h1 sm">Karte</h1>'+
 '<div class="seg mapseg" role="group"><button data-act="mapmode" data-id="globe" class="'+(MS.mode==='globe'?'on':'')+'" aria-pressed="'+(MS.mode==='globe')+'">Globus</button><button data-act="mapmode" data-id="flat" class="'+(MS.mode==='flat'?'on':'')+'" aria-pressed="'+(MS.mode==='flat')+'">Karte</button></div>'+
 '<div class="mapw"><canvas id="mapc" role="img" aria-label="Weltkarte mit Bauwerken"></canvas><div class="mapz"><button data-act="mz" data-id="in" aria-label="Vergrößern">+</button><button data-act="mz" data-id="out" aria-label="Verkleinern">−</button><button data-act="mz" data-id="home" aria-label="Ansicht zurücksetzen">⌂</button></div></div>'+
 '<div class="mapleg">'+leg+'</div><div id="mapcard"></div><p class="cap" style="margin:6px 16px 16px">Ziehen zum Drehen, zwei Finger zum Zoomen, Doppeltippen zum Heranzoomen. Die Farbe zeigt die Epoche, Zahlen fassen mehrere Bauwerke zusammen.</p>';
}
/* ---- Echte Karte (MapLibre): Satellit + Straßen bis Hausebene ---- */
var LP='';
var GEO={map:null,el:null,host:null,want:null,busy:false,sel:null,style:null,fail:0,gl:null,loaded:false};

var OFM_URL='https://tiles.openfreemap.org/styles/liberty';
function geoCapable(){
 if(MS.geoOff||GEO.fail>=2||navigator.onLine===false)return false;
 if(GEO.gl===null){try{var c=document.createElement('canvas');GEO.gl=!!(c.getContext('webgl2')||c.getContext('webgl'));}catch(e){GEO.gl=false;}}
 return GEO.gl;
}
function geoStars(){
 if(GEO.stars)return GEO.stars;
 var c=document.createElement('canvas'),x,i,s=7;c.width=c.height=600;x=c.getContext('2d');
 function r(){s=(s*16807)%2147483647;return s/2147483647;}
  for(i=0;i<150;i++){x.fillStyle='rgba(255,255,255,'+(0.2+r()*0.7)+')';x.beginPath();x.arc(r()*600,r()*600,r()<0.1?1.5:0.85,0,6.3);x.fill();}
 GEO.stars='url('+c.toDataURL('image/png')+')';return GEO.stars;
}
function geoLib(ok,no){
 if(window.maplibregl){ok();return;}
 if(!document.getElementById('mlcss')){var l=document.createElement('link');l.id='mlcss';l.rel='stylesheet';l.href=LP+'maplibre-gl.css?v='+APP_VERSION;document.head.appendChild(l);}
 var s=document.createElement('script');s.src=LP+'maplibre-gl.js?v='+APP_VERSION;
 s.onload=function(){if(window.maplibregl){ok();}else{no();}};s.onerror=no;document.head.appendChild(s);
}
function geoStyle(ok,no){
 if(GEO.style){ok(JSON.parse(JSON.stringify(GEO.style)));return;}
 var done=false,t=setTimeout(function(){if(!done){done=true;no();}},10000);
 fetch(OFM_URL).then(function(r){if(!r.ok)throw new Error('style');return r.json();}).then(function(s){
  if(done)return;done=true;clearTimeout(t);GEO.style=s;ok(JSON.parse(JSON.stringify(s)));
 }).catch(function(){if(!done){done=true;clearTimeout(t);no();}});
}
function geoData(){
 var f=[];
 B.forEach(function(b){if(b.lat==null||!mapOn(b))return;f.push({type:'Feature',id:f.length+1,geometry:{type:'Point',coordinates:[b.lon,b.lat]},properties:{id:b.id,n:trs(b.name),c:ERC[mapEra(b)]||'#C2452B'}});});
 return {type:'FeatureCollection',features:f};
}
function geoBuild(st){
 var lang=store.lang||'de',L=st.layers,fl=['Noto Sans Bold'];
 GEO.hid={};
 L.forEach(function(l){
  var ly=l.layout||{};
  if(ly.visibility==='none')GEO.hid[l.id]=1;
  if(l.type==='symbol'&&Array.isArray(ly['text-field'])&&JSON.stringify(ly['text-field']).indexOf('name')>=0){
   ly['text-field']=['coalesce',['get','name_'+lang],['get','name:'+lang],ly['text-field']];
  }
 });
 st.sources['bk-b']={type:'geojson',data:geoData(),cluster:true,clusterRadius:42,clusterMaxZoom:9};
 st.sources['bk-f']={type:'geojson',data:geoData()};
 st.projection={type:'globe'};
 st.sky={'atmosphere-blend':0,'sky-color':'rgba(0,0,0,0)','horizon-color':'rgba(0,0,0,0)','fog-color':'rgba(0,0,0,0)','sky-horizon-blend':0,'horizon-fog-blend':0,'fog-ground-blend':1};
 L.push({id:'bk-glow',type:'circle',source:'bk-f',paint:{'circle-radius':11,'circle-color':['get','c'],'circle-opacity':0.32,'circle-blur':0.9}});
 L.push({id:'bk-dot',type:'circle',source:'bk-f',paint:{'circle-radius':3.6,'circle-color':['get','c'],'circle-stroke-color':'#ffffff','circle-stroke-width':1.2}});
 L.push({id:'bk-cl',type:'circle',source:'bk-b',filter:['has','point_count'],paint:{'circle-radius':['step',['get','point_count'],15,10,19,30,23],'circle-color':'#f4f1ea','circle-stroke-color':'#1c2434','circle-stroke-width':2}});
 L.push({id:'bk-cn',type:'symbol',source:'bk-b',filter:['has','point_count'],layout:{'text-field':['to-string',['get','point_count_abbreviated']],'text-font':fl,'text-size':13,'text-allow-overlap':true,'text-ignore-placement':true},paint:{'text-color':'#1c2434'}});
 L.push({id:'bk-sel',type:'circle',source:'bk-b',filter:['==',['get','id'],''],paint:{'circle-radius':22,'circle-color':['get','c'],'circle-opacity':0.4,'circle-blur':0.5}});
 L.push({id:'bk-pt',type:'circle',source:'bk-b',filter:['!',['has','point_count']],paint:{'circle-radius':['interpolate',['linear'],['zoom'],2,5,10,7,16,9],'circle-color':['get','c'],'circle-stroke-color':'#ffffff','circle-stroke-width':2.2}});
 L.push({id:'bk-lb',type:'symbol',source:'bk-b',filter:['!',['has','point_count']],minzoom:4.5,layout:{'text-field':['get','n'],'text-font':fl,'text-size':12.5,'text-variable-anchor':['left','right','top','bottom'],'text-radial-offset':0.9,'text-justify':'auto','text-max-width':9},paint:{'text-color':'#1c2434','text-halo-color':'rgba(255,255,255,0.92)','text-halo-width':1.7}});
}
function geoCard(id){var b=byId(id),el=$('#mapcard');if(!el)return;if(!b){el.innerHTML='';return;}el.innerHTML=rowB(b,b.addr);trNode(el);}
function geoSelFilter(id){if(GEO.map&&GEO.map.getLayer('bk-sel'))GEO.map.setFilter('bk-sel',['==',['get','id'],id||'']);}
function geoSelect(id,fly){
 var b=byId(id),m=GEO.map;if(!b||b.lat==null||!m)return;
 GEO.sel=id;MS.sel=id;geoCard(id);geoSelFilter(id);
 if(fly!==false){m.flyTo({center:[b.lon,b.lat],zoom:Math.max(m.getZoom(),16.2),pitch:m.getPitch()<40?55:m.getPitch(),speed:1.3,curve:1.6});}
}
function geoClear(){GEO.sel=null;MS.sel=null;geoCard(null);geoSelFilter('');}
function geoToast(t){
 var h=GEO.host;if(!h)return;var e=h.querySelector('.gmt');if(!e){e=document.createElement('div');e.className='gmt';h.appendChild(e);}
 e.textContent=trs(t);e.classList.remove('on');void e.offsetWidth;e.classList.add('on');
}
function geoSize(){var h=GEO.host;return [(h&&h.clientWidth)||390,(h&&h.clientHeight)||(h&&h.clientWidth)||390];}
function geoFit(){var z=geoSize(),R=Math.min(z[0],z[1])*(GEO.mini?0.45:0.42);return Math.log(2*Math.PI*R/512)/Math.LN2;}
function geoFitFlat(){return Math.log(geoSize()[0]/512)/Math.LN2;}
function geoHome(anim){
 var m=GEO.map;if(!m)return;
 var c=m.getCenter(),o=GEO.flat?{center:[15,28],zoom:geoFitFlat()+0.5,pitch:0,bearing:0}:{center:[c.lng,22],zoom:geoFit(),pitch:0,bearing:0};
 if(anim){o.duration=700;m.easeTo(o);}else{m.jumpTo(o);}
}
function geoSyncSeg(){
 Array.prototype.forEach.call(document.querySelectorAll('.mapseg button'),function(x){var on=x.getAttribute('data-id')===MS.mode;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});
}
function geoLayout(){
 var m=GEO.map,mini=GEO.mini,st,z=geoSize();if(!m||!(st=m.getStyle()))return;
 function vis(id,on){if(m.getLayer(id))m.setLayoutProperty(id,'visibility',on?'visible':'none');}
 ['bk-cl','bk-cn','bk-sel','bk-pt','bk-lb'].forEach(function(i){vis(i,!mini);});
 ['bk-glow','bk-dot'].forEach(function(i){vis(i,mini);});
 st.layers.forEach(function(l){if(l.type==='symbol'&&l.id.indexOf('bk-')!==0)vis(l.id,!mini&&!GEO.hid[l.id]);});
 ['dragPan','scrollZoom','touchZoomRotate','doubleClickZoom','keyboard','dragRotate','touchPitch'].forEach(function(k){
  var h=m[k];if(!h)return;
  if(mini&&k!=='dragPan'){h.disable();}else{h.enable();}
 });
 m.setMinZoom(mini?0:(GEO.flat?geoFitFlat():Math.max(0,geoFit()-0.6)));
 m.setMaxPitch(mini?0:75);
 if(GEO.el)GEO.el.setAttribute('aria-label',mini?'Globus, tippen zum Vergrößern':'Weltkarte');
}
function geoSpin(){
 if(GEO.sp||!GEO.map||!GEO.mini)return;
 try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}
 var last=0;
 function f(t){
  var m=GEO.map;
  if(!m||!GEO.mini){GEO.sp=0;return;}
  if(last&&!GEO.drag&&!GEO.down&&GEO.seen!==false&&Date.now()>GEO.idle){var dt=Math.min(60,t-last),c=m.getCenter();m.jumpTo({center:[c.lng+dt*0.0065,c.lat]});}
  last=t;GEO.sp=requestAnimationFrame(f);
 }
 GEO.sp=requestAnimationFrame(f);
}
function geoSetMini(mini){
 var m=GEO.map;if(!m)return;
 GEO.mini=mini;GEO.flat=false;MS.mode='globe';
 try{m.setProjection({type:'globe'});}catch(e){}
 geoClear();geoSyncSeg();geoLayout();
 GEO.idle=Date.now()+1800;
 m.resize();geoHome(true);
 if(mini){geoSpin();}
}
var EX={s:null};
function exSet(open){
 var ex=$('#exmap');if(!ex)return;
 if(!EX.s)EX.s=new Spring(function(q){
  var e=$('#exmap'),h=e&&e.parentNode,R,p=clamp(q,0,1),k=0.7,i=1-q;if(!e||e.classList.contains('mini'))return;
  if(p>=1&&!EX.s.on){e.style.transform='';e.style.setProperty('--q','1');return;}
  R=h.getBoundingClientRect();
  e.style.transform='translate3d('+((R.left+R.width/2)-innerWidth/2)*i+'px,'+((R.top+R.height/2)-innerHeight/2)*i+'px,0) scale('+(k+(1-k)*q)+')';
  e.style.setProperty('--q',p.toFixed(3));
 },0.002);
 function big(){MS.ex='open';ex.classList.remove('mini');MS.z=1;MS.lat=22;MS.sel=null;if(GEO.map&&ex.contains(GEO.el)){geoSetMini(false);geoHome(false);}else if(MS.resize){MS.resize();}}
 function small(){
  MS.ex='mini';ex.classList.add('mini');ex.classList.remove('out');ex.style.transform='';ex.style.removeProperty('--q');MS.z=1;MS.lat=20;MS.sel=null;
  if(GEO.map&&ex.contains(GEO.el)){geoSetMini(true);geoHome(false);}else if(MS.resize){MS.resize();}
 }
 navClear();
 if(open){
  ex.classList.remove('out');if(ex.classList.contains('mini')){big();EX.s.set(0);}
  EX.s.to(1,{d:1,r:0.4,done:function(){EX.s.f(1);}});
 }else if(!ex.classList.contains('mini')){
  ex.classList.add('out');geoCard(null);if(GEO.map&&ex.contains(GEO.el)){geoClear();if(!GEO.flat)geoHome(true);}
  EX.s.to(0,{d:1,r:0.4,done:small});
 }
}
function geoZoom(id){
 var m=GEO.map;if(!m)return;
 if(id==='home'){geoClear();geoHome(true);}
 else{m.easeTo({zoom:m.getZoom()+(id==='in'?1:-1),duration:260});}
}
function geoMode(id){
 var m=GEO.map;if(!m)return;
 GEO.flat=(id==='flat');
 try{m.setProjection({type:GEO.flat?'mercator':'globe'});}catch(e){}
 geoClear();geoLayout();geoHome(true);
}
function geoEras(){var m=GEO.map,d=geoData();if(!m)return;['bk-b','bk-f'].forEach(function(k){if(m.getSource(k))m.getSource(k).setData(d);});}
function geoDestroy(){
 GEO.want=null;
 if(GEO.sp){cancelAnimationFrame(GEO.sp);GEO.sp=0;}
 if(GEO.io){try{GEO.io.disconnect();}catch(e){}GEO.io=null;}
 try{if(GEO.map)GEO.map.remove();}catch(e){}
 if(GEO.el&&GEO.el.parentNode)GEO.el.parentNode.removeChild(GEO.el);
 if(GEO.host){GEO.host.classList.remove('gmon','gmok');var t=GEO.host.querySelector('.gml');if(t)t.remove();var q=GEO.host.querySelector('.gmt');if(q)q.remove();}
 GEO.map=null;GEO.el=null;GEO.host=null;GEO.loaded=false;GEO.sel=null;GEO.flat=false;
 document.documentElement.classList.remove('gm-on');
}
function geoFall(){GEO.fail++;geoDestroy();mapSimple();}
function geoOpen(host){
 if(!host||GEO.map||!geoCapable())return;
 host.classList.add('gmon');
 if(!host.querySelector('.gml')){var ld=document.createElement('div');ld.className='gml';ld.textContent=trs('Karte wird geladen …');host.appendChild(ld);}
 GEO.want=host;if(GEO.busy)return;   /* lädt schon: das Ergebnis geht an die Seite, die dann offen ist */
 GEO.busy=true;
 function end(){GEO.busy=false;}
 function bad(){end();var c=$('#mapc'),h=c&&c.parentNode;GEO.want=null;GEO.fail++;if(h){var t=h.querySelector('.gml');if(t)t.remove();h.classList.remove('gmon');mapSimple();}}
 geoLib(function(){geoStyle(function(st){
  end();
  host=GEO.want;if(!host||!VW.contains(host)){return;}
  var exm=host.closest?host.closest('.exmap'):null,el=document.createElement('div'),b0=(MS.sel&&!(exm&&exm.classList.contains('mini')))?byId(MS.sel):null,m;
  GEO.mini=!!(exm&&exm.classList.contains('mini'));GEO.flat=false;GEO.host=host;
  document.documentElement.style.setProperty('--stars',geoStars());
  el.id='gmap';el.className='gm';el.style.opacity='0';host.appendChild(el);
  geoBuild(st);
  var f0=geoFit(),c0=b0&&b0.lat!=null?[b0.lon,b0.lat]:[15,22];
  try{
   m=new maplibregl.Map({container:el,style:st,center:c0,zoom:b0&&b0.lat!=null?15:f0,pitch:0,minZoom:0,maxZoom:19.5,maxPitch:75,attributionControl:false,fadeDuration:200,renderWorldCopies:false});
  }catch(e){GEO.map=null;GEO.host=null;el.remove();GEO.fail++;var t0=host.querySelector('.gml');if(t0)t0.remove();host.classList.remove('gmon');mapSimple();return;}
  GEO.map=m;GEO.el=el;GEO.loaded=false;GEO.idle=Date.now()+1500;GEO.drag=false;GEO.seen=true;
  m.addControl(new maplibregl.AttributionControl({compact:true}),'top-left');
  (function(){var at=host.querySelector('.maplibregl-ctrl-attrib'),done=false;if(!at||!window.MutationObserver)return;
   at.addEventListener('click',function(){done=true;},true);
   var mo=new MutationObserver(function(){if(done){mo.disconnect();return;}if(at.classList.contains('maplibregl-compact-show')){at.classList.remove('maplibregl-compact-show');at.removeAttribute('open');}});
   mo.observe(at,{attributes:true,attributeFilter:['class','open']});})();
  var to=setTimeout(function(){if(!GEO.loaded&&GEO.map===m){geoFall();}},14000);
  m.on('load',function(){
   if(GEO.map!==m)return;
   GEO.loaded=true;clearTimeout(to);
   setTimeout(function(){var at=host.querySelector('.maplibregl-ctrl-attrib');if(at){at.classList.remove('maplibregl-compact-show');at.removeAttribute('open');}},400);
   host.classList.add('gmok');document.documentElement.classList.add('gm-on');
   var t=host.querySelector('.gml');if(t)t.remove();
   var ov=host.parentNode&&host.parentNode.querySelector('.exover');if(ov)ov.style.display='none';
   geoLayout();
   if(MS.mode==='flat'&&!GEO.mini){geoMode('flat');}
   else if(GEO.mini||!(MS.sel&&byId(MS.sel)))geoHome(false);
   el.style.transition='opacity .5s ease';el.style.opacity='1';
   if(!GEO.mini&&MS.sel&&byId(MS.sel)){geoSelect(MS.sel,true);}
   if(GEO.mini)geoSpin();
  });
  el.addEventListener('pointerdown',function(e){GEO.pd={x:e.clientX,y:e.clientY};GEO.down=true;});
  function pu(){GEO.down=false;GEO.idle=Date.now()+2500;}
  el.addEventListener('pointerup',pu);el.addEventListener('pointercancel',pu);
  el.addEventListener('click',function(e){
   var d=GEO.pd;
   if(GEO.mini&&d&&Math.abs(e.clientX-d.x)<8&&Math.abs(e.clientY-d.y)<8){GEO.pd=null;exSet(true);}
  });
  m.on('dragstart',function(){GEO.drag=true;});
  m.on('dragend',function(){GEO.drag=false;GEO.idle=Date.now()+2500;});
  if(window.IntersectionObserver){GEO.io=new IntersectionObserver(function(en){GEO.seen=en[0].isIntersecting;});GEO.io.observe(host);}
  m.on('error',function(e){
   if(!GEO.loaded&&e&&e.error&&/style|sprite|glyph|Failed to fetch|NetworkError/i.test(String(e.error.message||e.error))&&GEO.map===m){clearTimeout(to);geoFall();}
  });
  m.on('click',function(e){
   if(GEO.mini)return;
   var p=e.point,f=m.queryRenderedFeatures([[p.x-14,p.y-14],[p.x+14,p.y+14]],{layers:['bk-pt','bk-cl','bk-cn','bk-lb']}),g,pr;
   if(!f.length){geoClear();return;}
   g=f[0];pr=g.properties;
   if(pr.cluster){m.getSource('bk-b').getClusterExpansionZoom(pr.cluster_id).then(function(z){m.easeTo({center:g.geometry.coordinates,zoom:Math.min(18,z+0.6),duration:700});});return;}
   geoSelect(pr.id,true);
  });
 },bad);},bad);
}
function mapSimple(){if($('#mapc'))worldLoad(mapInit);}
function afterMap(){
 var cv=$('#mapc'),host=cv&&cv.parentNode;
 if(GEO.map&&GEO.el&&!VW.contains(GEO.el)&&(host||!document.body.contains(GEO.el)))geoDestroy();
 if(!host)return;
 /* Die einfache, selbst gezeichnete Karte erscheint nur, wenn die echte nicht möglich ist (offline, kein WebGL, Ladefehler). */
 if(geoCapable())geoOpen(host);else mapSimple();
}
function mapInit(){
 var cv=$('#mapc');if(!cv)return;
 var ctx=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),w=0,h=0,raf=0,hits=[],ptrs={},tap=null,pinch=0,last=null,vel=null,anim=0,lastTap=0,RAD=Math.PI/180,MAXZ=40;
 var MINI=false,FS=false,STARS=null;
 function miniNow(){var ex=$('#exmap');return !!ex&&ex.classList.contains('mini');}
 function size(){MINI=miniNow();FS=!MINI&&!!$('#exmap');var r=cv.getBoundingClientRect();w=r.width;h=r.height;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);}
 function globe(){return MINI||MS.mode==='globe';}
 function G(){var R=Math.min(w,h)*(MINI?0.36:0.44)*MS.z,l0=MS.lon*RAD,p0=MS.lat*RAD;return {R:R,cx:w/2,cy:FS?h*0.47:h/2,sl0:Math.sin(l0),cl0:Math.cos(l0),sp0:Math.sin(p0),cp0:Math.cos(p0)};}
 function K(){return (w/360)*MS.z*1.35;}
 function mer(lat){return Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,lat))*RAD/2));}
 function proj(lon,lat){
  if(globe()){var g=G(),lr=lon*RAD,pr=lat*RAD,sl=Math.sin(lr),cl=Math.cos(lr),c=cl*g.cl0+sl*g.sl0,s=sl*g.cl0-cl*g.sl0,Z=g.sp0*Math.sin(pr)+g.cp0*Math.cos(pr)*c;
   if(Z<0.03)return null;return [g.cx+g.R*Math.cos(pr)*s,g.cy-g.R*(g.cp0*Math.sin(pr)-g.sp0*Math.cos(pr)*c)];}
  var k=K(),dl=((lon-MS.lon)%360+540)%360-180;return [w/2+dl*k,h/2-(mer(lat)-mer(MS.lat))*57.2958*k];
 }
 function pal(){
  var d=isDark()||(FS&&GS()!=='a');
  return d?{dark:true,sea:'#0f181c',sea2:'#18262d',land:'#33424a',edge:'#46565e',bord:'rgba(255,255,255,.22)',grat:'rgba(255,255,255,.07)',txt:'rgba(255,255,255,.42)',halo:'#0f181c',lab:'#eef3f4',clu:'#e8eef0',cluT:'#172024'}
   :{dark:false,sea:'#cfdfe6',sea2:'#e3eef2',land:'#f5f2ea',edge:'#bdb5a5',bord:'rgba(90,80,60,.35)',grat:'rgba(20,50,70,.10)',txt:'rgba(20,40,50,.45)',halo:'#ffffff',lab:'#10191d',clu:'#22313a',cluT:'#ffffff'};
 }
 function pathRing(r,g,k){
  var i,first=true;
  for(i=0;i<r.n;i++){
   var px,py;
   if(g){var c=r.cl[i]*g.cl0+r.sl[i]*g.sl0,s=r.sl[i]*g.cl0-r.cl[i]*g.sl0,X=r.cp[i]*s,Y=g.cp0*r.sp[i]-g.sp0*r.cp[i]*c,Z=g.sp0*r.sp[i]+g.cp0*r.cp[i]*c;
    if(Z<0){var dd=Math.sqrt(X*X+Y*Y)||1;X/=dd;Y/=dd;}px=g.cx+g.R*X;py=g.cy-g.R*Y;}
   else{px=k.x+r.lon[i]*k.k;py=k.y-(mer(r.lat[i]))*57.2958*k.k;}
   if(first){ctx.moveTo(px,py);first=false;}else{ctx.lineTo(px,py);}
  }
 }
 function drawLines(list,g,off,col,lw){
  var k={k:K(),x:w/2+(off-MS.lon)*K(),y:h/2+mer(MS.lat)*57.2958*K()};
  ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();
  list.forEach(function(r){
   var pen=false,i;
   for(i=0;i<r.n;i++){
    var px,py,vis=true;
    if(g){var c=r.cl[i]*g.cl0+r.sl[i]*g.sl0,s=r.sl[i]*g.cl0-r.cl[i]*g.sl0,Z=g.sp0*r.sp[i]+g.cp0*r.cp[i]*c;vis=Z>0;px=g.cx+g.R*r.cp[i]*s;py=g.cy-g.R*(g.cp0*r.sp[i]-g.sp0*r.cp[i]*c);}
    else{px=k.x+r.lon[i]*k.k;py=k.y-mer(r.lat[i])*57.2958*k.k;}
    if(!vis){pen=false;continue;}
    if(!pen){ctx.moveTo(px,py);pen=true;}else{ctx.lineTo(px,py);}
   }
  });
  ctx.stroke();
 }
 function graticule(g,col){
  var step=MS.z<2.5?30:MS.z<8?10:MS.z<20?5:2,la,lo,pts;
  ctx.strokeStyle=col.grat;ctx.lineWidth=1;ctx.beginPath();
  function seg(f){var pen=false,t;for(t=0;t<=1.0001;t+=0.02){var p=f(t);if(!p){pen=false;continue;}if(!pen){ctx.moveTo(p[0],p[1]);pen=true;}else{ctx.lineTo(p[0],p[1]);}}}
  for(lo=-180;lo<180;lo+=step){(function(L){seg(function(t){return proj(L,-85+170*t);});})(lo);}
  for(la=-80;la<=80;la+=step){(function(A){seg(function(t){return proj(MS.lon-180+360*t,A);});})(la);}
  ctx.stroke();
 }

 function GS(){return 'e';}
 function landPath(g){ctx.beginPath();WORLD.forEach(function(pg){pg.forEach(function(r){pathRing(r,g);ctx.closePath();});});}
 function circ(g,r){ctx.beginPath();ctx.arc(g.cx,g.cy,r,0,6.2832);}
 function globeX(g,col){
   var R=g.R;
   if(FS){if(!STARS){STARS=[];var sd=7,ii;for(ii=0;ii<140;ii++){sd=(sd*9301+49297)%233280;var sx=sd/233280;sd=(sd*9301+49297)%233280;var sy=sd/233280;sd=(sd*9301+49297)%233280;STARS.push([sx,sy,0.4+sd/233280*1.1,0.25+sd/233280*0.55]);}}
    STARS.forEach(function(t){ctx.fillStyle='rgba(255,255,255,'+t[3]+')';ctx.beginPath();ctx.arc(t[0]*w,t[1]*h,t[2],0,6.2832);ctx.fill();});}
   var at=ctx.createRadialGradient(g.cx,g.cy,R*0.96,g.cx,g.cy,R*1.2);at.addColorStop(0,'rgba(95,150,255,.6)');at.addColorStop(0.3,'rgba(70,115,230,.22)');at.addColorStop(1,'rgba(60,100,220,0)');
   ctx.fillStyle=at;ctx.beginPath();ctx.arc(g.cx,g.cy,R*1.2,0,6.2832);ctx.fill();
   ctx.save();ctx.beginPath();ctx.arc(g.cx,g.cy,R,0,6.2832);ctx.clip();
   var sg=ctx.createRadialGradient(g.cx-R*0.38,g.cy-R*0.42,R*0.05,g.cx,g.cy,R*1.02);sg.addColorStop(0,'#2a5db0');sg.addColorStop(0.35,'#173b84');sg.addColorStop(0.75,'#0b214f');sg.addColorStop(1,'#050f2b');
   ctx.fillStyle=sg;ctx.fillRect(g.cx-R,g.cy-R,2*R,2*R);
   ctx.save();ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=1;ctx.setLineDash([3,5]);
   [0,23.44,-23.44,66.56,-66.56].forEach(function(L){var pen=false,t,pp;ctx.beginPath();for(t=-180;t<=180;t+=3){pp=proj(MS.lon+t,L);if(!pp){pen=false;continue;}if(!pen){ctx.moveTo(pp[0],pp[1]);pen=true;}else{ctx.lineTo(pp[0],pp[1]);}}ctx.stroke();});
   ctx.restore();
   ctx.beginPath();WORLD.forEach(function(pg){pg.forEach(function(r){pathRing(r,g);ctx.closePath();});});
   ctx.fillStyle='#3f7a60';ctx.fill('evenodd');
   ctx.save();ctx.clip('evenodd');
   function band(lat,hw,col){
    var t,prev=null,k=R/57.2958;ctx.strokeStyle=col;ctx.lineCap='round';ctx.lineJoin='round';
    for(t=-180;t<=180;t+=4){var pp=proj(MS.lon+t,lat);if(pp){var q1=proj(MS.lon+t,lat+0.6),q2=proj(MS.lon+t,lat-0.6),wd=2*hw*k;if(q1&&q2){wd=Math.hypot(q1[0]-q2[0],q1[1]-q2[1])/1.2*2*hw;}
      if(prev){ctx.lineWidth=Math.max(0.5,wd)+1;ctx.beginPath();ctx.moveTo(prev[0],prev[1]);ctx.lineTo(pp[0],pp[1]);ctx.stroke();}prev=pp;}else{prev=null;}}
   }
   band(0,8,'#2a6e56');
   band(25,12,'#5d8c66');band(25,8.5,'#7d9871');band(25,5.5,'#a39a72');
   band(-23,11,'#5d8c66');band(-23,7.5,'#7d9871');band(-23,4.5,'#a39a72');
   band(68,9,'#6b937c');band(70,5.5,'#97ab9b');
   ctx.restore();
   ctx.lineWidth=0.6;ctx.strokeStyle='rgba(20,60,50,.55)';ctx.stroke();
   WORLD.forEach(function(pg){if(!pg.ice)return;ctx.beginPath();pg.forEach(function(r){pathRing(r,g);ctx.closePath();});ctx.fillStyle='#eaf0f4';ctx.fill('evenodd');});
   drawLines(WB,g,0,'rgba(255,255,255,.3)',MS.z>3?0.9:0.55);
   var ds=ctx.createRadialGradient(g.cx-R*0.42,g.cy-R*0.46,R*0.15,g.cx,g.cy,R*1.04);ds.addColorStop(0,'rgba(255,255,255,.10)');ds.addColorStop(0.4,'rgba(0,10,40,0)');ds.addColorStop(1,'rgba(0,4,20,.7)');
   ctx.fillStyle=ds;ctx.fillRect(g.cx-R,g.cy-R,2*R,2*R);
   var rm=ctx.createRadialGradient(g.cx,g.cy,R*0.82,g.cx,g.cy,R);rm.addColorStop(0,'rgba(110,160,255,0)');rm.addColorStop(1,'rgba(120,170,255,.55)');
   ctx.fillStyle=rm;ctx.fillRect(g.cx-R,g.cy-R,2*R,2*R);
   ctx.restore();
 }
 /* A: Atlas (Papier, Tusche) */
 function globeA(g,col){
  var R=g.R,i;
  ctx.save();ctx.shadowColor='rgba(70,50,25,.38)';ctx.shadowBlur=R*0.2;ctx.shadowOffsetY=R*0.07;circ(g,R);ctx.fillStyle='#d3e0dc';ctx.fill();ctx.restore();
  ctx.save();circ(g,R);ctx.clip();
  var sg=ctx.createRadialGradient(g.cx-R*0.3,g.cy-R*0.35,R*0.05,g.cx,g.cy,R);sg.addColorStop(0,'#eaf1ed');sg.addColorStop(1,'#b8cbc8');ctx.fillStyle=sg;ctx.fillRect(g.cx-R,g.cy-R,2*R,2*R);
  graticule(g,{grat:'rgba(91,74,54,.30)'});
  var PAL=['#ecd4a2','#dcbc8c','#d0d8a6','#e6bda4','#cdd6c6'];
  ctx.lineWidth=Math.max(.6,R*0.005);ctx.strokeStyle='#5b4a36';ctx.lineJoin='round';
  WORLD.forEach(function(pg,j){ctx.beginPath();pg.forEach(function(r){pathRing(r,g);ctx.closePath();});ctx.fillStyle=pg.ice?'#f6f2e8':PAL[j%5];ctx.fill('evenodd');ctx.stroke();});
  drawLines(WB,g,0,'rgba(120,90,60,.5)',MS.z>3?0.8:0.5);
  var sh=ctx.createRadialGradient(g.cx-R*0.25,g.cy-R*0.3,R*0.4,g.cx,g.cy,R*1.02);sh.addColorStop(0,'rgba(255,248,230,0)');sh.addColorStop(1,'rgba(80,55,25,.34)');ctx.fillStyle=sh;ctx.fillRect(g.cx-R,g.cy-R,2*R,2*R);
  ctx.restore();
  ctx.strokeStyle='#5b4a36';ctx.lineWidth=Math.max(1,R*0.011);circ(g,R);ctx.stroke();
  if(R>55){ctx.lineWidth=Math.max(.5,R*0.005);circ(g,R+R*0.045);ctx.stroke();
   ctx.lineWidth=Math.max(.6,R*0.006);ctx.beginPath();
   for(i=0;i<72;i++){var an=i*5*RAD,ln=(i%6===0?R*0.085:R*0.045),c1=Math.cos(an),s1=Math.sin(an),r0=R+R*0.045;ctx.moveTo(g.cx+c1*r0,g.cy+s1*r0);ctx.lineTo(g.cx+c1*(r0+ln),g.cy+s1*(r0+ln));}
   ctx.stroke();}
 }
 /* B: Punktraster */
 function buildDots(){
  var mc=document.createElement('canvas');mc.width=1440;mc.height=720;var c=mc.getContext('2d');c.fillStyle='#000';
  [-360,0,360].forEach(function(off){c.beginPath();WORLD.forEach(function(pg){pg.forEach(function(r){var i;for(i=0;i<r.n;i++){var x=(r.lon[i]+off+180)*4,y=(90-r.lat[i])*4;if(i){c.lineTo(x,y);}else{c.moveTo(x,y);}}c.closePath();});});c.fill('evenodd');});
  var d=c.getImageData(0,0,1440,720).data;
  function lvl(step){var out=[],la,lo;for(la=-84;la<=84;la+=step){var st=step/Math.max(0.2,Math.cos(la*RAD));for(lo=-180;lo<180;lo+=st){var x=Math.floor((lo+180)*4),y=Math.floor((90-la)*4);if(d[(y*1440+x)*4+3]>128){var lr=lo*RAD,pr=la*RAD;out.push([Math.sin(lr),Math.cos(lr),Math.sin(pr),Math.cos(pr)]);}}}return out;}
  DOTS=[lvl(2.4),lvl(1.2)];
 }
 function globeB(g,col){
  var R=g.R,dk=col.dark,i,fine=MS.z>=3;
  if(!DOTS)buildDots();
  if(dk){var gl=ctx.createRadialGradient(g.cx,g.cy,R*0.8,g.cx,g.cy,R*1.4);gl.addColorStop(0,'rgba(60,170,230,.20)');gl.addColorStop(1,'rgba(60,170,230,0)');ctx.fillStyle=gl;circ(g,R*1.4);ctx.fill();}
  var dg=ctx.createRadialGradient(g.cx-R*0.3,g.cy-R*0.35,R*0.1,g.cx,g.cy,R);dg.addColorStop(0,dk?'rgba(120,200,255,.10)':'rgba(30,70,110,.05)');dg.addColorStop(1,dk?'rgba(20,60,110,.18)':'rgba(30,70,110,.10)');
  circ(g,R);ctx.fillStyle=dg;ctx.fill();ctx.lineWidth=1;ctx.strokeStyle=dk?'rgba(150,215,255,.35)':'rgba(30,70,110,.3)';ctx.stroke();
  var set=DOTS[fine?1:0],r=Math.max(.7,R*(fine?0.0042:0.0085)),B3=[[],[],[]];
  for(i=0;i<set.length;i++){var q=set[i],c=q[1]*g.cl0+q[0]*g.sl0,Z=g.sp0*q[2]+g.cp0*q[3]*c;if(Z<=0.02)continue;var sx=q[3]*(q[0]*g.cl0-q[1]*g.sl0),sy=g.cp0*q[2]-g.sp0*q[3]*c;B3[Z>0.6?0:Z>0.3?1:2].push(g.cx+R*sx,g.cy-R*sy);}
  var al=dk?[.95,.6,.28]:[.9,.55,.25],cl=dk?'190,228,255':'23,58,94',b;
  for(b=0;b<3;b++){var L=B3[b];ctx.fillStyle='rgba('+cl+','+al[b]+')';ctx.beginPath();for(i=0;i<L.length;i+=2){ctx.moveTo(L[i]+r,L[i+1]);ctx.arc(L[i],L[i+1],b===2?r*0.75:r,0,6.2832);}ctx.fill();}
 }
 /* C: Linienrelief */
 function globeC(g,col){
  var R=g.R,dk=col.dark,la,lo;
  var dg=ctx.createRadialGradient(g.cx-R*0.3,g.cy-R*0.35,R*0.1,g.cx,g.cy,R);dg.addColorStop(0,dk?'#18222f':'#fffdf8');dg.addColorStop(1,dk?'#0a0f16':'#eee8da');
  ctx.save();if(!dk){ctx.shadowColor='rgba(30,40,60,.25)';ctx.shadowBlur=R*0.16;ctx.shadowOffsetY=R*0.05;}circ(g,R);ctx.fillStyle=dg;ctx.fill();ctx.restore();
  ctx.save();circ(g,R);ctx.clip();
  var lg=ctx.createLinearGradient(0,g.cy-R,0,g.cy+R);
  if(dk){lg.addColorStop(0,'#f6e3b4');lg.addColorStop(0.55,'#eda780');lg.addColorStop(1,'#d9667a');}else{lg.addColorStop(0,'#233456');lg.addColorStop(0.6,'#7b4f6b');lg.addColorStop(1,'#c0583e');}
  landPath(g);
  ctx.save();ctx.clip('evenodd');
  ctx.strokeStyle=lg;ctx.lineWidth=Math.max(.55,R*0.0085);ctx.lineCap='round';
  var st=MS.z<3?2.4:MS.z<8?1.2:0.6;ctx.beginPath();
  for(la=-88;la<=88;la+=st){var pen=false;for(lo=-180;lo<=180;lo+=3){var p=proj(MS.lon+lo,la);if(!p){pen=false;continue;}if(!pen){ctx.moveTo(p[0],p[1]);pen=true;}else{ctx.lineTo(p[0],p[1]);}}}
  ctx.stroke();ctx.restore();
  landPath(g);ctx.globalAlpha=0.9;ctx.lineWidth=Math.max(.7,R*0.0065);ctx.strokeStyle=lg;ctx.stroke();ctx.globalAlpha=1;
  ctx.restore();
  ctx.lineWidth=1;ctx.strokeStyle=dk?'rgba(240,215,170,.3)':'rgba(30,50,80,.3)';circ(g,R);ctx.stroke();
 }

 /* E: Erde (berechnete Textur mit Licht, Wolken, Atmosphaere) */
 var TEX=null,CLD=null,TW=1536,TH=768,TBUILD=0,OC=null,OCD=null;
 function maskData(Wm,Hm){
  var mc=document.createElement('canvas');mc.width=Wm;mc.height=Hm;var c=mc.getContext('2d');c.fillStyle='#000';var kx=Wm/360,ky=Hm/180;
  [-360,0,360].forEach(function(off){c.beginPath();WORLD.forEach(function(pg){pg.forEach(function(r){var i;for(i=0;i<r.n;i++){var x=(r.lon[i]+off+180)*kx,y=(90-r.lat[i])*ky;if(i){c.lineTo(x,y);}else{c.moveTo(x,y);}}c.closePath();});});c.fill('evenodd');});
  return c.getImageData(0,0,Wm,Hm).data;
 }
 function hsh(x,y,sd){var h=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(sd,1442695041))|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295;}
 function vn(x,y,px,sd){var ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);var x0=((ix%px)+px)%px,x1=(x0+1)%px,a=hsh(x0,iy,sd),b=hsh(x1,iy,sd),c=hsh(x0,iy+1,sd),d=hsh(x1,iy+1,sd);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;}
 function fbm(x,y,px,oc,sd){var t=0,am=0.5,f=1,k;for(k=0;k<oc;k++){t+=am*vn(x*f,y*f,px*f,sd+k);am*=0.5;f*=2;}return t;}
 function sm(a,b,x){var t=(x-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t);}
 function mix3(a,b,t,o){o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t;}
 function buildTex(){
  var W=TW,H=TH,N=W*H,md=maskData(W,H),i,j,land=new Uint8Array(N),bl=new Float32Array(N),tmp=new Float32Array(N);
  for(i=0;i<N;i++){land[i]=md[i*4+3]>110?1:0;bl[i]=land[i];}
  function box(src,dst,horiz,r){var x,y,k,sum,cnt=2*r+1;
   for(y=0;y<H;y++){for(x=0;x<W;x++){sum=0;for(k=-r;k<=r;k++){var xx=horiz?((x+k)%W+W)%W:x,yy=horiz?y:Math.max(0,Math.min(H-1,y+k));sum+=src[yy*W+xx];}dst[y*W+x]=sum/cnt;}}}
  box(bl,tmp,true,5);box(tmp,bl,false,5);box(bl,tmp,true,4);box(tmp,bl,false,4);
  TEX=new Uint8ClampedArray(N*4);CLD=new Uint8Array(N);
  var GR=[112,146,76],FO=[52,96,60],JU=[30,92,58],DE=[196,170,116],ST=[168,160,106],TU=[140,152,128],IC=[238,243,247],RK=[122,110,98],SN=[246,248,250],o=[0,0,0],t2=[0,0,0];
  var DEEP=[7,34,82],SHELF=[44,130,170];
  for(j=0;j<H;j++){var lat=90-(j+0.5)/H*180,al=Math.abs(lat);
   for(i=0;i<W;i++){var idx=j*W+i,x1=i/W,y1=j/H,p=idx*4;
    var cl=fbm(x1*5,y1*2.5,5,4,31);CLD[idx]=Math.round(255*sm(0.46+0.1*(1-Math.min(1,al/55)),0.74,cl+0.1*Math.cos((al-8)*0.09))*sm(88,78,al));
    if(land[idx]){
     var n1=fbm(x1*8,y1*4,8,3,11),n2=fbm(x1*64,y1*32,64,3,17),mt=fbm(x1*20,y1*10,20,4,23),lon=i/W*360-180;
     var d=Math.exp(-Math.pow((al-24)/9.5,2))*(0.35+1.2*n1);d=d>1?1:d;
     var w=Math.exp(-Math.pow(lat/11,2))*(0.45+0.9*n1);w=w>1?1:w;
     var bo=sm(44,58,al)*(1-d),tu=sm(60,70,al),ic=sm(68+6*n1,80,al);
     o[0]=GR[0];o[1]=GR[1];o[2]=GR[2];
     mix3(o,ST,sm(0.2,0.7,d)*0.55,o);mix3(o,DE,sm(0.45,1,d),o);mix3(o,FO,bo*0.75,o);mix3(o,JU,w*0.85*(1-d),o);mix3(o,TU,tu,o);
     var m=sm(0.6,0.78,mt)*(0.35+0.65*sm(0.35,0.6,n1));mix3(o,RK,m*0.7,o);
     var snow=m*sm(0.7,0.82,mt)*(al>25?1:0.5);mix3(o,SN,snow*0.8,o);
     var iceF=ic;if(lat<-62)iceF=1;if(lat>60&&lat<84&&lon>-74&&lon<-12)iceF=Math.max(iceF,0.92);iceF=Math.max(iceF,sm(74,84,lat)*0.7);
     mix3(o,IC,iceF,o);
     var sh=0.84+0.34*n2+0.1*(hsh(i,j,5)-0.5);TEX[p]=o[0]*sh;TEX[p+1]=o[1]*sh;TEX[p+2]=o[2]*sh;TEX[p+3]=255;
    }else{
     var m2=bl[idx],t=sm(0.05,0.65,m2),v=fbm(x1*6,y1*3,6,3,41);
     var dp=1-0.35*v;o[0]=DEEP[0]*dp+4;o[1]=DEEP[1]*dp+8;o[2]=DEEP[2]*dp+12;
     mix3(o,SHELF,t*0.6,o);
     if(lat<-66||lat>80){mix3(o,IC,sm(-66,-74,-Math.abs(lat)*(lat<0?1:-1))*0,o);}
     TEX[p]=o[0];TEX[p+1]=o[1];TEX[p+2]=o[2];TEX[p+3]=0;
    }
   }}
 }
 function drawStars(){if(!STARS){STARS=[];var sd=7,ii;for(ii=0;ii<140;ii++){sd=(sd*9301+49297)%233280;var sx=sd/233280;sd=(sd*9301+49297)%233280;var sy=sd/233280;sd=(sd*9301+49297)%233280;STARS.push([sx,sy,0.4+sd/233280*1.1,0.25+sd/233280*0.55]);}}
  STARS.forEach(function(t){ctx.fillStyle='rgba(255,255,255,'+t[3]+')';ctx.beginPath();ctx.arc(t[0]*w,t[1]*h,t[2],0,6.2832);ctx.fill();});}
 function globeE(g,col){
  var R=g.R,x,y;
  if(FS)drawStars();
  var at=ctx.createRadialGradient(g.cx,g.cy,R*0.97,g.cx,g.cy,R*1.22);at.addColorStop(0,'rgba(100,160,255,.55)');at.addColorStop(0.3,'rgba(70,120,235,.2)');at.addColorStop(1,'rgba(60,100,220,0)');
  ctx.fillStyle=at;circ(g,R*1.22);ctx.fill();
  if(!TEX){circ(g,R);ctx.fillStyle='#0c2f66';ctx.fill();if(!TBUILD){TBUILD=1;setTimeout(function(){try{buildTex();}catch(e){TEX=null;}req();},30);}return;}
  var x0=Math.max(0,Math.floor(g.cx-R)),x1=Math.min(Math.ceil(w),Math.ceil(g.cx+R)),y0=Math.max(0,Math.floor(g.cy-R)),y1=Math.min(Math.ceil(h),Math.ceil(g.cy+R)),rw=Math.round(x1-x0),rh=Math.round(y1-y0);
  if(rw<=0||rh<=0)return;
  if(!OC||OC.width!==rw||OC.height!==rh){OC=document.createElement('canvas');OC.width=rw;OC.height=rh;OCD=OC.getContext('2d').createImageData(rw,rh);}
  var d=OCD.data,sp0=g.sp0,cp0=g.cp0,lon0=MS.lon,T=TEX,C=CLD,W=TW,H=TH,iR=1/R,
      Lx=-0.42,Ly=0.5,Lz=0.76,ln=Math.sqrt(Lx*Lx+Ly*Ly+Lz*Lz);Lx/=ln;Ly/=ln;Lz/=ln;
  var hx=Lx,hy=Ly,hz=Lz+1,hn=Math.sqrt(hx*hx+hy*hy+hz*hz);hx/=hn;hy/=hn;hz/=hn;
  var bil=R>150,R2D=57.29578,k=0;
  for(y=0;y<rh;y++){
   var ny=(g.cy-(y0+y+0.5))*iR;
   for(x=0;x<rw;x++,k+=4){
    var nx=(x0+x+0.5-g.cx)*iR,r2=nx*nx+ny*ny;
    if(r2>=1){d[k+3]=0;continue;}
    var nz=Math.sqrt(1-r2),sp=ny*cp0+nz*sp0,zc=nz*cp0-ny*sp0,lat=Math.asin(sp>1?1:sp<-1?-1:sp)*R2D,lon=lon0+Math.atan2(nx,zc)*R2D;
    var u=(lon+180)/360*W;u-=Math.floor(u/W)*W;var v=(90-lat)/180*H;if(v<0)v=0;if(v>H-1.001)v=H-1.001;
    var iu=u|0,iv=v|0,ti=(iv*W+iu),r,gg,b,isLand,cv;
    if(bil){var fu=u-iu,fv=v-iv,i2=(iu+1)%W,t00=ti*4,t10=(iv*W+i2)*4,t01=((iv+1)*W+iu)*4,t11=((iv+1)*W+i2)*4,w00=(1-fu)*(1-fv),w10=fu*(1-fv),w01=(1-fu)*fv,w11=fu*fv;
     r=T[t00]*w00+T[t10]*w10+T[t01]*w01+T[t11]*w11;gg=T[t00+1]*w00+T[t10+1]*w10+T[t01+1]*w01+T[t11+1]*w11;b=T[t00+2]*w00+T[t10+2]*w10+T[t01+2]*w01+T[t11+2]*w11;
     isLand=T[t00+3]>128;cv=(C[ti]*w00+C[iv*W+i2]*w10+C[(iv+1)*W+iu]*w01+C[(iv+1)*W+i2]*w11)/255;}
    else{var t4=ti*4;r=T[t4];gg=T[t4+1];b=T[t4+2];isLand=T[t4+3]>128;cv=C[ti]/255;}
    var df=nx*Lx+ny*Ly+nz*Lz,lt=df+0.08;lt=lt<0?0:lt;var shd=0.17+0.86*Math.pow(lt,0.72);if(lt>1)lt=1;
    r*=shd;gg*=shd;b*=shd;
    if(!isLand){var hh=nx*hx+ny*hy+nz*hz;if(hh>0){var sc=Math.pow(hh,260)*0.55;r+=sc*255;gg+=sc*250;b+=sc*235;}}
    if(cv>0.02){var cs=0.3+0.8*lt,ca=cv*0.78;r=r*(1-ca)+245*cs*ca;gg=gg*(1-ca)+248*cs*ca;b=b*(1-ca)+252*cs*ca;}
    var rim=1-nz,f=rim*rim*rim*1.5,f2=Math.pow(rim,2.2)*0.55;if(f>1)f=1;
    r=r*(1-f2*0.6)+95*f*0.9;gg=gg*(1-f2*0.55)+150*f*0.9;b=b*(1-f2*0.3)+255*f*0.9;
    var rr=Math.sqrt(r2),aa=(1-rr)*R;aa=aa>1?1:aa;
    d[k]=r>255?255:r;d[k+1]=gg>255?255:gg;d[k+2]=b>255?255:b;d[k+3]=aa*255;
   }
  }
  OC.getContext('2d').putImageData(OCD,0,0);ctx.drawImage(OC,x0,y0);
  ctx.save();circ(g,R);ctx.clip();
  if(MS.z>=1.5){drawLines(WB,g,0,'rgba(255,255,255,'+(MS.z>4?0.42:0.26)+')',MS.z>3?0.8:0.5);}
  if(MS.z>=3){landPath(g);ctx.lineWidth=0.7;ctx.strokeStyle='rgba(255,255,255,.3)';ctx.stroke();}
  ctx.restore();
 }
 function drawBase(col){
  var g,i;
  if(globe()){
   g=G();
   globeE(g,col);
  }else{
   var k=K(),o;
   ctx.fillStyle=col.sea;ctx.fillRect(0,0,w,h);graticule(null,col);
   ctx.fillStyle=col.land;ctx.strokeStyle=col.edge;ctx.lineWidth=0.7;
   for(o=-2;o<=2;o++){
    var off=o*360,kx=w/2+(off-MS.lon)*k;
    if(kx+(-200)*k>w||kx+200*k<0)continue;
    var kk={k:k,x:kx,y:h/2+mer(MS.lat)*57.2958*k};
    WORLD.forEach(function(pg){ctx.beginPath();pg.forEach(function(r){pathRing(r,null,kk);ctx.closePath();});ctx.fill('evenodd');ctx.stroke();});
    drawLines(WB,null,off,col.bord,MS.z>3?0.9:0.6);
   }
  }
 }
 function spaced(t,x,y,sp){var i,tw=0,ws=[];for(i=0;i<t.length;i++){ws.push(ctx.measureText(t[i]).width);tw+=ws[i]+sp;}tw-=sp;var cx=x-tw/2;ctx.textAlign='left';for(i=0;i<t.length;i++){ctx.fillText(t[i],cx,y);cx+=ws[i]+sp;}ctx.textAlign='center';}
 var OCEAN={'Atlantik':1,'Pazifik':1,'Indischer Ozean':1};
 function drawLabels(col){
  if(MS.z>=3.4||MINI)return;
  var gl=globe();ctx.textAlign='center';ctx.textBaseline='middle';
  CONT.forEach(function(c){var p=proj(c[2],c[1]);if(p&&gl){var gg=G();if(Math.hypot(p[0]-gg.cx,p[1]-gg.cy)>gg.R*0.74)p=null;}
   if(p&&p[0]>10&&p[0]<w-10&&p[1]>10&&p[1]<h-10){
    var t=trs(c[0]);
    if(gl){ctx.shadowColor='rgba(0,15,45,.85)';ctx.shadowBlur=5;var ga=GS()==='a';if(OCEAN[c[0]]){ctx.font='italic 600 13px Georgia,serif';ctx.fillStyle=ga?'rgba(70,110,120,.9)':'rgba(255,255,255,.45)';ctx.fillText(t,p[0],p[1]);}else{ctx.font='700 11px system-ui,sans-serif';ctx.fillStyle=ga?'rgba(80,60,35,.9)':'rgba(255,255,255,.72)';spaced(t.toUpperCase(),p[0],p[1],3.5);}}
    else{ctx.font='italic 400 13px Georgia,serif';ctx.fillStyle=col.txt;ctx.fillText(t,p[0],p[1]);}
    ctx.shadowColor='transparent';ctx.shadowBlur=0;
   }});
 }
 function drawMarkers(col){
  if(MINI){var q=0;B.forEach(function(b){if(b.lat==null)return;var p=proj(b.lon,b.lat);if(!p)return;var cc=ERC[mapEra(b)]||'#C2452B';if(GS()==='a'){ctx.beginPath();ctx.arc(p[0],p[1],3,0,6.2832);ctx.fillStyle='#b3402a';ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle='#fbf5e6';ctx.stroke();}else{var gr=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],8);gr.addColorStop(0,cc+'dd');gr.addColorStop(1,cc+'00');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(p[0],p[1],8,0,6.2832);ctx.fill();ctx.beginPath();ctx.arc(p[0],p[1],2.3,0,6.2832);ctx.fillStyle='#fff';ctx.fill();ctx.beginPath();ctx.arc(p[0],p[1],1.5,0,6.2832);ctx.fillStyle=cc;ctx.fill();}});hits=[];return;}
  var cells={},CS=MS.z>=6?26:42,rects=[];hits=[];
  B.forEach(function(b){if(b.lat==null||!mapOn(b))return;var p=proj(b.lon,b.lat);if(!p||p[0]<-20||p[0]>w+20||p[1]<-20||p[1]>h+20)return;
   var key=Math.floor(p[0]/CS)+','+Math.floor(p[1]/CS),c=cells[key];if(!c){c=cells[key]={x:0,y:0,n:0,ids:[],lon:0,lat:0,b:b};}c.x+=p[0];c.y+=p[1];c.n++;c.ids.push(b.id);c.lon+=b.lon;c.lat+=b.lat;});
  var list=Object.keys(cells).map(function(k){var c=cells[k];c.x/=c.n;c.y/=c.n;c.lon/=c.n;c.lat/=c.n;return c;});
  list.sort(function(a,b){return (a.ids.indexOf(MS.sel)>=0)-(b.ids.indexOf(MS.sel)>=0);});
  ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=5;ctx.shadowOffsetY=1.5;
  list.forEach(function(c){
   var sel=c.ids.indexOf(MS.sel)>=0;
   if(c.n>1){var r=11+Math.min(8,Math.log(c.n)*3.2);ctx.beginPath();ctx.arc(c.x,c.y,r,0,6.2832);ctx.fillStyle=col.clu;ctx.fill();ctx.shadowColor='transparent';ctx.lineWidth=2;ctx.strokeStyle=col.dark?'#0f181c':'#fff';ctx.stroke();
    ctx.fillStyle=col.cluT;ctx.font='700 12px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(c.n),c.x,c.y+0.5);ctx.shadowColor='rgba(0,0,0,.35)';hits.push({x:c.x,y:c.y,r:r+4,c:c});}
   else{
    var cc=ERC[mapEra(c.b)]||'#C2452B';
    if(globe()&&GS()==='b'){var tt=((performance.now()+c.x*13)%2000)/2000;ctx.save();ctx.shadowColor='transparent';ctx.beginPath();ctx.arc(c.x,c.y,7+16*tt,0,6.2832);ctx.strokeStyle=cc;ctx.globalAlpha=0.7*(1-tt);ctx.lineWidth=1.6;ctx.stroke();ctx.restore();}
    if(sel){ctx.shadowColor='transparent';ctx.beginPath();ctx.arc(c.x,c.y,17,0,6.2832);ctx.fillStyle=cc+'44';ctx.fill();ctx.shadowColor='rgba(0,0,0,.35)';}
    ctx.beginPath();ctx.arc(c.x,c.y,sel?9:6.5,0,6.2832);ctx.fillStyle=cc;ctx.fill();ctx.shadowColor='transparent';ctx.lineWidth=sel?3:2.2;ctx.strokeStyle=(globe()&&GS()==='a')?'#fbf5e6':'#fff';ctx.stroke();ctx.shadowColor='rgba(0,0,0,.35)';
    hits.push({x:c.x,y:c.y,r:15,c:c});
   }
  });
  ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;
  if(MS.z>=2.6){
   ctx.font='600 12px system-ui,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.lineJoin='round';
   list.forEach(function(c){var r=c.n>1?20:10;rects.push({a:c.x-r,b:c.y-r,c:c.x+r,d:c.y+r,o:c});});
   list.sort(function(a,b){return (b.ids.indexOf(MS.sel)>=0)-(a.ids.indexOf(MS.sel)>=0);});
   list.forEach(function(c){
    if(c.n>1)return;var t=trs(c.b.name);if(t.length>26)t=t.slice(0,25)+'…';
    var tw=ctx.measureText(t).width,y=c.y,j,sides=[c.x+11,c.x-11-tw],si,done=false;
    for(si=0;si<2&&!done;si++){
     var x=sides[si],rc={a:x-3,b:y-9,c:x+tw+3,d:y+9},ok=x>4&&x+tw<w-4&&y>10&&y<h-10;
     for(j=0;j<rects.length&&ok;j++){var q=rects[j];if(q.o===c)continue;if(rc.a<q.c&&rc.c>q.a&&rc.b<q.d&&rc.d>q.b)ok=false;}
     if(ok){rects.push(rc);hits.push({rect:rc,x:c.x,y:c.y,r:0,c:c});ctx.lineWidth=3.5;ctx.strokeStyle=col.halo;ctx.strokeText(t,x,y);ctx.fillStyle=col.lab;ctx.fillText(t,x,y);done=true;}
    }
   });
  }
 }
 function draw(){
  raf=0;var col=pal();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  if(!globe()){ctx.fillStyle=col.sea;ctx.fillRect(0,0,w,h);}
  if(WORLD&&WORLD.length){drawBase(col);drawLabels(col);}drawMarkers(col);
 }
 function req(){if(!raf){raf=requestAnimationFrame(draw);}}
 MAPDRAW=req;
 function card(id){var b=byId(id),el=$('#mapcard');if(!el)return;if(!b){el.innerHTML='';return;}el.innerHTML=rowB(b,b.addr);trNode(el);}
 function clampLat(){MS.lat=Math.max(-82,Math.min(82,MS.lat));while(MS.lon>180)MS.lon-=360;while(MS.lon<-180)MS.lon+=360;}
 function zoom(f){MS.z=Math.max(1,Math.min(MAXZ,MS.z*f));req();}
 function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
 function fly(lon,lat,z,ms){
  var s0={lon:MS.lon,lat:MS.lat,z:MS.z},dl=((lon-s0.lon)%360+540)%360-180,t0=performance.now();ms=ms||420;
  var id=++anim;
  (function step(now){if(id!==anim)return;var t=Math.min(1,(now-t0)/ms),e=ease(t);MS.lon=s0.lon+dl*e;MS.lat=s0.lat+(lat-s0.lat)*e;MS.z=s0.z*Math.pow(z/s0.z,e);clampLat();draw();if(t<1){requestAnimationFrame(step);}})(t0);
 }
 function pan(dx,dy){
  if(globe()){var g=G(),dg=57.2958/g.R;MS.lon-=dx*dg/Math.max(.25,g.cp0);MS.lat+=dy*dg;}
  else{var k=K(),ps=mer(MS.lat)+dy/(57.2958*k);MS.lon-=dx/k;MS.lat=(2*Math.atan(Math.exp(ps))-Math.PI/2)/RAD;}
  clampLat();
 }
 function pos(e){var r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
 function coast(){
  if(!vel)return;var id=++anim,vx=vel.x,vy=vel.y,tl=performance.now();
  (function step(now){if(id!==anim)return;var dt=Math.min(40,now-tl);tl=now;pan(vx*dt,vy*dt);var f=Math.pow(0.94,dt/16);vx*=f;vy*=f;draw();if(Math.abs(vx)+Math.abs(vy)>0.02){requestAnimationFrame(step);}})(tl);
 }
 cv.addEventListener('pointerdown',function(e){try{cv.setPointerCapture(e.pointerId);}catch(x){}anim++;var p=pos(e);ptrs[e.pointerId]=p;tap={x:p.x,y:p.y,t:Date.now(),mv:0};pinch=0;vel=null;last={x:p.x,y:p.y,t:performance.now()};});
 cv.addEventListener('pointermove',function(e){
  var o=ptrs[e.pointerId];if(!o)return;var p=pos(e),ids=Object.keys(ptrs);
  if(ids.length>=2){var q=ptrs[ids[0]===String(e.pointerId)?ids[1]:ids[0]],d=Math.hypot(p.x-q.x,p.y-q.y);if(pinch>0){zoom(d/pinch);}pinch=d;ptrs[e.pointerId]=p;if(tap)tap.mv=99;return;}
  var dx=p.x-o.x,dy=p.y-o.y;if(tap)tap.mv+=Math.abs(dx)+Math.abs(dy);
  var now=performance.now(),dt=Math.max(1,now-last.t);vel={x:vel?vel.x*0.5+dx/dt*0.5:dx/dt,y:vel?vel.y*0.5+dy/dt*0.5:dy/dt};last={x:p.x,y:p.y,t:now};
  pan(dx,dy);ptrs[e.pointerId]=p;req();
 });
 function up(e){
  var p=pos(e),was=Object.keys(ptrs).length;delete ptrs[e.pointerId];pinch=0;
  if(tap&&tap.mv<8&&Date.now()-tap.t<400&&Object.keys(ptrs).length===0&&was===1){
   var best=null,bd=1e9;hits.forEach(function(hh){var d;if(hh.rect){var q=hh.rect;if(p.x>=q.a-4&&p.x<=q.c+4&&p.y>=q.b-6&&p.y<=q.d+6){d=20;}else return;if(bd>d&&!best){bd=d;best=hh;}return;}d=Math.hypot(hh.x-p.x,hh.y-p.y);if(d<hh.r&&d<bd){bd=d;best=hh;}});
   if(best){var c=best.c;if(c.n>1){fly(c.lon,c.lat,Math.min(MAXZ,MS.z*2.6));}else{MS.sel=c.ids[0];card(MS.sel);req();}}
   else{var now=Date.now();if(now-lastTap<320){fly(MS.lon,MS.lat,Math.min(MAXZ,MS.z*2));lastTap=0;}else{lastTap=now;}MS.sel=null;card(null);req();}
   vel=null;
  }else if(vel&&Object.keys(ptrs).length===0&&performance.now()-last.t<80&&Math.hypot(vel.x,vel.y)>0.12){coast();}
  tap=null;
 }
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(e){delete ptrs[e.pointerId];pinch=0;tap=null;});
 cv.addEventListener('wheel',function(e){e.preventDefault();zoom(Math.exp(-e.deltaY*0.0015));},{passive:false});
 size();card(MS.sel);req();
 MS.resize=function(){size();req();};MS.redraw=req;
 var sid=(MS.spin=(MS.spin||0)+1),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,tl0=performance.now(),lastD=tl0;
 (function spin(now){if(sid!==MS.spin||$('#mapc')!==cv)return;var dt=Math.min(50,now-tl0);tl0=now;if(!document.hidden&&(MINI||(globe()&&GS()==='b'))){if(now-lastD>30){if(MINI&&!rm){MS.lon+=(now-lastD)*0.007;clampLat();}lastD=now;draw();}}requestAnimationFrame(spin);})(tl0);
 window.addEventListener('resize',function(){if($('#mapc')===cv){size();req();}});
 MS.zoomBy=function(f){if(f==='home'){fly(12,38,1,500);}else{fly(MS.lon,MS.lat,Math.max(1,Math.min(MAXZ,MS.z*f)),240);}};
}
var h0='';try{h0=location.hash.slice(1);}catch(e){}
show(h0&&html(h0)!==null?h0:'heute',true);
}

(function(){
 var LG=detectLang();
 function j(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.json();}).catch(function(){return [];});}
 var q='?v='+APP_VERSION;
 try{document.documentElement.lang=LG;}catch(e){}
 Promise.all([j(DP+'buildings.json'+q),j(DP+'architects.json'+q),j(DP+'models.json'+q),j(DP+'texts.de.json'+q),LG==='de'?Promise.resolve({}):j(DP+'texts.'+LG+'.json'+q),j(DP+'photos.json'+q),j(DP+'arch.de.json'+q)]).then(function(r){
  var PH=r[5]&&!r[5].length?r[5]:{},AI=r[6]&&!r[6].length?r[6]:{};
  (r[0]||[]).forEach(function(b){b.photos=(b.photo?[b.photo]:[]).concat(PH[b.id]||[]).slice(0,5);});
  (r[1]||[]).forEach(function(a){a.info=AI[a.id]||null;});
  start(r[0],r[1],r[2],(r[3]&&!r[3].length)?r[3]:{},(r[4]&&!r[4].length)?r[4]:{},LG);});
 try{if('serviceWorker' in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('sw.js?v='+APP_VERSION+'&p='+encodeURIComponent(DP)).catch(function(){});}}catch(e){}
})();

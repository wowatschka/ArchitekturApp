function start(GEN,GENA,MAN){
'use strict';
function S(inner){return '<svg class="ill" viewBox="0 0 320 230" aria-hidden="true" focusable="false"><rect class="f-ground" x="-500" y="196" width="1320" height="400"/>'+inner+'</svg>';}
var ILL={};
ILL['holstentor']=S(
'<rect class="f-brick" x="44" y="70" width="86" height="126"/><rect class="f-brick" x="190" y="70" width="86" height="126"/>'+
'<rect class="f-brick" x="130" y="96" width="60" height="100"/><polygon class="f-brick" points="130,96 160,62 190,96"/>'+
'<polygon class="f-patina" points="38,72 136,72 87,12"/><polygon class="f-patina" points="184,72 282,72 233,12"/>'+
'<rect class="f-stone" x="44" y="104" width="86" height="4"/><rect class="f-stone" x="190" y="104" width="86" height="4"/><rect class="f-stone" x="130" y="122" width="60" height="4"/>'+
'<circle class="f-sky" cx="160" cy="86" r="6"/><path class="f-ink" d="M144 196V162a16 16 0 0 1 32 0V196z"/>'+
'<rect class="f-ink" x="83" y="120" width="8" height="22" rx="4"/><rect class="f-ink" x="83" y="156" width="8" height="22" rx="4"/>'+
'<rect class="f-ink" x="229" y="120" width="8" height="22" rx="4"/><rect class="f-ink" x="229" y="156" width="8" height="22" rx="4"/>');
ILL['marienkirche']=S(
'<polygon class="f-patina" points="64,50 116,50 90,4"/><polygon class="f-patina" points="204,50 256,50 230,4"/>'+
'<rect class="f-brick" x="70" y="50" width="40" height="146"/><rect class="f-brick" x="210" y="50" width="40" height="146"/>'+
'<polygon class="f-brick" points="110,196 110,98 160,60 210,98 210,196"/>'+
'<polygon class="f-brick" points="34,196 34,140 70,118 70,196"/><polygon class="f-brick" points="286,196 286,140 250,118 250,196"/>'+
'<path class="f-sky" d="M82 142V112a8 8 0 0 1 16 0V142z"/><path class="f-sky" d="M222 142V112a8 8 0 0 1 16 0V142z"/>'+
'<path class="f-sky" d="M82 182V160a8 8 0 0 1 16 0V182z"/><path class="f-sky" d="M222 182V160a8 8 0 0 1 16 0V182z"/>'+
'<path class="f-sky" d="M122 176V146a7 7 0 0 1 14 0V176z"/><path class="f-sky" d="M184 176V146a7 7 0 0 1 14 0V176z"/>'+
'<circle class="f-sky" cx="160" cy="98" r="10"/><path class="f-ink" d="M150 196V182a10 10 0 0 1 20 0V196z"/>');
ILL['rathaus']=S(
'<rect class="f-brick" x="26" y="66" width="268" height="130"/>'+
'<rect class="f-brick" x="56" y="40" width="26" height="26"/><rect class="f-brick" x="147" y="40" width="26" height="26"/><rect class="f-brick" x="238" y="40" width="26" height="26"/>'+
'<polygon class="f-patina" points="52,40 86,40 69,6"/><polygon class="f-patina" points="143,40 177,40 160,4"/><polygon class="f-patina" points="234,40 268,40 251,6"/>'+
'<g class="f-sky"><circle cx="60" cy="94" r="7"/><circle cx="100" cy="94" r="7"/><circle cx="140" cy="94" r="7"/><circle cx="180" cy="94" r="7"/><circle cx="220" cy="94" r="7"/><circle cx="260" cy="94" r="7"/>'+
'<circle cx="80" cy="118" r="7"/><circle cx="120" cy="118" r="7"/><circle cx="160" cy="118" r="7"/><circle cx="200" cy="118" r="7"/><circle cx="240" cy="118" r="7"/></g>'+
'<rect class="f-stone" x="88" y="146" width="144" height="50"/><rect class="f-gold" x="84" y="142" width="152" height="5"/>'+
'<g class="f-ink"><path d="M96 196V174a10 10 0 0 1 20 0V196z"/><path d="M122 196V174a10 10 0 0 1 20 0V196z"/><path d="M148 196V174a10 10 0 0 1 20 0V196z"/><path d="M174 196V174a10 10 0 0 1 20 0V196z"/><path d="M200 196V174a10 10 0 0 1 20 0V196z"/></g>');
(function(){var w='';for(var i=0;i<6;i++){w+='<path class="f-sky" d="M'+(122+i*28)+' 164V142a6 6 0 0 1 12 0V164z"/>';}
ILL['dom']=S(
'<rect class="f-brick" x="104" y="112" width="190" height="84"/><polygon class="f-roof" points="100,112 298,112 288,86 112,86"/>'+
'<rect class="f-brick" x="30" y="44" width="36" height="152"/><rect class="f-brick" x="68" y="44" width="36" height="152"/>'+
'<polygon class="f-patina" points="26,44 70,44 48,2"/><polygon class="f-patina" points="64,44 108,44 87,2"/>'+
'<polygon class="f-patina" points="196,86 208,86 202,56"/>'+w+
'<path class="f-sky" d="M40 120V100a8 8 0 0 1 16 0V120z"/><path class="f-sky" d="M78 120V100a8 8 0 0 1 16 0V120z"/><path class="f-ink" d="M40 196V178a8 8 0 0 1 16 0V196z"/>');})();
ILL['heiligen-geist-hospital']=S(
'<rect class="f-brick" x="24" y="100" width="80" height="96"/><polygon class="f-brick" points="24,100 24,88 40,88 40,76 56,76 56,64 72,64 72,76 88,76 88,88 104,88 104,100"/>'+
'<rect class="f-brick" x="118" y="80" width="84" height="116"/><polygon class="f-brick" points="118,80 118,66 134,66 134,54 150,54 150,42 170,42 170,54 186,54 186,66 202,66 202,80"/>'+
'<rect class="f-brick" x="216" y="100" width="80" height="96"/><polygon class="f-brick" points="216,100 216,88 232,88 232,76 248,76 248,64 264,64 264,76 280,76 280,88 296,88 296,100"/>'+
'<path class="f-sky" d="M58 160V134Q64 120 70 134V160z"/><path class="f-sky" d="M250 160V134Q256 120 262 134V160z"/>'+
'<path class="f-sky" d="M134 130V104Q140 90 146 104V130z"/><path class="f-sky" d="M174 130V104Q180 90 186 104V130z"/>'+
'<circle class="f-sky" cx="160" cy="62" r="5"/><path class="f-ink" d="M148 196V168Q160 144 172 168V196z"/>');
ILL['schiffergesellschaft']=S(
'<rect class="f-stone" x="40" y="124" width="56" height="72" opacity=".55"/><polygon class="f-stone" points="40,124 68,102 96,124" opacity=".55"/>'+
'<rect class="f-stone" x="224" y="112" width="56" height="84" opacity=".55"/><polygon class="f-stone" points="224,112 252,88 280,112" opacity=".55"/>'+
'<rect class="f-brick" x="96" y="96" width="128" height="100"/>'+
'<polygon class="f-brick" points="96,96 96,84 110,84 110,72 124,72 124,60 138,60 138,48 152,48 152,36 168,36 168,48 182,48 182,60 196,60 196,72 210,72 210,84 224,84 224,96"/>'+
'<path class="s-gold" d="M160 36V14"/><path class="f-gold" d="M160 14l16 4-16 4z"/>'+
'<g class="f-sky"><rect x="108" y="108" width="14" height="22" rx="2"/><rect x="153" y="82" width="14" height="22" rx="2"/><rect x="198" y="108" width="14" height="22" rx="2"/><rect x="108" y="152" width="14" height="22" rx="2"/><rect x="198" y="152" width="14" height="22" rx="2"/></g>'+
'<path class="f-stone" d="M136 196V160a24 24 0 0 1 48 0V196z"/><path class="f-ink" d="M145 196V162a15 15 0 0 1 30 0V196z"/>');
ILL['buddenbrookhaus']=S(
'<rect class="f-brick" x="18" y="106" width="48" height="90"/><polygon class="f-brick" points="18,106 42,84 66,106"/>'+
'<rect class="f-brick" x="254" y="96" width="50" height="100"/><polygon class="f-brick" points="254,96 279,72 304,96"/>'+
'<rect class="f-plaster" x="70" y="72" width="180" height="124"/>'+
'<path class="f-plaster" d="M70 72Q70 54 96 50Q124 46 130 32Q160 4 190 32Q196 46 224 50Q250 54 250 72Z"/>'+
'<circle class="f-sky" cx="160" cy="40" r="9"/><rect class="f-stone" x="66" y="114" width="188" height="4"/><rect class="f-stone" x="66" y="154" width="188" height="3"/>'+
'<g class="f-sky"><rect x="88" y="82" width="24" height="30" rx="2"/><rect x="148" y="82" width="24" height="30" rx="2"/><rect x="208" y="82" width="24" height="30" rx="2"/><rect x="88" y="124" width="24" height="28" rx="2"/><rect x="148" y="124" width="24" height="28" rx="2"/><rect x="208" y="124" width="24" height="28" rx="2"/></g>'+
'<g class="f-stone"><polygon points="86,82 100,72 114,82"/><polygon points="146,82 160,72 174,82"/><polygon points="206,82 220,72 234,82"/></g>'+
'<rect class="f-stone" x="136" y="160" width="7" height="36"/><rect class="f-stone" x="177" y="160" width="7" height="36"/><path class="f-ink" d="M146 196V176a14 14 0 0 1 28 0V196z"/>'+
'<rect class="f-ink" x="88" y="164" width="24" height="32" rx="2" opacity=".55"/><rect class="f-ink" x="208" y="164" width="24" height="32" rx="2" opacity=".55"/>');

var B=[
{id:'holstentor',name:'Holstentor',kind:'Stadttor',tone:'brick',year:'1464–1478',styles:['Gotik'],styleLabel:'Backsteingotik',addr:'Holstentorplatz',
 teaser:'Zwei dicke Rundtürme und ein Tor, das sich neigt: Wahrzeichen Lübecks.',
 story:['Das Holstentor entstand von 1464 bis 1478 unter dem städtischen Baumeister Hinrich Helmstede. Es sicherte den westlichen Zugang zur Altstadt und zeigte zugleich, wie reich die Hansestadt war. Als Vorbild gelten Stadttore in den Niederlanden und in Flandern.',
 'Gebaut wurde auf einem sieben Meter hohen, eigens aufgeschütteten Hügel. Schon während des Baus gab der Untergrund nach, deshalb steht das Tor bis heute etwas schief. Seine Mauern sind bis zu 3,50 Meter dick.',
 'Im 19. Jahrhundert stand der Erhalt zur Debatte. 1863 stimmte die Bürgerschaft dafür, das Tor zu bewahren und gründlich zu restaurieren, 1871 war die Arbeit abgeschlossen. Am Tor steht der Spruch „Concordia domi foris pax“, etwa „Eintracht drinnen, Frieden draußen“. Heute zeigt das Stadtgeschichtliche Museum hier seine Sammlung.'],
 fun:'Der Untergrund gab schon beim Bau nach, deshalb sinkt das Tor langsam ein und neigt sich bis heute.',
 facts:[['Bauzeit','1464–1478'],['Baumeister','Hinrich Helmstede','p-helmstede'],['Stil','Spätgotik, Backsteingotik'],['Material','Backstein'],['Nutzung','Stadttor, heute Museum'],['Lage','Holstentorplatz']],
 src:[['History Hit: Holstentor',''],['Structurae: Holstentor',''],['ADAC: Holstentor','']]},
{id:'marienkirche',name:'Marienkirche',kind:'Backsteinbasilika',tone:'patina',year:'ca. 1250–1350',styles:['Gotik'],styleLabel:'Backsteingotik',addr:'Am Markt',
 teaser:'Die „Mutter der Backsteingotik“ stand Modell für rund 70 Kirchen.',
 story:['St. Marien entstand ab dem 13. Jahrhundert bis um 1350 als Kirche des Rates der Hansestadt, die Quellen nennen leicht unterschiedliche Jahre. Die Baumeister verbanden erstmals Formen der europäischen Gotik mit dem Material vor Ort: Backstein.',
 'Das Mittelschiff ist rund 38,5 Meter hoch, sein Backsteingewölbe zählt zu den höchsten der Welt. Doppelturmfassade, Chorumgang und Kapellenkranz wurden zum Vorbild für rund 70 weitere Kirchen im Ostseeraum, zum Beispiel in Wismar, Rostock und Stralsund.',
 'In der Palmsonntagsnacht 1942 brannte die Kirche bei einem britischen Luftangriff fast vollständig aus. Zwei Glocken stürzten vom Turm und liegen bis heute dort, wo sie aufschlugen, als Mahnmal.'],
 fun:'St. Marien ist die drittgrößte Kirche Deutschlands.',
 facts:[['Bauzeit','ca. 1250–1350'],['Stil','Backsteingotik'],['Bautyp','Basilika mit Doppelturmfassade'],['Höhe Mittelschiff','38,5 m'],['Nutzung','Evangelische Kirche'],['Lage','Am Markt']],
 src:[['ADAC: St. Marien',''],['Nordkirche: St. Marien nach 1945 (PDF)',''],['Merian: Sehenswürdigkeiten Lübeck','']]},
{id:'rathaus',name:'Rathaus',kind:'Rathaus',tone:'gold',year:'ab 1225/26',styles:['Gotik','Renaissance'],styleLabel:'Gotik und Renaissance',addr:'Am Markt',
 teaser:'Vorn eine Laube aus Sandstein, dahinter eine gewaltige Schildwand.',
 story:['Das erste Rathaus Lübecks wird in einer Urkunde von 1225/26 erwähnt. Nach dem Stadtbrand von 1251 wurde es stark umgebaut: Die Südgiebel fasste man zu der monumentalen Schildwand zusammen, die den Bau bis heute prägt. Es zählt zu den größten mittelalterlichen Rathäusern Deutschlands.',
 'In den 1570er-Jahren kam davor ein Renaissance-Vorbau aus Sandstein mit Laube und Treppe. Diesen Aufbau, eine zweigeschossige Laube vor einer großen Schildwand, nennt die Forschung den „Lübecker Rathaustyp“.',
 'Mit seinem Rathaus zeigte Lübeck, dass es die „Königin der Hanse“ war. Zusammen mit St. Marien bildet es am Markt ein Ensemble der Backsteingotik.'],
 fun:'Unter dem Rathaus liegen Gewölbe, in denen heute der Ratskeller untergebracht ist.',
 facts:[['Erste Erwähnung','1225/26'],['Umbau','nach dem Stadtbrand 1251'],['Renaissance-Laube','1570er-Jahre, Sandstein'],['Stil','Backsteingotik, Renaissance'],['Nutzung','Rathaus'],['Lage','Am Markt']],
 src:[['Structurae: Lübecker Rathaus',''],['History Hit: Lübecker Rathaus',''],['ADAC: Rathaus','']]},
{id:'dom',name:'Dom zu Lübeck',kind:'Kathedrale',tone:'ink',year:'1173–1247',styles:['Romanik','Gotik'],styleLabel:'Romanik und Gotik',addr:'Domkirchhof',
 teaser:'Die älteste große Kirche der Stadt, gegründet von Heinrich dem Löwen.',
 story:['Heinrich der Löwe legte 1173 den Grundstein zum Dom. Geweiht wurde er 1247.',
 'Der Dom war der erste große Backsteinkirchenbau an der Ostsee. Mit rund 130 Metern Länge gehört er zu den längsten Backsteinkirchen. Zwischen 1266 und 1341 wurde der romanische Bau gotisch überformt und bekam einen gotischen Chor.',
 'Beim Luftangriff 1942 wurde der Dom beschädigt und danach wiederhergestellt. Im Innenraum finden sich unter anderem Werke von Bernt Notke.'],
 fun:'Der Dom gilt als das älteste Bauwerk der Lübecker Altstadt.',
 facts:[['Grundstein','1173'],['Weihe','1247'],['Umbau','1266–1341, gotischer Chor'],['Länge','ca. 130 m'],['Stil','Romanik, Gotik'],['Material','Backstein'],['Stifter','Heinrich der Löwe','p-heinrich']],
 src:[['Dom zu Lübeck (Lexikon)',''],['ADAC: Lübecker Dom',''],['Wikipedia: Lübeck Cathedral','']]},
{id:'heiligen-geist-hospital',name:'Heiligen-Geist-Hospital',kind:'Hospital mit Hallenkirche',tone:'patina',year:'1276–1286',styles:['Gotik'],styleLabel:'Backsteingotik',addr:'Am Koberg 11',
 teaser:'Eine der ältesten Sozialeinrichtungen der Welt, die es noch gibt.',
 story:['1286 wurde das Heiligen-Geist-Hospital am Koberg eingeweiht. Es gilt als eine der ältesten noch bestehenden Sozialeinrichtungen der Welt. Vorbild war das Hospital Santo Spirito in Sassia in Rom.',
 'Das Herzstück ist eine große Backsteinhalle. Ursprünglich standen hier die Betten der Bewohner. In der Reformationszeit wurde das Hospital zu einem weltlichen Altenheim.',
 'Auf dem Gelände entstand später ein modernes Altenheim. Das Hospital ist Teil des UNESCO-Welterbes der Altstadt.'],
 fun:'Die Betten der Kranken standen früher mitten in der großen Halle, später baute man darin kleine Kammern, die „Kulissen“.',
 facts:[['Bauzeit','1276–1286'],['Stil','Backsteingotik'],['Bautyp','Hospital mit Hallenkirche'],['Vorbild','Santo Spirito in Sassia, Rom'],['Nutzung','Altenheim und Hospital'],['Lage','Am Koberg 11']],
 src:[['Wikidata: Heilig-Geist-Hospital',''],['Wikipedia: Hospital of the Holy Spirit',''],['Tripomatic: Heilig-Geist-Hospital','']]},
{id:'schiffergesellschaft',name:'Haus der Schiffergesellschaft',kind:'Zunfthaus',tone:'brick',year:'seit 1535',styles:['Gotik','Renaissance'],styleLabel:'Gotik und Renaissance',addr:'Breite Straße 2',
 teaser:'Das Zunfthaus der Seeleute, in dem noch heute Geschäfte gefeiert werden.',
 story:['Seit 1535 ist das Haus in der Breite Straße 2 das Haus der Schiffergesellschaft, der Zunft der Lübecker Seeleute. Es war der Treffpunkt der Lübecker Kapitäne und Seeleute.',
 'Die Fassade zeigt gotische und Renaissance-Elemente. Typisch hansisch sind der Backstein und der Treppengiebel, dazu kommen ein goldener Wetterhahn und ein Portal im Stil des Rokoko.',
 'Heute ist das Haus ein Restaurant und zählt zu den bekanntesten Adressen der Altstadt.'],
 fun:'Im Haus kann man Rotspon trinken, einen französischen Rotwein, der in Lübecker Lagern reift.',
 facts:[['Datierung','1535'],['Bauherr','Schiffergesellschaft'],['Stil','Gotik und Renaissance'],['Besonderheiten','Treppengiebel, goldener Wetterhahn, Rokoko-Portal'],['Nutzung','Gaststätte'],['Lage','Breite Straße 2']],
 src:[['Visit Lübeck: Schiffergesellschaft',''],['Famous Historic Buildings','https://famous-historic-buildings.org.uk/house-of-the-seamens-guildhall-lbeck.html'],['All About Japan: Schiffergesellschaft','https://allabout.co.jp/gm/gc/445605/']]},
{id:'buddenbrookhaus',name:'Buddenbrookhaus',kind:'Bürgerhaus mit Museum',tone:'stone',year:'1758',styles:['Barock'],styleLabel:'Barock',addr:'Mengstraße 4',
 teaser:'Eine barocke Fassade, hinter der die Geschichte der Familie Mann steckt.',
 story:['Für Johann Michael Croll entstand 1758 an der Mengstraße 4 das Haus mit der barocken Fassade, die bis heute steht. Den Bildschmuck schuf der Bildhauer Diedrich Jürgen Boy.',
 'Die Familie von Heinrich und Thomas Mann besaß das Haus von etwa 1841 bis 1891. Thomas Mann machte es zum Schauplatz seines Romans „Buddenbrooks“, seither heißt es Buddenbrookhaus.',
 '1942 wurde das Haus bis auf die Fassade zerstört. 1957 baute man dahinter ein Bankgebäude, 1991 kaufte die Stadt das Haus, seit 1993 ist es ein Museum.'],
 fun:'Nur die Fassade überstand 1942. Alles dahinter ist Nachkriegsbau.',
 facts:[['Baujahr','1758'],['Bauherr','Johann Michael Croll','p-croll'],['Bildhauer','Diedrich Jürgen Boy','p-boy'],['Stil','Barock'],['Nutzung','Museum seit 1993'],['Lage','Mengstraße 4']],
 src:[['Bauwelt: Mengstraße (PDF)',''],['Buddenbrookhaus: Museum',''],['ADAC: Buddenbrookhaus','']]}
];
var P=(MAN||[]).map(function(p){p.b=p.works||[];return p;});
var ST=[
{k:'Romanik',t:'Rundbögen, dicke Mauern, kleine Fenster. Der Lübecker Dom wurde romanisch begonnen und später gotisch umgebaut.'},
{k:'Gotik',t:'Spitzbögen und hohe Räume. In Lübeck baute man sie in Backstein, weil Werkstein kaum zu haben war. Die Hanse trug diese Backsteingotik in den ganzen Ostseeraum.'},
{k:'Renaissance',t:'Formen der Antike kehren zurück. In Lübeck sieht man das an der Sandstein-Laube des Rathauses (1570er) und an Häusern wie der Schiffergesellschaft, die Gotik und Renaissance mischt.'},
{k:'Barock',t:'Geschwungene Linien und reicher Bildschmuck, wie an der Fassade des Buddenbrookhauses von 1758.'}
];
var ROUTE=['holstentor','dom','marienkirche','rathaus','buddenbrookhaus','schiffergesellschaft','heiligen-geist-hospital'];


/* ---------- Daten zusammenführen: handgeschriebene Lübeck-Bauwerke + erzeugte internationale Bauwerke ---------- */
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
 B.push(g);
});
(GENA||[]).forEach(function(a,i){
 P.push({id:a.id,name:a.name,role:a.role||'Architekt',epoch:a.epoch||'',years:a.years||'',bio:a.bio||'',works:a.works||[],b:a.works||[],
  portrait:{tone:TONES[i%TONES.length]},img:a.img?a.img.url:null,imgInfo:a.img||null});
});
ST=ST.filter(function(s){return B.some(function(b){return b.styles.indexOf(s.k)>=0;});});
var COLL=[
{id:'backsteingotik',name:'Backsteingotik',cover:'marienkirche',tone:'patina',b:['holstentor','marienkirche','rathaus','dom','heiligen-geist-hospital'],t:'Spitzbögen aus Backstein: Die Hanse trug diesen Stil von Lübeck aus in den ganzen Ostseeraum.'},
{id:'stadtfuehrer',name:'Stadtführer Lübeck',cover:'holstentor',tone:'brick',b:ROUTE,t:'Sieben Stationen durch die Altstadtinsel, die seit 1987 UNESCO-Welterbe ist. Die Reihenfolge ist ein Vorschlag und noch nicht als Fußweg geprüft.'},
{id:'1942',name:'Nach 1942 wiederaufgebaut',cover:'buddenbrookhaus',tone:'stone',b:['marienkirche','dom','buddenbrookhaus'],t:'Beim Luftangriff auf Lübeck im März 1942 wurde rund ein Fünftel der Innenstadt zerstört. Diese Bauwerke wurden danach wiederaufgebaut oder wiederhergestellt.'},
{id:'stadt-und-buerger',name:'Stadt und Bürger',cover:'rathaus',tone:'gold',b:['holstentor','rathaus','schiffergesellschaft','heiligen-geist-hospital','buddenbrookhaus'],t:'Tor, Rathaus, Zunfthaus, Hospital und Bürgerhaus: Bauten, mit denen Lübecker Bürger ihre Stadt prägten.'}
];
(function(){
 function pick(f){return B.filter(f).map(function(b){return b.id;});}
 function cov(l){for(var i=0;i<l.length;i++){var b=byId(l[i]);if(b&&b.photo)return b.id;}return l[0];}
 var defs=[
  ['welterbe','UNESCO-Welterbe','gold','Bauwerke, die Wikidata als Welterbestätten führt.',pick(function(b){return b.facts.some(function(f){return f[0]==='Welterbe';});})],
  ['moderne-bauten','Moderne und Gegenwart','ink','Von Villa und Hochhaus bis Konzerthaus: Bauwerke seit 1900.',pick(function(b){return b.styles.indexOf('Moderne')>=0||b.styles.indexOf('Gegenwart')>=0;})],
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

var st={v3:false,full:false,route:'heute',tab:'heute',hist:[],q:'',shuf:null,sheet:null};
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
/* ---------- 3D-Ansicht (Three.js r128, per Skript geladen) ---------- */
var MT=null,GL=null,MODELS={};
function loadThree(ok,fail){
 if(window.THREE){ok();return;}
 var s=document.createElement('script');
 s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
 s.onload=ok;s.onerror=fail;document.head.appendChild(s);
}
function mats(){
 if(MT)return MT;
 var c=document.createElement('canvas');c.width=192;c.height=96;var x=c.getContext('2d');
 x.fillStyle='#6f4437';x.fillRect(0,0,192,96);
 for(var r=0;r<6;r++){for(var q=-1;q<7;q++){var off=(r%2)*16,n=Math.abs(Math.sin(r*12.9898+q*78.233)*43758.5453)%1;x.fillStyle='hsl('+(10+n*6)+','+(46+n*10)+'%,'+(40+n*11)+'%)';x.fillRect(q*32+off+1,r*16+1,30,14);}}
 var tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;
 function L(c){return new THREE.MeshLambertMaterial({color:new THREE.Color(c).convertSRGBToLinear()});}
 MT={brick:new THREE.MeshLambertMaterial({map:tex}),roof:L(0x7d3b2b),patina:L(0x4aa48d),stone:L(0xcfc8bb),plaster:L(0xe9e3d6),gold:L(0xd9a93a),dark:new THREE.MeshBasicMaterial({color:new THREE.Color(0x151b1d).convertSRGBToLinear(),side:THREE.DoubleSide})};
 return MT;
}
var SU=6,SV=3;
function uvBox(g,w,h,d){var uv=g.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(var f=0;f<6;f++){for(var i=0;i<4;i++){var k=f*4+i;uv.setXY(k,uv.getX(k)*D[f][0]/SU,uv.getY(k)*D[f][1]/SV);}}uv.needsUpdate=true;}
function bx(w,h,d,x,y,z,m){var g=new THREE.BoxGeometry(w,h,d);if(m===MT.brick){uvBox(g,w,h,d);}var o=new THREE.Mesh(g,m);o.position.set(x,y+h/2,z);return o;}
function cy(r,h,x,y,z,m,seg){var g=new THREE.CylinderGeometry(r,r,h,seg||32);if(m===MT.brick){var uv=g.attributes.uv;for(var k=0;k<uv.count;k++){uv.setXY(k,uv.getX(k)*2*Math.PI*r/SU,uv.getY(k)*h/SV);}}var o=new THREE.Mesh(g,m);o.position.set(x,y+h/2,z);return o;}
function cone(r,h,x,y,z,m,seg){var o=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg||32),m);o.position.set(x,y+h/2,z);return o;}
function pyr(w,h,x,y,z,m){var o=cone(w*0.7071,h,x,y,z,m,4);o.rotation.y=Math.PI/4;return o;}
function gable(w,h,d,x,y,z,m){var s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();var g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);var o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o;}
function stepGable(w,h,d,n,x,y,z,m){var g=new THREE.Group(),sh=h/n;for(var i=0;i<n;i++){g.add(bx(w*(1-i/(n+0.7)),sh,d,0,i*sh,0,m));}g.position.set(x,y,z);return g;}
function win(w,h,x,y,z,ry){var o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),MT.dark);o.position.set(x,y+h/2,z);o.rotation.y=ry||0;return o;}
function arch(w,h,x,y,z,ry){var s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h*0.6);s.quadraticCurveTo(-w/2,h*0.9,0,h);s.quadraticCurveTo(w/2,h*0.9,w/2,h*0.6);s.lineTo(w/2,0);s.closePath();var o=new THREE.Mesh(new THREE.ShapeGeometry(s),MT.dark);o.position.set(x,y,z);o.rotation.y=ry||0;return o;}
function add(g,a){for(var i=0;i<a.length;i++){g.add(a[i]);}}
var PI=Math.PI;

MODELS.holstentor=function(){var g=new THREE.Group(),b=MT.brick,s=MT.stone,p=MT.patina,t,i,a,sx,th;
 g.add(bx(37,1.4,16,0,0,0,s));
 g.add(bx(14,15,11,0,1.4,-0.5,b));g.add(gable(12.6,7,11,0,16.4,-0.5,p));g.add(bx(14.4,.7,11.4,0,10.5,-0.5,s));
 for(i=0;i<2;i++){sx=i?1:-1;
  g.add(cy(6.5,19,sx*9.5,1.4,0,b,40));g.add(cy(6.9,.8,sx*9.5,13,0,s,40));g.add(cy(7.1,1,sx*9.5,20.4,0,s,40));g.add(cone(7.5,9.5,sx*9.5,21.4,0,p,40));
  for(t=0;t<2;t++){for(a=-0.95;a<=0.96;a+=0.475){th=a+t*PI;var sl=bx(.5,2.4,.3,sx*9.5+6.52*Math.sin(th),(a>0?6.5:7.5)+(t?0:0),6.52*Math.cos(th),MT.dark);sl.rotation.y=th;g.add(sl);var sl2=bx(.5,2.4,.3,sx*9.5+6.52*Math.sin(th),15.5,6.52*Math.cos(th),MT.dark);sl2.rotation.y=th;g.add(sl2);}}
 }
 add(g,[win(1.3,2.6,-3.5,11.6,5.02,0),win(1.3,2.6,3.5,11.6,5.02,0),win(1.3,2.6,-3.5,11.6,-6.02,PI),win(1.3,2.6,3.5,11.6,-6.02,PI),arch(4.6,7.5,0,1.4,5.03,0),arch(4.6,7.5,0,1.4,-6.03,PI)]);
 g.rotation.z=0.014;return g;};

MODELS.marienkirche=function(){var g=new THREE.Group(),b=MT.brick,p=MT.patina,s=MT.stone,i,k,z,sx,a;
 g.add(bx(14,30,58,0,0,-1,b));g.add(bx(8,17,54,-11,0,-1,b));g.add(bx(8,17,54,11,0,-1,b));
 g.add(gable(15.6,10,58,0,30,-1,p));g.add(gable(9.2,4.5,54,-11,17,-1,p));g.add(gable(9.2,4.5,54,11,17,-1,p));
 g.add(cy(11,16,0,0,-32,b,32));g.add(cone(12,5,0,16,-32,p,32));g.add(cy(7,30,0,0,-32,b,24));g.add(cone(8,11,0,30,-32,p,24));
 for(k=-3;k<=3;k++){a=k*0.42;var px=Math.sin(a)*13.4,pz=-32-Math.cos(a)*13.4;g.add(cy(3.6,14,px,0,pz,b,16));g.add(cone(4.1,5,px,14,pz,p,16));}
 for(i=0;i<2;i++){sx=i?1:-1;
  g.add(bx(10,42,10,sx*7,0,34,b));g.add(bx(10.7,.8,10.7,sx*7,26,34,s));g.add(bx(10.7,.8,10.7,sx*7,37,34,s));g.add(pyr(10.9,27,sx*7,42,34,p));
  g.add(arch(1.8,7,sx*7,10,39.05,0));g.add(arch(1.8,6,sx*7,29,39.05,0));g.add(arch(1.8,6,sx*7,29,39.05,0));
  for(z=-24;z<=24;z+=6){g.add(arch(2.2,8,sx*15.05,4,z,sx*PI/2));g.add(arch(2.4,8.5,sx*7.05,19.5,z,sx*PI/2));if(z<24){g.add(bx(1.4,13,1.2,sx*15.3,0,z+3,b));}}
 }
 g.add(bx(24,34,7,0,0,32.5,b));g.add(bx(6.6,10.6,.5,0,0,36.2,s));g.add(arch(5,10,0,0,36.5,0));g.add(arch(6,14,0,15,36.1,0));
 return g;};

MODELS.rathaus=function(){var g=new THREE.Group(),b=MT.brick,s=MT.stone,p=MT.patina,i,x;
 g.add(bx(52,18,3,0,0,5,b));g.add(bx(52,13,12,0,0,-3,b));
 for(i=0;i<3;i++){g.add(gable(17,6,12,-17.3+i*17.3,13,-3,MT.roof));}
 for(i=0;i<5;i++){x=-22+i*11;g.add(bx(2.8,7,2.8,x,18,5,b));g.add(pyr(3.2,8,x,25,5,p));}
 for(x=-21;x<=21;x+=7){var d1=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,.2,20),MT.dark);d1.rotation.x=PI/2;d1.position.set(x,14.5,6.55);g.add(d1);}
 for(x=-17.5;x<=18;x+=7){var d2=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,.2,20),MT.dark);d2.rotation.x=PI/2;d2.position.set(x,10.2,6.55);g.add(d2);}
 g.add(bx(24,4.4,4.5,0,0,8.7,s));g.add(bx(24,4.2,4.5,0,4.4,8.7,s));g.add(bx(24.6,.5,5,0,8.6,8.7,MT.gold));
 for(i=-4;i<=4;i+=2){g.add(arch(1.8,3.4,i*2.4,0,11.0,0));}
 for(i=-4;i<=4;i+=2){g.add(win(1.4,2.4,i*2.4,5.2,11.0,0));}
 g.add(bx(8,.8,3,0,0,12,s));
 return g;};

MODELS.dom=function(){var g=new THREE.Group(),b=MT.brick,p=MT.patina,s=MT.stone,i,sx,z;
 g.add(bx(13,24,52,0,0,14,b));g.add(bx(7,14,52,-10,0,14,b));g.add(bx(7,14,52,10,0,14,b));
 g.add(gable(14,11,52,0,24,14,MT.roof));g.add(gable(7.8,4.5,52,-10,14,14,MT.roof));g.add(gable(7.8,4.5,52,10,14,14,MT.roof));
 g.add(bx(22,22,30,0,0,-27,b));g.add(gable(23,9,30,0,22,-27,MT.roof));g.add(cy(11,22,0,0,-42,b,32));g.add(cone(11.6,9,0,22,-42,MT.roof,32));
 g.add(bx(24,28,6,0,0,42,b));g.add(pyr(2.4,13,0,35,-8,p));
 for(i=0;i<2;i++){sx=i?1:-1;g.add(bx(9,44,9,sx*7,0,44,b));g.add(bx(9.6,.8,9.6,sx*7,30,44,s));g.add(pyr(9.8,32,sx*7,44,44,p));g.add(arch(1.8,7,sx*7,12,48.55,0));g.add(arch(1.8,6,sx*7,33,48.55,0));
  for(z=-8;z<=36;z+=5){g.add(arch(2,6,sx*13.55,3,z,sx*PI/2));g.add(arch(2.2,7,sx*6.55,15.5,z,sx*PI/2));}
  for(z=-39;z<=-14;z+=5){g.add(arch(2.4,11,sx*11.05,5,z,sx*PI/2));}
 }
 g.add(bx(5.6,9.6,.5,0,0,45.2,s));g.add(arch(4.2,9,0,0,45.5,0));g.add(arch(5,12,0,14,45.05,0));
 return g;};

MODELS['heiligen-geist-hospital']=function(){var g=new THREE.Group(),b=MT.brick,p=MT.patina,i,x,z;
 g.add(bx(16,12,38,0,0,-19,b));g.add(gable(17,9,38,0,12,-19,MT.roof));
 for(i=-1;i<=1;i++){x=i*14;g.add(bx(14,11,10,x,0,5,b));g.add(gable(13.4,6,10,x,11,5,MT.roof));g.add(stepGable(14,11.5,1,7,x,11,9.5,b));
  g.add(arch(1.7,5,x-3.4,2,10.05,0));g.add(arch(1.7,5,x+3.4,2,10.05,0));g.add(arch(1.5,3.4,x,13.5,10.05,0));g.add(arch(1.2,2.6,x-3.4,13.5,10.05,0));g.add(arch(1.2,2.6,x+3.4,13.5,10.05,0));}
 g.add(arch(2.6,4.6,0,0,10.08,0));
 for(i=-1;i<=1;i+=2){g.add(cy(1.7,21,i*7,0,10.6,b,16));g.add(cone(2.3,7.5,i*7,21,10.6,p,16));}
 for(z=-34;z<=-4;z+=6){g.add(arch(1.8,5.5,8.05,3,z,PI/2));g.add(arch(1.8,5.5,-8.05,3,z,-PI/2));}
 return g;};

MODELS.schiffergesellschaft=function(){var g=new THREE.Group(),b=MT.brick,s=MT.stone,i,x,y;
 g.add(bx(11,11,26,0,0,0,b));g.add(gable(11.4,6.5,26,0,11,0,MT.roof));
 g.add(stepGable(11,10.5,.9,7,0,11,12.55,b));g.add(stepGable(11,10.5,.9,7,0,11,-12.55,b));
 g.add(cy(.12,3.4,0,21.5,12.55,MT.gold,8));g.add(bx(1.6,.9,.12,.8,23.8,12.55,MT.gold));
 g.add(bx(9,9,20,-10.5,0,-2,MT.plaster));g.add(gable(9.4,4,20,-10.5,9,-2,MT.roof));g.add(bx(9,12,20,10.5,0,-2,s));g.add(gable(9.4,4,20,10.5,12,-2,MT.roof));
 g.add(bx(3.6,4.7,.3,0,0,13.05,s));g.add(arch(2.6,4.2,0,0,13.25,0));
 for(y=0;y<2;y++){for(i=-1;i<=1;i+=2){g.add(win(1.4,2.2,i*3.4,2.6+y*4.4,13.02,0));}}
 g.add(win(1.4,2.2,0,6.9,13.02,0));
 for(i=0;i<3;i++){g.add(win(.9,1.5,0,12+i*3,13.02,0));}
 for(i=-1;i<=1;i+=2){for(x=-8;x<=8;x+=8){g.add(win(1.6,2.4,i*5.52,3.5,x,i*PI/2));g.add(win(1.6,2.4,i*5.52,7.2,x,i*PI/2));}}
 return g;};

MODELS.buddenbrookhaus=function(){var g=new THREE.Group(),b=MT.brick,s=MT.stone,pl=MT.plaster,i,x,y;
 g.add(bx(19,15,22,0,0,-3,pl));g.add(gable(19.4,7,22,0,15,-3,MT.roof));
 var half=[[9.5,1],[9.5,2.2],[7.6,3.2],[6,4],[6,5.4],[3.8,6.4],[2,7.2],[2,8.6],[0,9.8]],sh=new THREE.Shape();
 sh.moveTo(-9.5,0);for(i=0;i<half.length;i++){sh.lineTo(-half[i][0],half[i][1]);}for(i=half.length-2;i>=0;i--){sh.lineTo(half[i][0],half[i][1]);}sh.lineTo(9.5,0);sh.closePath();
 var gg=new THREE.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false}),gm=new THREE.Mesh(gg,pl);gm.position.set(0,15,6.4);g.add(gm);
 g.add(bx(19.5,.7,.7,0,14.4,8.1,s));g.add(bx(19.2,.5,.3,0,5.2,8.05,s));g.add(bx(19.2,.5,.3,0,9.8,8.05,s));
 for(y=0;y<2;y++){for(i=-1;i<=1;i++){x=i*6;g.add(bx(2.8,4,.3,x,5.9+y*4.7-0.4,8.05,s));g.add(win(2,3.2,x,5.9+y*4.7,8.22,0));}}
 for(i=-1;i<=1;i+=2){g.add(bx(2.8,4,.3,i*6,.8,8.05,s));g.add(win(2,3.2,i*6,1.2,8.22,0));}
 g.add(bx(3.6,5.2,.35,0,0,8.08,s));g.add(arch(2.4,4.6,0,0,8.3,0));g.add(bx(.5,5.2,.5,-2.1,0,8.35,s));g.add(bx(.5,5.2,.5,2.1,0,8.35,s));
 for(i=-1;i<=1;i+=2){x=i*16.5;g.add(bx(14,13,18,x,0,-3,b));g.add(gable(14.4,6,18,x,13,-3,MT.roof));g.add(win(1.8,2.6,x-3,2.6,6.02,0));g.add(win(1.8,2.6,x+3,2.6,6.02,0));g.add(win(1.8,2.6,x-3,7.2,6.02,0));g.add(win(1.8,2.6,x+3,7.2,6.02,0));}
 return g;};

function buildGL(id){
 var T=THREE,r;
 try{r=new T.WebGLRenderer({antialias:true,alpha:true});}catch(e){return null;}
 mats();
 r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.outputEncoding=T.sRGBEncoding;
 var sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1.4,1,3000);
 sc.add(new T.HemisphereLight(0xdfeaff,0x3a3028,0.9));
 var dl=new T.DirectionalLight(0xfff0dc,0.8);dl.position.set(50,80,40);sc.add(dl);
 var m=MODELS[id]();sc.add(m);
 var bb=new T.Box3().setFromObject(m),c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3());
 m.position.x-=c.x;m.position.z-=c.z;m.position.y-=bb.min.y;
 var rad=0.5*Math.sqrt(sz.x*sz.x+sz.y*sz.y+sz.z*sz.z),gr=Math.max(sz.x,sz.z)*0.62;
 var disc=new T.Mesh(new T.CircleGeometry(gr,64),new T.MeshBasicMaterial({color:0x0b0f10,transparent:true,opacity:.32}));disc.rotation.x=-PI/2;disc.position.y=-0.05;sc.add(disc);
 return {id:id,r:r,sc:sc,cam:cam,az:0.65,el:0.3,zoom:1,rad:rad,h:sz.y,auto:true,run:false};
}
function mountGL(host,id,hint){
 if(GL&&GL.id!==id){GL.r.dispose();GL=null;}
 if(!GL){GL=buildGL(id);}
 if(!GL){return false;}
 host.appendChild(GL.r.domElement);
 var ptr={},pd=0,touched=false,g0=null;
 function used(){GL.auto=false;if(!touched&&hint){touched=true;hint.classList.add('off');}}
 host.onpointerdown=function(e){try{host.setPointerCapture(e.pointerId);}catch(x){}ptr[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(ptr);
  if(k.length===1){var rc=host.getBoundingClientRect();g0={x:e.clientX,y:e.clientY,t:Date.now(),mode:null,bottom:e.clientY>rc.bottom-110};}
  else{g0=null;pd=Math.hypot(ptr[k[0]][0]-ptr[k[1]][0],ptr[k[0]][1]-ptr[k[1]][1]);}
  used();host.style.cursor='grabbing';};
 host.onpointermove=function(e){var p=ptr[e.pointerId];if(!p)return;var k=Object.keys(ptr);
  if(k.length===1&&g0){var dx=e.clientX-g0.x,dy=e.clientY-g0.y;
   if(!g0.mode&&Math.hypot(dx,dy)>10){g0.mode=Math.abs(dy)>Math.abs(dx)*1.2?'v':'h';}
   if(g0.mode==='h'){GL.az-=(e.clientX-p[0])*0.008;}
   else if(g0.mode==='v'&&st.full&&!g0.bottom){GL.el=Math.max(0.04,Math.min(1.3,GL.el+(e.clientY-p[1])*0.006));}
   ptr[e.pointerId]=[e.clientX,e.clientY];}
  else if(k.length===2){ptr[e.pointerId]=[e.clientX,e.clientY];var d=Math.hypot(ptr[k[0]][0]-ptr[k[1]][0],ptr[k[0]][1]-ptr[k[1]][1]);if(pd>0){GL.zoom=Math.max(0.45,Math.min(2,GL.zoom*d/pd));}pd=d;}};
 host.onpointerup=host.onpointercancel=function(e){
  if(g0&&g0.mode==='v'&&e.type==='pointerup'){var dy=e.clientY-g0.y,dt=Date.now()-g0.t;
   if(!st.full&&dy>55){setFull(true);}
   else if(st.full&&dy<0&&((g0.bottom&&dy<-50)||(dy<-90&&dt<420))){setFull(false);}}
  g0=null;delete ptr[e.pointerId];pd=0;host.style.cursor='grab';};
 host.onwheel=function(e){e.preventDefault();used();GL.zoom=Math.max(0.45,Math.min(2,GL.zoom*(e.deltaY>0?0.92:1.09)));};
 if(!GL.run){GL.run=true;(function tick(){
  var q=GL;if(!q||!document.body.contains(q.r.domElement)){if(q){q.run=false;}return;}
  var w=q.r.domElement.parentNode.clientWidth,h=q.r.domElement.parentNode.clientHeight;
  if(w&&h&&(q.w!==w||q.hh!==h)){q.w=w;q.hh=h;q.r.setSize(w,h,false);q.cam.aspect=w/h;q.cam.updateProjectionMatrix();}
  if(q.auto){q.az+=0.0045;}
  var asp=q.cam.aspect||1.4,fv=q.cam.fov*PI/180,fh=2*Math.atan(Math.tan(fv/2)*asp),dist=q.rad*1.08/Math.sin(Math.min(fv,fh)/2)/q.zoom*(st.full?0.7:1);
  q.cam.position.set(Math.sin(q.az)*Math.cos(q.el)*dist,q.h*0.4+Math.sin(q.el)*dist,Math.cos(q.az)*Math.cos(q.el)*dist);
  q.cam.lookAt(0,q.h*0.4,0);q.r.render(q.sc,q.cam);requestAnimationFrame(tick);})();}
 return true;
}
function hintText(){return st.full?'Nach oben wischen zum Verlassen':'Ziehen zum Drehen · nach unten wischen für Vollbild';}
function setFull(on){
 st.full=!!on;var hero=$('.hero[data-b]');if(!hero)return;
 hero.classList.toggle('full',st.full);updateEdge();$('#app').classList.toggle('fs',st.full);
 var sp=hero.previousElementSibling;
 if(st.full){if(!sp||!sp.classList.contains('hsp')){var d=document.createElement('div');d.className='hsp';hero.parentNode.insertBefore(d,hero);}$('#view').scrollTop=0;}
 else if(sp&&sp.classList.contains('hsp')){sp.remove();}
 var h=hero.querySelector('.gh');if(h){h.textContent=hintText();h.classList.remove('off');clearTimeout(h._t);h._t=setTimeout(function(){h.classList.add('off');},3200);}
}
function after3D(){
 var hero=$('.hero[data-b]');
 if(!hero||!hero.classList.contains('v3')){st.full=false;$('#app').classList.remove('fs');return;}
 $('#app').classList.toggle('fs',!!st.full);
 var host=hero.querySelector('.gl'),hint=hero.querySelector('.gh');if(!host)return;
 loadThree(function(){
  if(!document.body.contains(host))return;
  if(!mountGL(host,hero.dataset.b,hint)){st.v3=false;st.full=false;$('#app').classList.remove('fs');toast('3D wird auf diesem Gerät nicht unterstützt');render(false);return;}
  if(hint){clearTimeout(hint._t);hint._t=setTimeout(function(){hint.classList.add('off');},4000);}
 },function(){st.v3=false;st.full=false;$('#app').classList.remove('fs');toast('3D konnte nicht geladen werden');render(false);});
}

function canBack(){return TABS.indexOf(st.route)<0&&!st.full;}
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
 var fav=!!store.fav[b.id],p=personOf(b),shuffled=isToday&&st.shuf,has3=!!MODELS[b.id],v3=st.v3&&has3;
 var left=isToday?'<button class="ico" style="left:14px" data-act="note" aria-label="Notiz schreiben">'+ic('note')+'</button>':'<button class="ico" style="left:14px" data-act="back" aria-label="Zurück">'+ic('back')+'</button>';
 var right=isToday?'<button class="ico" style="right:14px" data-act="shuffle" aria-label="Zufälliges Bauwerk">'+ic('shuffle')+'</button>':'<button class="ico" style="right:14px" data-act="note" aria-label="Notiz schreiben">'+ic('note')+'</button>';
 var lab=isToday&&!shuffled?'Heute':(isToday?'Zufall':b.styleLabel);
 var rows=b.facts.map(function(f){return '<tr><th scope="row">'+f[0]+'</th><td>'+(f[2]?'<button data-act="go" data-id="a-'+f[2]+'">'+f[1]+'</button>':f[1])+'</td></tr>';}).join('');
 var who=p?'<button class="pill" data-act="go" data-id="a-'+p.id+'">'+avatar(p)+p.name+'</button>':'<button class="pill" data-act="go" data-id="s-'+b.styles[0]+'" style="padding:12px 20px">'+b.styleLabel+'</button>';
 var vt=!has3?'':'<div class="vt" role="group" aria-label="Ansicht"><button data-act="view" data-id="img" class="'+(v3?'':'on')+'" aria-pressed="'+!v3+'">Bild</button><button data-act="view" data-id="3d" class="'+(v3?'on':'')+'" aria-pressed="'+v3+'">3D</button>'+(v3?'<button data-act="fs" aria-label="Vollbild" class="fsb">'+ic('expand')+'</button>':'')+'</div>';
 var glh=v3?'<div class="gl" aria-label="3D-Modell, zum Drehen ziehen"></div><span class="gh">'+hintText()+'</span><button class="fsx" data-act="fsoff" aria-label="Vollbild verlassen">'+ic('close')+'</button><span class="fsn">'+b.name+'</span><span class="fsh"><i></i>Nach oben wischen zum Verlassen</span>':'';
 return (v3&&st.full?'<div class="hsp"></div>':'')+'<div class="hero img tone-'+b.tone+(v3?' v3':'')+(v3&&st.full?' full':'')+'" data-b="'+b.id+'">'+img(b.id,'slice','Max')+glh+credit(b)+left+right+vt+'</div>'+
 '<article class="dpanel"><div class="pills"><span class="pill clear" style="background:color-mix(in srgb,var(--ink) 16%,var(--bg));color:var(--ink);-webkit-backdrop-filter:none;backdrop-filter:none">'+lab+'</span><span class="sp"></span>'+
 '<button class="pill'+(fav?' on':'')+'" data-act="fav" data-id="'+b.id+'" aria-pressed="'+fav+'" aria-label="Favorit">'+ic('favoriten').replace('<svg ','<svg '+(fav?'style="fill:currentColor" ':''))+(fav?'Gemerkt':'Merken')+'</button>'+
 '<button class="circle" data-act="share" data-id="'+b.id+'" aria-label="Teilen">'+ic('share')+'</button></div>'+
 '<h1 class="dtitle">'+b.name+'</h1><p class="dsub">'+b.kind+' • '+b.addr+'</p>'+
 '<div class="who">'+who+'<span class="yr">'+b.year+'</span></div><hr>'+
 '<div class="story">'+b.story.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+(b.textLicense?'<p class="lic">'+esc(b.textLicense)+'</p>':'')+'</div>'+
 (b.fun?'<aside class="fun"><b>Wusstest du?</b><p>'+b.fun+'</p></aside>':'')+
 '<div class="acts"><button class="chip'+(store.seen[b.id]?' on':'')+'" data-act="seen" data-id="'+b.id+'" aria-pressed="'+!!store.seen[b.id]+'">'+ic('seen')+'Vor Ort gesehen</button>'+
 '<button class="chip'+(store.want[b.id]?' on':'')+'" data-act="want" data-id="'+b.id+'" aria-pressed="'+!!store.want[b.id]+'">'+ic('want')+'Möchte ich sehen</button>'+
 '<button class="chip" data-act="addboard" data-id="'+b.id+'">'+ic('board')+'Zur Pinnwand</button></div>'+
 '<table class="plan"><tbody>'+rows+'</tbody></table>'+
 '<label class="nl" for="note">Deine Notiz</label><textarea id="note" data-id="'+b.id+'" rows="3" placeholder="Was ist dir aufgefallen?">'+esc(store.notes[b.id]||'')+'</textarea>'+
 '<h3 class="nl" style="margin-top:26px">Quellen</h3><ul class="src">'+b.src.map(function(s){return '<li>'+(s[1]?'<a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a>':s[0])+'</li>';}).join('')+'</ul></article>';
}
function vHeute(){return vDetail(st.shuf?byId(st.shuf):todayB(),true);}

function vErkunden(){
 var car=COLL.map(function(c){var b=byId(c.cover);return '<button class="big" data-act="go" data-id="c-'+c.id+'" aria-label="'+c.name+'"><span class="img tone-'+c.tone+'" style="position:absolute;inset:0;border-radius:22px">'+img(b.id,'meet','Mid')+'</span><span class="shade" style="border-radius:22px"></span><span class="tx"><span class="tag">Sammlung</span><h2>'+c.name+'</h2></span></button>';}).join('');
 return '<h1 class="h1">Entdecken</h1><div class="car" id="car">'+car+'</div><div class="dots" id="dots">'+COLL.map(function(c,i){return '<i class="'+(i===0?'on':'')+'"></i>';}).join('')+'</div>'+
 sec('Bauwerke',1,'l-bauwerke')+'<div class="rail">'+B.map(function(b){return pcard(b);}).join('')+'</div>'+
 sec('Stile',1,'l-stile')+'<div class="rail">'+ST.map(function(s){var n=B.filter(function(b){return b.styles.indexOf(s.k)>=0;});return '<button class="pc sq" data-act="go" data-id="s-'+s.k+'">'+pic(n[0],'meet','Max')+'<span class="shade"></span><span class="t">'+s.k+'</span></button>';}).join('')+'</div>'+
 sec('Archiv',1,'l-archiv')+'<div class="rail">'+[0,1,2,3,4,5,6].map(function(k){var d=dayOf(k);return pcard(d.b);}).join('')+'</div>';
}
var TILES=[['Bauwerke','l-bauwerke','holstentor'],['Architekten','l-architekten','buddenbrookhaus'],['Stile','l-stile','marienkirche'],['Stadtführer','c-stadtfuehrer','rathaus'],['Archiv','l-archiv','schiffergesellschaft'],['Sammlungen','l-sammlungen','heiligen-geist-hospital']];
function searchRes(q){
 q=q.trim().toLowerCase();var h='';
 var bl=B.filter(function(b){return (b.name+' '+b.kind+' '+b.styleLabel+' '+b.year+' '+b.addr+' '+b.teaser+' '+b.facts.map(function(f){return f[1];}).join(' ')).toLowerCase().indexOf(q)>=0;});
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
 '<p class="about"><b>Baukunst</b> zeigt bekannte Bauwerke aus aller Welt. Fotos, Jahreszahlen, Architekten und Stile stammen aus Wikidata und Wikimedia Commons, die Kurztexte aus Wikipedia (CC BY-SA). Jedes Foto trägt Urheber und Lizenz. Die sieben Bauwerke der Lübecker Altstadt sind von Hand geschrieben, mit gezeichneten Fassaden und einer stilisierten 3D-Ansicht. Favoriten, Pinnwände und Notizen werden nur in diesem Browser gespeichert.</p></div>';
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
 v.innerHTML=h;renderTabs();renderSheet();updateEdge();v.scrollTop=reset?0:sv;after3D();
}
function show(r,keep){
 if(TABS.indexOf(r)>=0){st.tab=r;st.hist=[];}
 else if(keep!==true&&st.route&&st.route!==r){st.hist.push(st.route);}
 st.route=r;st.sheet=null;st.full=false;render(true);
}
function go(r){show(r);try{location.hash=r;}catch(e){}}
function back(){var r=st.hist.pop()||st.tab;st.route=r;st.sheet=null;st.full=false;render(true);try{location.hash=r;}catch(e){}}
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
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(st.full){setFull(false);}else if(st.sheet){st.sheet=null;renderSheet();}}});
window.addEventListener('hashchange',function(){var h=location.hash.slice(1);if(h&&h!==st.route){show(h,true);}});
var h0='';try{h0=location.hash.slice(1);}catch(e){}
show(h0&&html(h0)!==null?h0:'heute',true);
}

(function(){
 function j(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.json();}).catch(function(){return [];});}
 Promise.all([j('buildings.json'),j('architects.json'),j('architects-manual.json')]).then(function(r){start(r[0],r[1],r[2]);});
})();

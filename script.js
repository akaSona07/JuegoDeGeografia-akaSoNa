// Formato: código flagcdn | Nombre | alias aceptados (separados por comas)
const UN=`af|Afganistán
al|Albania
de|Alemania
ad|Andorra
ao|Angola
ag|Antigua y Barbuda|antigua
sa|Arabia Saudí|arabia saudita,arabia
dz|Argelia
ar|Argentina
am|Armenia
au|Australia
at|Austria
az|Azerbaiyán
bs|Bahamas
bd|Bangladés|bangladesh
bb|Barbados
bh|Baréin|bahrein
be|Bélgica
bz|Belice
bj|Benín
by|Bielorrusia|belarus
mm|Birmania|myanmar
bo|Bolivia
ba|Bosnia y Herzegovina|bosnia
bw|Botsuana|botswana
br|Brasil
bn|Brunéi|brunei
bg|Bulgaria
bf|Burkina Faso
bi|Burundi
bt|Bután
cv|Cabo Verde|cape verde
kh|Camboya
cm|Camerún
ca|Canadá
qa|Catar|qatar
td|Chad
cl|Chile
cn|China|republica popular china
cy|Chipre
co|Colombia
km|Comoras
cg|República del Congo|congo brazzaville,congo
cd|República Democrática del Congo|rdc,rd congo,congo kinshasa
kp|Corea del Norte|corea norte
kr|Corea del Sur|corea sur
ci|Costa de Marfil|cote d ivoire
cr|Costa Rica
hr|Croacia
cu|Cuba
dk|Dinamarca
dm|Dominica
ec|Ecuador
eg|Egipto
sv|El Salvador
ae|Emiratos Árabes Unidos|eau,emiratos,emiratos arabes,uae
er|Eritrea
sk|Eslovaquia
si|Eslovenia
es|España | españita,el mejor pais 
us|Estados Unidos|eeuu,usa,us,estados unidos de america,united states
ee|Estonia
sz|Esuatini|suazilandia,swazilandia,eswatini
et|Etiopía
ph|Filipinas
fi|Finlandia
fj|Fiyi|fiji
fr|Francia
ga|Gabón
gm|Gambia
ge|Georgia
gh|Ghana
gd|Granada
gr|Grecia
gt|Guatemala
gn|Guinea
gq|Guinea Ecuatorial
gw|Guinea-Bisáu|guinea bissau
gy|Guyana
ht|Haití
hn|Honduras
hu|Hungría
in|India
id|Indonesia
iq|Irak|iraq
ir|Irán
ie|Irlanda
is|Islandia
mh|Islas Marshall|marshall
sb|Islas Salomón|salomon
il|Israel
it|Italia
jm|Jamaica
jp|Japón
jo|Jordania
kz|Kazajistán
ke|Kenia
kg|Kirguistán
ki|Kiribati
kw|Kuwait
la|Laos
ls|Lesoto
lv|Letonia
lb|Líbano
lr|Liberia
ly|Libia
li|Liechtenstein
lt|Lituania
lu|Luxemburgo
mk|Macedonia del Norte|macedonia
mg|Madagascar
my|Malasia
mw|Malaui|malawi
mv|Maldivas
ml|Malí
mt|Malta
ma|Marruecos
mu|Mauricio
mr|Mauritania
mx|México|mejico
fm|Micronesia
md|Moldavia|moldova
mc|Mónaco
mn|Mongolia
me|Montenegro
mz|Mozambique
na|Namibia
nr|Nauru
np|Nepal
ni|Nicaragua
ne|Níger
ng|Nigeria
no|Noruega
nz|Nueva Zelanda|nueva zelandia
om|Omán
nl|Países Bajos|holanda
pk|Pakistán
pw|Palaos|palau
pa|Panamá
pg|Papúa Nueva Guinea|papua
py|Paraguay
pe|Perú
pl|Polonia
pt|Portugal
gb|Reino Unido|uk,gran bretana,inglaterra
cf|República Centroafricana|centroafrica,rca
cz|República Checa|chequia
do|República Dominicana
rw|Ruanda|rwanda
ro|Rumanía
ru|Rusia
ws|Samoa
kn|San Cristóbal y Nieves|san cristobal,saint kitts
sm|San Marino
vc|San Vicente y las Granadinas|san vicente
lc|Santa Lucía
st|Santo Tomé y Príncipe|santo tome
sn|Senegal
rs|Serbia
sc|Seychelles
sl|Sierra Leona
sg|Singapur
sy|Siria
so|Somalia
lk|Sri Lanka
za|Sudáfrica
sd|Sudán
ss|Sudán del Sur
se|Suecia
ch|Suiza
sr|Surinam
th|Tailandia
tz|Tanzania
tj|Tayikistán
tl|Timor Oriental|timor leste,timor
tg|Togo
to|Tonga
tt|Trinidad y Tobago|trinidad
tn|Túnez
tm|Turkmenistán
tr|Turquía
tv|Tuvalu
ua|Ucrania
ug|Uganda
uy|Uruguay
uz|Uzbekistán
vu|Vanuatu
ve|Venezuela
vn|Vietnam
ye|Yemen
dj|Yibuti|djibouti
zm|Zambia
zw|Zimbabue|zimbabwe`;
const EX=`va|Vaticano|ciudad del vaticano,santa sede
ps|Palestina|estado de palestina
tw|Taiwán|republica de china
xk|Kosovo
eh|Sahara Occidental|sahara
ck|Islas Cook|cook
nu|Niue
gl|Groenlandia
pr|Puerto Rico
hk|Hong Kong
mo|Macao|macau
fo|Islas Feroe|feroe
gi|Gibraltar`;

const $ = id => document.getElementById(id);
// Sin acentos, mayúsculas, espacios ni signos
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
const parse = (raw, un) => raw.trim().split("\n").map(l => {
  const [c, n, a = ""] = l.split("|");
  return { c, n, un, names: [n, ...a.split(",")].filter(Boolean).map(norm) };
});
const DATA = [...parse(UN, true), ...parse(EX, false)];

// ¿Se diferencian en como mucho una letra (cambiada, de más o de menos)?
function d1(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

function check(raw, t) {
  const g = norm(raw);
  if (!g) return false;
  if (t.names.includes(g)) return "exact";                              // respuesta exacta
  if (DATA.some(o => o !== t && o.names.includes(g))) return false;  // es otro país (Irán/Irak...)
  const near = o => o.names.some(n => n.length >= 5 && d1(g, n));    // 1 letra de margen, solo nombres largos
  return near(t) && !DATA.some(o => o !== t && near(o)) ? "typo" : false;
}

// Fuentes de banderas, en orden. Si una falla, prueba la siguiente.
const FLAGS = {}; // lo rellena make_offline.py (banderas incrustadas, sin internet)
const SRC = [
  c => `https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.3.2/flags/4x3/${c}.svg`,
  c => `https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/4.1.2/flags/4x3/${c}.svg`,
  c => `https://flagcdn.com/w640/${c}.png`
];
let srcTry = 0;
const showFlag = () => { $("flag").src = FLAGS[cur.c] || SRC[srcTry](cur.c); };

let deck = [], cur = null, locked = false;
const S = { r: 0, a: 0, f: 0, v: 0 };
let timer = null;
const clearTimer = () => { clearInterval(timer); timer = null; };
// Pasa sola a la siguiente bandera: 1 s si aciertas, 5 s si fallas o revelas
function startTimer(secs) {
  let left = secs;
  const lbl = POINTS && over() ? "Resultado" : "Siguiente";
  $("go").textContent = `${lbl} (${left})`;
  timer = setInterval(() => {
    left--;
    if (left <= 0) next(); else $("go").textContent = `${lbl} (${left})`;
  }, 1000);
}

function build() {
  const pool = DATA.filter(o => MODE === "flag" || MAPK[o.k]);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  deck = pool;
}

function stamp(cls, text) {
  const s = $("stamp");
  s.className = "sello";
  if (!cls) return;
  void s.offsetWidth;
  s.textContent = text;
  s.className = "sello visible " + cls;
}

function stats() {
  $("sr").textContent = S.r; $("sa").textContent = S.a;
  $("sf").textContent = S.f; $("sv").textContent = S.v;
  if (POINTS) pst();
}

function next() {
  clearTimer();
  if (POINTS && over()) return finish();
  if (!deck.length) build();
  if (!deck.length) return;
  cur = deck.pop();
  locked = false;
  t0 = performance.now();
  $("gain").className = "puntos-flotantes";
  stamp();
  const click = MODE === "click";
  $("ans").value = "";
  $("ans").hidden = $("go").hidden = click;
  $("ans").disabled = false;
  $("go").textContent = "Comprobar";
  $("rev").disabled = false;
  if (MODE === "flag") { srcTry = 0; showFlag(); $("msg").textContent = ""; }
  else {
    clearMarks();
    if (click) { $("msg").textContent = `Pulsa en el mapa: ${cur.n}`; setVB(WV); }
    else { mark(cur.k, "objetivo"); $("msg").textContent = "¿Qué país está iluminado?"; focus(cur.k); }
  }
  if (!click) $("ans").focus();
}

function resolve(kind, text, cls, label, q) {
  locked = true;
  let gain = 0;
  if (POINTS) {
    if (kind === "a") {
      const base = q === "typo" ? 70 : 100 + Math.round(50 * Math.max(0, 1 - (performance.now() - t0) / 10000));
      gain = Math.round(base * mult());
      P.score += gain; P.streak++; P.max = Math.max(P.max, P.streak);
    } else { P.streak = 0; if (SURV) L--; }
  }
  S.r++; S[kind]++;
  stats();
  gainFx(gain);
  stamp(cls, label);
  $("msg").textContent = text;
  $("ans").disabled = true;
  $("rev").disabled = true;
  $("go").hidden = false;
  if (MODE !== "flag") {
    mark(cur.k, kind === "a" || MODE === "click" ? "correcto" : "objetivo");
    if (kind !== "a") focus(cur.k);
  }
  startTimer(kind === "a" ? 1 : 5);
  $("go").focus();
}

$("form").addEventListener("submit", e => {
  e.preventDefault();
  if (locked) return next();
  const v = $("ans").value;
  if (!v.trim()) return;
  const q = check(v, cur);
  if (q) resolve("a", q === "typo" ? `Casi: se escribe ${cur.n}.` : `Correcto: ${cur.n}.`, "acierto", "¡Acierto!", q);
  else resolve("f", MODE === "flag" ? `No era esa. Esta bandera es de ${cur.n}.` : `No era ese. Es ${cur.n}.`, "fallo", "Fallo");
});
$("rev").addEventListener("click", () => {
  if (!locked) resolve("v", MODE === "flag" ? `Es la bandera de ${cur.n}.` : `Era ${cur.n}.`, "revelada", "Revelada");
});
$("flag").addEventListener("error", () => {
  if (!FLAGS[cur.c] && srcTry < SRC.length - 1) { srcTry++; return showFlag(); }
  $("msg").textContent = "No se pudo cargar la bandera. Comprueba tu conexión a internet.";
});

// ---------- Mapa ----------
let MODE = "flag";
const MAPK = {}; // clave -> {bb, cx, cy, name}
const MAPDATA = null; // lo rellena make_offline.py (mapa incrustado, sin internet)
const MAPSRC = [
  "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json",
  "https://unpkg.com/world-atlas@2.0.2/countries-50m.json"
];
// Código ISO numérico de cada país (el mapa los identifica así)
const NUM = Object.fromEntries("by:112,af:4,al:8,dz:12,ad:20,ao:24,ag:28,ar:32,am:51,au:36,at:40,az:31,bs:44,bh:48,bd:50,bb:52,be:56,bz:84,bj:204,bt:64,bo:68,ba:70,bw:72,br:76,bn:96,bg:100,bf:854,bi:108,kh:116,cm:120,ca:124,cv:132,cf:140,td:148,cl:152,cn:156,co:170,km:174,cg:178,cd:180,cr:188,ci:384,hr:191,cu:192,cy:196,cz:203,dk:208,dj:262,dm:212,do:214,ec:218,eg:818,sv:222,gq:226,er:232,ee:233,sz:748,et:231,fj:242,fi:246,fr:250,ga:266,gm:270,ge:268,de:276,gh:288,gr:300,gd:308,gt:320,gn:324,gw:624,gy:328,ht:332,hn:340,hu:348,is:352,in:356,id:360,ir:364,iq:368,ie:372,il:376,it:380,jm:388,jp:392,jo:400,kz:398,ke:404,ki:296,kp:408,kr:410,kw:414,kg:417,la:418,lv:428,lb:422,ls:426,lr:430,ly:434,li:438,lt:440,lu:442,mg:450,mw:454,my:458,mv:462,ml:466,mt:470,mh:584,mr:478,mu:480,mx:484,fm:583,md:498,mc:492,mn:496,me:499,ma:504,mz:508,mm:104,na:516,nr:520,np:524,nl:528,nz:554,ni:558,ne:562,ng:566,mk:807,no:578,om:512,pk:586,pw:585,pa:591,pg:598,py:600,pe:604,ph:608,pl:616,pt:620,qa:634,ro:642,ru:643,rw:646,kn:659,lc:662,vc:670,ws:882,sm:674,st:678,sa:682,sn:686,rs:688,sc:690,sl:694,sg:702,sk:703,si:705,sb:90,so:706,za:710,ss:728,es:724,lk:144,sd:729,sr:740,se:752,ch:756,sy:760,tj:762,tz:834,th:764,tl:626,tg:768,to:776,tt:780,tn:788,tr:792,tm:795,tv:798,ug:800,ua:804,ae:784,gb:826,us:840,uy:858,uz:860,vu:548,ve:862,vn:704,ye:887,zm:894,zw:716,va:336,ps:275,tw:158,eh:732,ck:184,nu:570,gl:304,pr:630,hk:344,mo:446,fo:234,gi:292"
  .split(",").map(p => { const [a, b] = p.split(":"); return [a, String(+b)]; }));
DATA.forEach(o => { o.k = o.c === "xk" ? "Kosovo" : NUM[o.c]; });

const WV = [-180, -85, 360, 145];
let vb = WV.slice();
function setVB(v) {
  const w = Math.min(360, Math.max(4, v[2])), h = w * 145 / 360;
  vb = [Math.min(180 - w, Math.max(-180, v[0])), Math.min(60 - h, Math.max(-85, v[1])), w, h];
  $("map").setAttribute("viewBox", vb.join(" "));
}
const zoomAt = (f, cx, cy) => setVB([cx - (cx - vb[0]) * f, cy - (cy - vb[1]) * f, vb[2] * f, vb[3] * f]);
// Países pequeños: vista regional centrada en ellos. Grandes: mundo entero.
function focus(k) {
  const m = MAPK[k], d = Math.max(m.bb[2] - m.bb[0], m.bb[3] - m.bb[1]);
  if (d >= 25) return setVB(WV);
  const w = Math.min(360, Math.max(30, d * 4));
  setVB([m.cx - w / 2, m.cy - w * 145 / 720, w, w * 145 / 360]);
}
const els = k => $("map").querySelectorAll(`[data-k="${CSS.escape(k)}"]`);
const mark = (k, c) => els(k).forEach(e => e.classList.add(c));
const clearMarks = () => $("map").querySelectorAll(".objetivo,.correcto,.incorrecto").forEach(e => e.classList.remove("objetivo", "correcto", "incorrecto"));

function buildMap(topo) {
  const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
  const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, -(y * sy + ty)]; }); });
  const arc = i => i >= 0 ? arcs[i] : arcs[~i].slice().reverse();
  const ring = r => r.flatMap((i, k) => k ? arc(i).slice(1) : arc(i));
  const grow = (b, x, y) => { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; };
  let out = "";
  for (const g of topo.objects.countries.geometries) {
    if (g.id === "010") continue; // Antártida
    const k = g.id !== undefined ? String(+g.id) : g.properties.name;
    let d = "", F = [1e9, 1e9, -1e9, -1e9], B = null, best = -1;
    for (const poly of g.type === "Polygon" ? [g.arcs] : g.arcs) {
      const b = [1e9, 1e9, -1e9, -1e9];
      poly.forEach((r, j) => {
        const pts = ring(r);
        if (j === 0) pts.forEach(([x, y]) => grow(b, x, y));
        d += "M" + pts.map(([x, y]) => x.toFixed(2) + "," + y.toFixed(2)).join("L") + "Z";
      });
      grow(F, b[0], b[1]); grow(F, b[2], b[3]);
      const area = (b[2] - b[0]) * (b[3] - b[1]);
      if (area > best) { best = area; B = b; }
    }
    const bb = F[2] - F[0] > 200 ? B : F; // países que cruzan el antimeridiano (Fiyi, Rusia...)
    const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
    MAPK[k] = { bb, cx, cy, name: g.properties.name };
    out += `<path data-k="${k}" d="${d}"/>`;
    if (Math.max(bb[2] - bb[0], bb[3] - bb[1]) < 3) // diminuto: círculo para verlo y pulsarlo
      out += `<circle class="anillo" data-k="${k}" cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="1.4"/>`;
  }
  $("map").innerHTML = out;
}

let mapReady = null;
function loadMap() {
  if (mapReady) return mapReady;
  mapReady = (async () => {
    let topo = MAPDATA;
    for (const u of MAPSRC) {
      if (topo) break;
      try { const r = await fetch(u); if (r.ok) topo = await r.json(); } catch (e) {}
    }
    if (!topo) throw new Error("sin mapa");
    buildMap(topo);
  })();
  mapReady.catch(() => { mapReady = null; });
  return mapReady;
}

// Pulsar / arrastrar / zoom
const svg = $("map");
let drag = null, moved = false;
svg.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, vb: vb.slice() }; moved = false; svg.setPointerCapture(e.pointerId); });
svg.addEventListener("pointermove", e => {
  if (!drag) return;
  const r = svg.getBoundingClientRect(), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
  if (moved) setVB([drag.vb[0] - dx * drag.vb[2] / r.width, drag.vb[1] - dy * drag.vb[3] / r.height, drag.vb[2], drag.vb[3]]);
});
svg.addEventListener("pointerup", e => { drag = null; if (!moved) pick(document.elementFromPoint(e.clientX, e.clientY)); });
svg.addEventListener("pointercancel", () => { drag = null; });
svg.addEventListener("wheel", e => {
  e.preventDefault();
  const r = svg.getBoundingClientRect();
  zoomAt(e.deltaY < 0 ? 0.8 : 1.25, vb[0] + (e.clientX - r.left) / r.width * vb[2], vb[1] + (e.clientY - r.top) / r.height * vb[3]);
}, { passive: false });
$("zi").addEventListener("click", () => zoomAt(0.6, vb[0] + vb[2] / 2, vb[1] + vb[3] / 2));
$("zo").addEventListener("click", () => zoomAt(1 / 0.6, vb[0] + vb[2] / 2, vb[1] + vb[3] / 2));
$("zr").addEventListener("click", () => setVB(WV));

function pick(el) {
  const t = el && el.closest && el.closest("[data-k]");
  if (!t || locked || MODE !== "click") return;
  const k = t.dataset.k;
  if (k === cur.k) return resolve("a", `Correcto: ${cur.n}.`, "acierto", "¡Acierto!", "exact");
  const o = DATA.find(o => o.k === k), name = o ? o.n : MAPK[k].name;
  mark(k, "incorrecto");
  resolve("f", `Has pulsado ${name}. ${cur.n} está en verde.`, "fallo", "Fallo");
}

// ---------- Puntos y récords (v2.0) ----------
const ROUNDS = 20; // banderas por partida con puntos (cámbialo aquí)
const NAMES = { flag: "Nivel 1 · Adivina la bandera", type: "Nivel 2A · Adivina el país en el mapa", click: "Nivel 2B · Pulsa el país en el mapa" };
for (const k of ["flag", "type", "click"]) NAMES["s" + k] = "Supervivencia · " + NAMES[k];
const BTN = { flag: "b1", type: "b2", click: "b3", sflag: "b4", stype: "b5", sclick: "b6" };
const RK = "akasona-v2-records";
let POINTS = false, t0 = 0, P = { score: 0, streak: 0, max: 0 }, saveFailed = false, armed = null;
let SURV = false, L = 3;
const LIVES = 3;
const gkey = () => (SURV ? "s" : "") + MODE; // clave de récords y ranking: flag, sflag...
const over = () => SURV ? (L <= 0 || (!deck.length && S.r > 0)) : S.r >= ROUNDS;
const loadRec = () => { try { return JSON.parse(localStorage.getItem(RK)) || {}; } catch (e) { return {}; } };
let REC = loadRec();
function saveRec() { try { localStorage.setItem(RK, JSON.stringify(REC)); saveFailed = false; } catch (e) { saveFailed = true; } }
const mult = () => Math.min(2, 1 + 0.1 * P.streak);

function pst() {
  $("pp").textContent = P.score; $("pk").textContent = P.streak;
  $("pkt").textContent = "Racha ×" + mult().toFixed(1);
  $("pr").textContent = SURV ? "♥".repeat(Math.max(L, 0)) + "♡".repeat(LIVES - Math.max(L, 0)) : S.r + "/" + ROUNDS; $("pa").textContent = S.a;
}
function gainFx(g) {
  const e = $("gain");
  e.className = "puntos-flotantes";
  if (!POINTS || !g) return;
  void e.offsetWidth;
  e.textContent = "+" + g;
  e.className = "puntos-flotantes visible";
}
function refreshMenu() {
  for (const m in BTN) {
    const r = REC[m];
    const suf = m[0] === "s" ? "" : ` · ${ROUNDS} banderas`;
    $(BTN[m]).textContent = (r && r.score ? `Mejor: ${r.score}` : "Sin récord todavía") + suf;
  }
}
function finish() {
  clearTimer();
  const K = gkey(), old = REC[K] || {};
  const isRec = P.score > (old.score || 0);
  REC[K] = {
    score: isRec ? P.score : old.score || 0,
    correct: isRec ? S.a : old.correct || 0,
    date: isRec ? new Date().toLocaleDateString("es-ES") : old.date || "",
    streak: Math.max(old.streak || 0, P.max)
  };
  saveRec();
  $("game").hidden = true; $("end").hidden = false;
  $("emode").textContent = NAMES[K];
  $("escore").textContent = P.score;
  $("edet").textContent = `Aciertos ${S.a} · Fallos ${S.f} · Reveladas ${S.v} · Racha máxima ${P.max}` + (SURV ? ` · Rondas ${S.r}` + (L > 0 ? " · ¡Has completado todas las banderas!" : "") : "");
  $("erec").hidden = !isRec;
  $("ebest").textContent = isRec ? "" : `Tu récord en este modo: ${REC[K].score}`;
  $("esave").textContent = saveFailed ? "No se pudo guardar el récord en este dispositivo." : "";
  if (ONLINE && P.score > 0) showOnline(); else $("online").hidden = true;
}
function showRecs() {
  $("menu").hidden = true; $("recs").hidden = false;
  $("reclist").innerHTML = Object.keys(NAMES).map(m => {
    const r = REC[m];
    return `<div class="tarjeta-record"><h3>${NAMES[m]}</h3>` + (r && r.score
      ? `<p><b>${r.score}</b> puntos · ${r.correct}${m[0] === "s" ? "" : "/" + ROUNDS} aciertos · ${r.date}</p><p>Mejor racha: ${r.streak}</p>`
      : `<p>Sin récord todavía.</p>`) + `</div>`;
  }).join("");
}
function disarm() { clearTimeout(armed); armed = null; $("recdel").textContent = "Borrar récords"; }

// ---------- Ranking global (Supabase) ----------
// Rellena estas dos líneas con los datos de tu proyecto (Project Settings > API).
// Es la clave PÚBLICA (anon / publishable). NUNCA pongas aquí la service_role.
const SB_URL = "https://lonbesnpwtqemnfbbxkx.supabase.co"; // p. ej. "https://abcdefgh.supabase.co"
const SB_KEY = "sb_publishable_7XT5M33MQLgklqughxf7eQ_HZbuYCsx"; // p. ej. "eyJ..." o "sb_publishable_..."
const ONLINE = !!(SB_URL && SB_KEY);
const NK = "akasona-nick";
const getNick = () => { try { return localStorage.getItem(NK) || ""; } catch (e) { return ""; } };
const setNick = v => { try { localStorage.setItem(NK, v); } catch (e) {} };
function sb(path, opt = {}) {
  const key = SB_KEY.trim();
  const base = SB_URL.trim().replace(/\/rest\/v1.*$/, "").replace(/\/+$/, "");
  const h = { apikey: key, "Content-Type": "application/json", ...(opt.headers || {}) };
  if (key.startsWith("eyJ")) h.Authorization = "Bearer " + key; // las claves nuevas (sb_publishable_) no la necesitan
  return fetch(base + "/rest/v1/" + path, { ...opt, headers: h });
}
async function httpErr(r) {
  let m = "";
  try { const j = await r.json(); m = j.message || j.hint || j.error || ""; } catch (e) {}
  return new Error("error " + r.status + (m ? ": " + m : ""));
}
const why = e => e instanceof TypeError ? "sin conexión, o la red bloquea supabase.co, o la URL está mal escrita" : e.message;
async function topList(mode) {
  const r = await sb(`ranking?mode=eq.${mode}&select=name,score,correct,streak&order=score.desc,created_at.asc&limit=100`);
  if (!r.ok) throw await httpErr(r);
  return r.json();
}
async function sendScore(name) {
  const r = await sb("scores", { method: "POST", headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ mode: gkey(), name, score: P.score, correct: S.a, streak: P.max }) });
  if (!r.ok) throw await httpErr(r);
}
const mkEl = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };
function renderTop(list, rows, me) {
  list.innerHTML = "";
  rows.slice(0, 10).forEach((r, i) => {
    const li = mkEl("li", undefined, me && r.name.toLowerCase() === me.toLowerCase() ? "es-tuyo" : "");
    li.append(mkEl("span", String(i + 1)), mkEl("span", r.name, "nombre-jugador"), mkEl("b", String(r.score)));
    list.append(li);
  });
}
function showOnline() {
  $("online").hidden = false;
  $("etop").innerHTML = "";
  const nick = getNick();
  $("nick").value = nick;
  $("nickrow").hidden = !!nick;
  $("nchange").hidden = true;
  $("nstatus").textContent = "No pongas tu nombre real.";
  if (nick) submitScore(nick);
}
async function submitScore(raw) {
  const nick = raw.trim().slice(0, 20);
  if (!nick) { $("nstatus").textContent = "Escribe un apodo."; return; }
  setNick(nick);
  $("nstatus").textContent = "Enviando…";
  try { await sendScore(nick); }
  catch (e) { $("nickrow").hidden = false; $("nick").value = nick; $("nstatus").textContent = "No se pudo enviar (" + why(e) + "). Pulsa de nuevo en Enviar."; return; }
  $("nickrow").hidden = true; $("nchange").hidden = false;
  try {
    const rows = await topList(gkey());
    renderTop($("etop"), rows, nick);
    const pos = rows.findIndex(r => r.name.toLowerCase() === nick.toLowerCase()) + 1;
    $("nstatus").textContent = pos ? `Enviado como ${nick}. Eres el nº ${pos} del ranking.` : `Enviado como ${nick}.`;
  } catch (e) { $("nstatus").textContent = `Enviado como ${nick}.`; }
}
let rankReq = 0, RKIND = "", rankM = "flag";
async function loadRank(m) {
  const id = ++rankReq; rankM = m;
  ["r1", "r2", "r3"].forEach(b => $(b).classList.toggle("activa", $(b).dataset.m === m));
  $("rtop").innerHTML = ""; $("rstat").textContent = "Cargando…";
  try {
    const rows = await topList(RKIND + m);
    if (id !== rankReq) return;
    renderTop($("rtop"), rows, getNick());
    $("rstat").textContent = rows.length ? "" : "Todavía no hay puntuaciones en este modo.";
  } catch (e) { if (id === rankReq) $("rstat").textContent = "No se pudo cargar el ranking (" + why(e) + ")."; }
}

async function start(m, pts, surv) {
  MODE = m; POINTS = !!pts; SURV = !!surv; L = LIVES;
  P = { score: 0, streak: 0, max: 0 };
  S.r = S.a = S.f = S.v = 0; stats();
  clearTimer();
  $("menu").hidden = true; $("classicmenu").hidden = true; $("freemenu").hidden = true; $("end").hidden = true; $("game").hidden = false;
  $("prt").textContent = SURV ? "Vidas" : "Rondas";
  $("survmenu").hidden = true;
  $("fstats").hidden = POINTS; $("pstats").hidden = !POINTS;
  $("back").textContent = POINTS ? "Abandonar" : "Modos";
  $("plate").classList.toggle("con-mapa", m !== "flag");
  $("flag").hidden = m !== "flag"; $("mapbox").hidden = m === "flag";
  $("stamp").className = "sello";
  $("gain").className = "puntos-flotantes";
  if (m !== "flag") {
    $("msg").textContent = "Cargando el mapa...";
    $("ans").hidden = $("go").hidden = true;
    try { await loadMap(); }
    catch (e) { $("msg").textContent = "No se pudo cargar el mapa. Comprueba tu conexión o usa la versión offline."; return; }
  }
  build(); next();
}
function toMenu() {
  clearTimer(); $("game").hidden = true;
  $("classicmenu").hidden = true;
  if (POINTS) { refreshMenu(); (SURV ? $("survmenu") : $("menu")).hidden = false; } else $("freemenu").hidden = false;
}
$("p1").addEventListener("click", () => start("flag", true));
$("p2").addEventListener("click", () => start("type", true));
$("p3").addEventListener("click", () => start("click", true));
$("mclasico").addEventListener("click", () => { $("menu").hidden = true; $("classicmenu").hidden = false; });
$("cback").addEventListener("click", () => { $("classicmenu").hidden = true; $("menu").hidden = false; });
$("m1").addEventListener("click", () => start("flag"));
$("m2").addEventListener("click", () => start("type"));
$("m3").addEventListener("click", () => start("click"));
$("free").addEventListener("click", () => { $("menu").hidden = true; $("freemenu").hidden = false; });
$("fback").addEventListener("click", () => { $("freemenu").hidden = true; $("menu").hidden = false; });
$("recbtn").addEventListener("click", showRecs);
$("recback").addEventListener("click", () => { disarm(); $("recs").hidden = true; $("menu").hidden = false; });
$("recdel").addEventListener("click", () => {
  if (!armed) { $("recdel").textContent = "¿Seguro? Pulsa otra vez"; armed = setTimeout(disarm, 4000); return; }
  REC = {}; saveRec(); disarm(); showRecs();
});
$("rankbtn").hidden = !ONLINE;
$("rankbtn").addEventListener("click", () => { $("menu").hidden = true; $("rank").hidden = false; loadRank("flag"); });
$("rankback").addEventListener("click", () => { rankReq++; $("rank").hidden = true; $("menu").hidden = false; });
["r1", "r2", "r3"].forEach(b => $(b).addEventListener("click", () => loadRank($(b).dataset.m)));
$("nsend").addEventListener("click", () => submitScore($("nick").value));
$("nick").addEventListener("keydown", e => { if (e.key === "Enter") submitScore($("nick").value); });
$("nchange").addEventListener("click", () => { setNick(""); $("nchange").hidden = true; $("nstatus").textContent = "Se te pedirá un apodo en la próxima partida."; });
$("shint").textContent = `Tienes ${LIVES} vidas. Fallar o revelar cuesta una. La partida acaba al quedarte sin vidas (o al acertar las ${DATA.length} banderas).`;
$("survbtn").addEventListener("click", () => { $("menu").hidden = true; $("survmenu").hidden = false; });
$("sback").addEventListener("click", () => { $("survmenu").hidden = true; $("menu").hidden = false; });
$("sp1").addEventListener("click", () => start("flag", true, true));
$("sp2").addEventListener("click", () => start("type", true, true));
$("sp3").addEventListener("click", () => start("click", true, true));
["rk0", "rk1"].forEach((b, i) => $(b).addEventListener("click", () => {
  RKIND = i ? "s" : "";
  $("rk0").classList.toggle("activa", !i); $("rk1").classList.toggle("activa", !!i);
  loadRank(rankM);
}));
$("again").addEventListener("click", () => start(MODE, true, SURV));
$("endmenu").addEventListener("click", () => { $("end").hidden = true; refreshMenu(); $("menu").hidden = false; });
$("back").addEventListener("click", toMenu);
$("mhint").textContent = `${ROUNDS} banderas por partida. 100 puntos por acierto, hasta +50 por rapidez y racha de hasta ×2.`;
$("rhint").textContent = `Tu mejor partida de ${ROUNDS} banderas en cada modo.`;
refreshMenu();

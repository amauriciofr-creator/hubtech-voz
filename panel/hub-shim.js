// Panel HUBTECH (web): reemplaza las funciones de Claude (base de datos, Google Sheets, usuario, descargas)
// por llamadas al servidor del panel en Google Apps Script.
(() => {
const API = window.HUB_API || "";
const LS = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k, v){ try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(e){} } };
let sess = null; try { sess = JSON.parse(LS.get("hubtech.sess") || "null"); } catch(e){}

async function post(body){
  // sin respuesta en 90 s se corta: una llamada colgada (internet que se cae, equipo que se suspende) dejaba el panel sin actualizar hasta recargar
  const ac = typeof AbortController === "function" ? new AbortController() : null, to = ac ? setTimeout(() => ac.abort(), 90000) : 0;
  let r;
  try { r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow", signal: ac?.signal }); }
  catch(e){ throw Object.assign(new Error(e?.name === "AbortError" ? "Tiempo de espera agotado" : String(e?.message || e)), { code: "server_unavailable" }); }
  finally { clearTimeout(to); }
  if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { code: "server_unavailable" });
  const j = await r.json();
  if (j.error === "auth"){ try { localStorage.removeItem(CKEY()); } catch(e){} LS.set("hubtech.sess", null); try { sessionStorage.removeItem("hubtech.user"); } catch(e){} location.reload(); throw Object.assign(new Error("Sesión vencida"), { code: "auth" }); }
  if (j.error) throw Object.assign(new Error(j.message || j.error), { code: j.error });
  return j;
}

// agrupa las lecturas y escrituras hechas al mismo tiempo en una sola llamada
let q = [], timer = null;
function call(op){
  return new Promise((res, rej) => { q.push({ op, res, rej }); if (!timer) timer = setTimeout(flush, 0); });
}
async function flush(){
  timer = null;
  const items = q.splice(0, 60);
  if (q.length) timer = setTimeout(flush, 0);
  try {
    const j = await post({ op: "batch", t: sess?.token, ops: items.map(i => i.op) });
    items.forEach((it, k) => { const r = j.res[k]; if (r?.error) it.rej(Object.assign(new Error(r.message || r.error), { code: r.error })); else it.res(r); });
  } catch(e){ items.forEach(it => it.rej(e)); }
}

const snap = (p, r) => ({ id: p.split("/").pop(), exists: !!r.exists, data: () => r.data == null ? undefined : JSON.parse(JSON.stringify(r.data)) });
const plain = d => JSON.parse(JSON.stringify(d ?? null));

// ---- copia local de todos los datos: el panel abre al instante con la última copia y se pone al día solo ----
const TTL = 25000;                       // una copia de menos de 25 s se usa sin preguntar al servidor
const CKEY = () => "hubtech.cache." + (sess?.user || "");
let mem = null, memAt = 0, dumping = null, writes = {}, noDump = false;
const gz = typeof DecompressionStream === "function";
async function unz(b64){
  const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  return await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}
function fetchDump(){
  if (dumping) return dumping;
  const t0 = Date.now();
  dumping = (async () => {
    const j = await post({ op: "dump", t: sess?.token, z: gz });
    const txt = j.z ? await unz(j.z) : j.json;
    const docs = JSON.parse(txt).docs;
    for (const [p, w] of Object.entries(writes)){ if (w.t >= t0) { if (w.d == null) delete docs[p]; else docs[p] = w.d; } else delete writes[p]; }
    const changed = !mem || JSON.stringify(mem) !== JSON.stringify(docs);
    mem = docs; memAt = Date.now();
    try { localStorage.setItem(CKEY(), j.z ? "z:" + j.z : "j:" + txt); } catch(e){}
    return changed;
  })().finally(() => { dumping = null; });
  return dumping;
}
async function ensure(){
  if (noDump) return false;
  if (!mem || Date.now() - memAt > TTL){ try { await fetchDump(); } catch(e){ if (e.code === "bad_op"){ noDump = true; mem = null; return false; } if (!mem) throw e; } }
  return true;
}
// arranque: si hay copia guardada, se usa ya y se actualiza en segundo plano
const bootCache = (async () => {
  if (!sess) return;
  let c = null; try { c = localStorage.getItem(CKEY()); } catch(e){}
  if (!c) return;
  try { mem = JSON.parse(c.startsWith("z:") ? await unz(c.slice(2)) : c.slice(2)).docs; memAt = Date.now(); } catch(e){ mem = null; return; }
  setTimeout(() => fetchDump().then(ch => { if (ch && window.HUB.onFresh) window.HUB.onFresh(); }).catch(() => {}), 50);
})();
const isFile = p => p.includes("/arch/");
function local(p, d){ writes[p] = { d: plain(d), t: Date.now() }; if (mem){ if (d == null) delete mem[p]; else mem[p] = plain(d); } }

const db = {
  doc(p){ return {
    id: p.split("/").pop(),
    async get(){
      await bootCache;
      if (isFile(p) || !(await ensure())) return snap(p, await call({ o: "get", p }));
      return snap(p, { exists: p in mem, data: mem[p] });
    },
    async set(d, opt){
      if (opt?.merge){ const cur = (await this.get()).data() || {}; d = { ...cur, ...d }; }
      local(p, d); const w = call({ o: "set", p, d: plain(d) });
      if (p.startsWith("snap/")) w.catch(e => console.warn("No se guardó", p, e)); else await w;
    },
    async update(d){ const cur = (await this.get()).data() || {}; return this.set({ ...cur, ...d }); },
    async delete(){ local(p, null); const w = call({ o: "del", p }); if (p.startsWith("snap/")) w.catch(() => {}); else await w; }
  }; },
  collection(c){ return { async get(){
    await bootCache;
    if (!(await ensure())){ const r = await call({ o: "list", c }); const docs = r.docs.map(x => snap(c + "/" + x.id, { exists: true, data: x.data })); return { docs, size: docs.length, empty: !docs.length, forEach: f => docs.forEach(f) }; }
    const depth = c.split("/").length + 1;
    const docs = Object.keys(mem).filter(p => p.startsWith(c + "/") && p.split("/").length === depth).map(p => snap(p, { exists: true, data: mem[p] }));
    return { docs, size: docs.length, empty: !docs.length, forEach: f => docs.forEach(f) };
  } }; }
};
const mcp = { async callTool(server, tool, args){ return await call({ o: "mcp", tool, args }); } };
const user = { async isOwner(){ return sess?.rol === "admin"; }, async id(){ return sess?.user || null; } };
const downloads = { async save({ filename, data }){
  const blob = data instanceof Blob ? data : new Blob([data], { type: /\.csv$/i.test(filename) ? "text/csv;charset=utf-8" : "application/octet-stream" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename || "archivo";
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
} };

// PBKDF2 igual que el panel en Claude: la contraseña nunca sale del equipo, solo su huella
async function hashWith(pass, saltB64){
  const salt = Uint8Array.from(atob(saltB64), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 150000 }, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

window.HUB = {
  get user(){ return sess?.user || null; },
  configured: !!API,
  async login(u, pass){
    u = String(u || "").trim().toLowerCase();
    const { salt } = await post({ op: "salt", user: u });
    const r = await post({ op: "login", user: u, hash: await hashWith(pass, salt) }).catch(e => ({ error: e.code }));
    if (r.error) return r.error;
    sess = { token: r.token, user: r.user, rol: r.rol }; LS.set("hubtech.sess", JSON.stringify(sess));
    return null;
  },
  async logout(){ const t = sess?.token; try { localStorage.removeItem(CKEY()); } catch(e){} sess = null; mem = null; LS.set("hubtech.sess", null); if (t) post({ op: "logout", t }).catch(() => {}); }
};

window.claude = { use: async name => ({ db, mcp, user, downloads })[name] || null };
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

// Panel HUBTECH (web): reemplaza las funciones de Claude (base de datos, Google Sheets, usuario, descargas)
// por llamadas al servidor del panel en Google Apps Script.
(() => {
const API = window.HUB_API || "";
const LS = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k, v){ try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(e){} } };
let sess = null; try { sess = JSON.parse(LS.get("hubtech.sess") || "null"); } catch(e){}

async function post(body){
  const r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" });
  if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { code: "server_unavailable" });
  const j = await r.json();
  if (j.error === "auth"){ LS.set("hubtech.sess", null); try { sessionStorage.removeItem("hubtech.user"); } catch(e){} location.reload(); throw Object.assign(new Error("Sesión vencida"), { code: "auth" }); }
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
const db = {
  doc(p){ return {
    id: p.split("/").pop(),
    async get(){ return snap(p, await call({ o: "get", p })); },
    async set(d, opt){
      if (opt?.merge){ const cur = await call({ o: "get", p }); d = { ...(cur.data || {}), ...d }; }
      await call({ o: "set", p, d: plain(d) });
    },
    async update(d){ const cur = await call({ o: "get", p }); await call({ o: "set", p, d: plain({ ...(cur.data || {}), ...d }) }); },
    async delete(){ await call({ o: "del", p }); }
  }; },
  collection(c){ return { async get(){ const r = await call({ o: "list", c }); const docs = r.docs.map(x => snap(c + "/" + x.id, { exists: true, data: x.data })); return { docs, size: docs.length, empty: !docs.length, forEach: f => docs.forEach(f) }; } }; }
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
  async logout(){ const t = sess?.token; sess = null; LS.set("hubtech.sess", null); if (t) post({ op: "logout", t }).catch(() => {}); }
};

window.claude = { use: async name => ({ db, mcp, user, downloads })[name] || null };
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

// Orgen on the web: the realm renders each page as Markdown on chain; this
// file fetches it over JSON-RPC, shows it, and turns the realm's action links
// into Adena transactions signed and paid by the player.
import { marked } from "/vendor/marked.esm.js";

const RPC = "https://rpc.gno.land:443";
const CHAIN = "gnoland-1";
const ADDR = "g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv";
const REALM = `gno.land/r/${ADDR}/orgen`;
const WEB = "https://gno.land";
const REALM_WEB = `/r/${ADDR}/orgen`;

// Gas for each call, from measurements on mainnet (see the README), with
// headroom. Mainnet charges 1 ugnot per 1,000 gas.
const CALLS = {
  Vote: { args: ["roundNumber", "choice"], gas: 35_000_000, verb: "Vote" },
  Advance: { args: [], gas: 32_000_000, verb: "Roll" },
  Forge: { args: ["foe", "band", "reward", "risk"], gas: 24_000_000, verb: "Forge" },
};

const page = document.getElementById("page");
const toastEl = document.getElementById("toast");
const walletEl = document.getElementById("wallet");
let current = null; // realm path on screen
let lastMarkdown = "";
let account = null;
let busy = false;

// ---------- chain ----------

function b64(str) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(str)));
}
function unb64(s) {
  return new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
}

async function render(path) {
  const url = `${RPC}/abci_query?path=%22vm/qrender%22&data=${encodeURIComponent(b64(`${REALM}:${path}`))}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`The Gno.land node answered ${res.status}.`);
  const r = (await res.json()).result.response.ResponseBase;
  if (r.Error) throw new Error(r.Log || "The realm could not render this page.");
  return unb64(r.Data);
}

async function chainStatus() {
  try {
    const s = await (await fetch(`${RPC}/status`)).json();
    const h = Number(s.result.sync_info.latest_block_height);
    document.getElementById("chain").textContent =
      `Live on Gno.land mainnet, block ${h.toLocaleString("en-US")}.`;
  } catch {
    document.getElementById("chain").textContent = "Gno.land mainnet is not answering right now.";
  }
}

// ---------- routing ----------

function pathFromLocation() {
  return decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g, ""));
}

function go(path, push = true) {
  if (push) history.pushState({}, "", "/" + path);
  load(path, { scrollTop: true });
}

window.addEventListener("popstate", () => load(pathFromLocation(), { scrollTop: false }));

function markNav(path) {
  const top = path.split("/")[0];
  const section = { round: "chronicle", verify: "chronicle", hand: "" }[top] ?? top;
  for (const a of document.querySelectorAll("[data-nav]")) {
    if (a.dataset.nav === section) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  document.getElementById("gnoweb").href = WEB + REALM_WEB + (path ? ":" + path : "");
}

// ---------- markdown to page ----------

// <gno-form> blocks become our own forms; keep them out of the Markdown pass.
function liftForms(md, forms) {
  return md.replace(/<gno-form exec="(\w+)">([\s\S]*?)<\/gno-form>/g, (_, exec, body) => {
    const inputs = [...body.matchAll(/<gno-input ([^>]*?)\/>/g)].map((m) => {
      const a = {};
      for (const [, k, v] of m[1].matchAll(/(\w+)="([^"]*)"/g)) a[k] = v;
      return a;
    });
    forms.push({ exec, inputs });
    return `\n\n<div data-form="${forms.length - 1}"></div>\n\n`;
  });
}

function buildForm({ exec, inputs }) {
  const form = document.createElement("form");
  form.className = "forge-form";
  form.dataset.exec = exec;
  const groups = new Map();
  for (const i of inputs) {
    if (!groups.has(i.name)) groups.set(i.name, { legend: i.description || i.name, opts: [] });
    groups.get(i.name).opts.push(i);
  }
  for (const [name, g] of groups) {
    const fs = document.createElement("fieldset");
    const lg = document.createElement("legend");
    lg.textContent = g.legend;
    fs.append(lg);
    const row = document.createElement("div");
    row.className = "choices";
    for (const o of g.opts) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = name;
      input.value = o.value;
      if (o.checked === "true") input.checked = true;
      const span = document.createElement("span");
      span.textContent = o.placeholder || o.value;
      label.append(input, span);
      row.append(label);
    }
    fs.append(row);
    form.append(fs);
  }
  const submit = document.createElement("button");
  submit.type = "submit";
  submit.className = "btn btn-brass";
  submit.textContent = "Forge this card";
  form.append(submit);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const spec = CALLS[exec];
    call(exec, spec.args.map((k) => String(data.get(k))), submit);
  });
  return form;
}

function rewriteLinks(root) {
  for (const a of root.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    const action = href.match(/^\/r\/[^$]+\/orgen\$help&(.*)$/);
    if (action) {
      const q = new URLSearchParams(action[1]);
      const func = q.get("func");
      const spec = CALLS[func];
      if (!spec) continue;
      if (func === "Forge") {
        a.setAttribute("href", "/forge");
        a.dataset.route = "forge";
        continue;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = func === "Advance" ? "btn btn-brass btn-roll" : "btn btn-vote";
      btn.dataset.func = func;
      btn.dataset.args = JSON.stringify(spec.args.map((k) => q.get(k) ?? ""));
      btn.innerHTML = a.innerHTML;
      a.replaceWith(btn);
      continue;
    }
    const inner = href.match(/^\/r\/[^:]+\/orgen(?::(.*))?$/);
    if (inner && href.startsWith(REALM_WEB)) {
      const path = inner[1] || "";
      a.setAttribute("href", "/" + path);
      a.dataset.route = path;
      continue;
    }
    if (href.startsWith("/")) a.setAttribute("href", WEB + href);
    shareHere(a);
    if (/^https?:/.test(a.getAttribute("href"))) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  }
}

// The realm's share links point at gnoweb; shared from here, they point at this site.
function shareHere(a) {
  let u;
  try {
    u = new URL(a.href);
  } catch {
    return;
  }
  if (u.hostname !== "x.com" || !u.searchParams.has("url")) return;
  const target = u.searchParams.get("url");
  const prefix = WEB + REALM_WEB;
  if (!target.startsWith(prefix)) return;
  const path = target.slice(prefix.length).replace(/^:/, "");
  u.searchParams.set("url", `${location.origin}/${path}`);
  a.href = u.toString();
}

function dropRealmNav(root) {
  // The realm puts its own page links at the top of each page; the site has a nav bar.
  for (const p of root.querySelectorAll("p")) {
    const routes = [...p.querySelectorAll("a[data-route]")].map((a) => a.dataset.route);
    if (routes.includes("chronicle") && routes.includes("forge") && routes.includes("stats")) {
      p.remove();
      return;
    }
  }
}

function alerts(root) {
  for (const bq of root.querySelectorAll("blockquote")) {
    const first = bq.querySelector("p");
    const m = first && first.innerHTML.match(/^\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(<br>)?/i);
    if (!m) continue;
    first.innerHTML = first.innerHTML.slice(m[0].length);
    bq.classList.add("callout");
  }
}

function wrapTables(root) {
  for (const t of root.querySelectorAll("table")) {
    const w = document.createElement("div");
    w.className = "table-wrap";
    t.replaceWith(w);
    w.append(t);
    // A column with no header (the realm's action column) needs no heading cell.
    for (const th of t.querySelectorAll("th")) if (!th.textContent.trim()) th.classList.add("blank");
  }
}

function show(md) {
  const forms = [];
  const html = marked.parse(liftForms(md, forms), { gfm: true, breaks: false });
  const clean = DOMPurify.sanitize(html, { ADD_ATTR: ["data-form", "target"] });
  const tpl = document.createElement("div");
  tpl.innerHTML = clean;
  rewriteLinks(tpl);
  dropRealmNav(tpl);
  alerts(tpl);
  wrapTables(tpl);
  for (const slot of tpl.querySelectorAll("[data-form]")) {
    slot.replaceWith(buildForm(forms[Number(slot.dataset.form)]));
  }
  for (const img of tpl.querySelectorAll("img")) {
    img.decoding = "async";
    if (img.src.startsWith("data:image/svg")) img.classList.add("art");
  }
  // On the home page the realm's banner art already carries the name.
  const first = tpl.querySelector("h1");
  if (first && current === "" && first.nextElementSibling?.querySelector("img.art")) first.classList.add("sr-only");
  page.replaceChildren(...tpl.childNodes);
  const h1 = page.querySelector("h1");
  document.title = h1 && current ? `${h1.textContent} | Orgen` : "Orgen: one hero, played by everyone on Gno.land";
}

async function load(path, { scrollTop = false, quiet = false } = {}) {
  const changed = path !== current;
  current = path;
  markNav(path);
  if (changed && !quiet) page.setAttribute("aria-busy", "true");
  try {
    const md = await render(path);
    if (path !== current) return; // a newer navigation won
    if (md !== lastMarkdown || changed) {
      lastMarkdown = md;
      show(md);
    }
  } catch (err) {
    if (path !== current) return;
    lastMarkdown = "";
    page.replaceChildren();
    const p = document.createElement("p");
    p.className = "loading";
    p.textContent = `This page did not load: ${err.message} Try again in a moment.`;
    page.append(p);
  } finally {
    page.setAttribute("aria-busy", "false");
    if (scrollTop) {
      window.scrollTo({ top: 0 });
      if (changed && !quiet) page.focus({ preventScroll: true });
    }
  }
}

// ---------- clicks ----------

document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-route], a[data-nav]");
  if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
    e.preventDefault();
    go(link.dataset.route ?? link.dataset.nav);
    return;
  }
  const btn = e.target.closest("button[data-func]");
  if (btn) call(btn.dataset.func, JSON.parse(btn.dataset.args), btn);
});

// ---------- wallet ----------

let toastTimer = 0;
function toast(msg, kind = "info", sticky = false) {
  clearTimeout(toastTimer);
  toastEl.className = `toast toast-${kind}`;
  toastEl.replaceChildren();
  if (typeof msg === "string") toastEl.textContent = msg;
  else toastEl.append(msg);
  toastEl.hidden = false;
  if (!sticky) toastTimer = setTimeout(() => (toastEl.hidden = true), 7000);
}

function short(a) {
  return a.slice(0, 8) + "…" + a.slice(-4);
}

function renderWallet() {
  walletEl.replaceChildren();
  if (!account) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-quiet";
    b.textContent = "Connect Adena";
    b.addEventListener("click", () => connect().catch((err) => toast(err.message, "error")));
    walletEl.append(b);
    return;
  }
  const a = document.createElement("a");
  a.href = "/hand/" + account;
  a.dataset.route = "hand/" + account;
  a.className = "hand";
  a.title = "Your record at the Lantern House";
  a.textContent = short(account);
  walletEl.append(a);
}

function noWallet() {
  const span = document.createElement("span");
  span.append("Playing needs the Adena wallet. ");
  const a = document.createElement("a");
  a.href = "https://adena.app";
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "Install Adena";
  span.append(a, ", set it to Gno.land mainnet, then come back.");
  toast(span, "error", true);
}

async function connect() {
  const adena = window.adena;
  if (!adena) {
    noWallet();
    throw new Error("Adena is not installed.");
  }
  const est = await adena.AddEstablish("Orgen");
  if (est && est.status === "failure" && est.type !== "ALREADY_CONNECTED") {
    throw new Error("Adena did not connect. Open Adena and allow Orgen.");
  }
  const acc = await adena.GetAccount();
  if (!acc || acc.status !== "success") throw new Error("Unlock Adena, then try again.");
  account = acc.data.address;
  if (acc.data.chainId !== CHAIN) {
    const sw = await adena.SwitchNetwork(CHAIN);
    if (!sw || sw.status !== "success") {
      throw new Error("Switch Adena to Gno.land mainnet, then try again.");
    }
  }
  renderWallet();
  return account;
}

function reason(res) {
  const raw = [res?.message, res?.data?.error?.message, res?.data?.message, JSON.stringify(res?.data ?? "")]
    .filter((s) => typeof s === "string" && s)
    .join("\n");
  // Panics from the realm carry the useful sentence; keep only that part.
  const panic = raw.match(/panic: ([^\n"\\]+)/) || raw.match(/msg: ([^\n"\\]+)/);
  if (panic) return panic[1].replace(/[\s{,:]+$/, "").trim().replace(/^./, (c) => c.toUpperCase()) + ".";
  if (/reject/i.test(res?.type || "") || /reject|cancel/i.test(raw)) return "You cancelled it in Adena.";
  if (/insufficient/i.test(raw)) return "Your wallet does not hold enough GNOT for the fee and deposit.";
  return res?.message || "The transaction did not go through.";
}

async function call(func, args, btn) {
  if (busy) return;
  const spec = CALLS[func];
  busy = true;
  btn?.setAttribute("aria-busy", "true");
  if (btn) btn.disabled = true;
  try {
    if (!account) await connect();
    toast("Check Adena to sign.", "info", true);
    const res = await window.adena.DoContract({
      messages: [
        {
          type: "/vm.m_call",
          value: { caller: account, send: "", pkg_path: REALM, func, args },
        },
      ],
      gasFee: Math.ceil(spec.gas / 1000),
      gasWanted: spec.gas,
      memo: "",
    });
    if (!res || res.status !== "success") throw new Error(reason(res));
    const done = { Vote: "Your vote is in.", Advance: "The dice are rolled.", Forge: "Your card is forged." }[func];
    toast(done, "ok");
    await load(current, { quiet: true });
    chainStatus();
  } catch (err) {
    if (err.message !== "Adena is not installed.") toast(err.message, "error");
  } finally {
    busy = false;
    if (btn && btn.isConnected) {
      btn.disabled = false;
      btn.removeAttribute("aria-busy");
    }
  }
}

// Reconnect quietly if this site was allowed before.
async function restore() {
  const adena = window.adena;
  if (!adena) return;
  try {
    const acc = await adena.GetAccount();
    if (acc && acc.status === "success") {
      account = acc.data.address;
      renderWallet();
    }
  } catch {}
}

// ---------- start ----------

renderWallet();
load(pathFromLocation());
chainStatus();
setTimeout(restore, 400);

// Keep the open page current while it is on screen.
setInterval(() => {
  if (document.visibilityState !== "visible" || busy) return;
  if (document.activeElement && document.activeElement.closest("form")) return;
  load(current, { quiet: true });
  chainStatus();
}, 15000);

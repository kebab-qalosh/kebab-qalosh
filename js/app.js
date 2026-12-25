const $ = s => document.querySelector(s);
const fmt = n => n.toLocaleString("ar-EG") + " ج.م";
const CAT_MAP = Object.fromEntries(CATS);

const I = {
 sun: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zM11 1h2v3h-2zM11 20h2v3h-2zM1 11h3v2H1zM20 11h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zM16.3 17.7l1.4-1.4 2.1 2.1-1.4 1.4zM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1zM16.3 6.3l2.1-2.1 1.4 1.4-2.1 2.1z"/></svg>',
 moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>',
 x: '<svg viewBox="0 0 24 24"><path d="M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/></svg>',
 chat: '<svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 012 2v11a2 2 0 01-2 2H8l-5 4V5a2 2 0 012-2z"/></svg>',
 wa: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 1012 2z"/><path fill="#25D366" transform="translate(6.5 6.5) scale(.45)" d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/></svg>',
 ms: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2C6.5 2 2 6.2 2 11.5c0 2.9 1.4 5.5 3.6 7.2V22l3.3-1.8c.9.2 1.9.4 3.1.4 5.5 0 10-4.2 10-9.5S17.5 2 12 2z"/><path fill="#8a3ffc" d="M5.8 14.2l4.3-4.6 2.3 2.3 4.2-2.3-4.3 4.6-2.3-2.3z"/></svg>',
 fb: '<svg viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>',
 ph: '<svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/></svg>'
};

let cart = {}, cat = "all", term = "", sel = {}, anim = false;
try { cart = JSON.parse(localStorage.getItem("cart2") || "{}"); } catch (e) {}
const save = () => { try { localStorage.setItem("cart2", JSON.stringify(cart)); } catch (e) {} };

const toast = t => {
 const e = $("#tg");
 e.textContent = t;
 e.style.display = "block";
 clearTimeout(toast.t);
 toast.t = setTimeout(() => e.style.display = "none", 2600);
};

/* ===== المظهر (الداكن الفحمي افتراضيًا) ===== */
function theme(t) {
 document.documentElement.dataset.theme = t;
 try { localStorage.setItem("theme", t); } catch (e) {}
 $("#th").innerHTML = t === "dark" ? I.sun : I.moon;
}
let st = null;
try { st = localStorage.getItem("theme"); } catch (e) {}
theme(st || "dark");
$("#th").onclick = () => theme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

/* ===== القائمة للموبايل ===== */
const mb = $("#mb"), mNav = $("#mobileNav");
if (mb && mNav) {
 mb.onclick = () => {
  const o = mNav.classList.toggle("open");
  mb.setAttribute("aria-expanded", o);
 };
 mNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  mNav.classList.remove("open");
  mb.setAttribute("aria-expanded", "false");
 }));
}

/* ===== المحتوى الثابت من CONFIG ===== */
document.title = CONFIG.name + " — منذ عام ١٩٥٤";
$("#nm").textContent = $("#nm2").textContent = $("#h1").textContent = CONFIG.name;
$("#ab").textContent = CONFIG.about;
$("#abAddr").textContent = CONFIG.address || "سمنود";
[$("#lg"), $("#lg2")].forEach(e => {
 e.innerHTML = CONFIG.logo ? `<img src="${CONFIG.logo}" alt="${CONFIG.name}">` : "ق";
});
$("#cp").textContent = `© ${new Date().getFullYear()} ${CONFIG.name}. جميع الحقوق محفوظة.`;

const phonesList = (CONFIG.phones && CONFIG.phones.length ? CONFIG.phones : (CONFIG.phone ? [CONFIG.phone] : [])).filter(Boolean);
$("#abPhones").innerHTML = phonesList.map(p => `<a dir="ltr" href="tel:${String(p).replace(/[^\d+]/g, "")}">${p}</a>`).join("")
 + (CONFIG.facebook ? `<a target="_blank" rel="noopener" href="${CONFIG.facebook}">صفحة فيسبوك</a>` : "");

const fc = [];
phonesList.forEach(p => fc.push(`<a dir="ltr" href="tel:${String(p).replace(/[^\d+]/g, "")}">${p}</a>`));
if (CONFIG.whatsapp) fc.push(`<a target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}">WhatsApp</a>`);
if (CONFIG.facebook) fc.push(`<a target="_blank" rel="noopener" href="${CONFIG.facebook}">Facebook</a>`);
if (CONFIG.messenger && CONFIG.messenger !== CONFIG.facebook) fc.push(`<a target="_blank" rel="noopener" href="${CONFIG.messenger}">Messenger</a>`);
$("#fc").innerHTML = fc.join("<br>") || "<small>أضف بيانات التواصل في CONFIG</small>";
$("#fa").innerHTML = [CONFIG.address, CONFIG.hours].filter(Boolean).join("<br>") || "<small>أضف العنوان والمواعيد في CONFIG</small>";

const catWa = $("#cateringWa");
if (catWa && CONFIG.whatsapp) {
 catWa.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(`مرحبًا ${CONFIG.name}، أرغب في الاستفسار عن حجز الطلبات الخاصة / العزومات.`)}`;
}

/* لمعة ذهبية على اسم المطعم */
(function () {
 const h = $("#h1");
 if (!h) return;
 const t = h.textContent;
 const w = t.indexOf("كباب قالوش") > -1 ? "كباب قالوش" : (t.indexOf("قالوش") > -1 ? "قالوش" : "");
 if (w) h.innerHTML = t.replace(w, `<span class="qal">${w}</span>`);
})();

/* ===== أشهر أطباق الفحم ===== */
const FEATURED_NAMES = ["كباب مشكل", "كباب طرب", "حمام محشي", "ميكس 4 افراد"];
function renderFeatured() {
 const picks = FEATURED_NAMES.map(n => P.find(p => p.name === n)).filter(Boolean);
 $("#fg").innerHTML = picks.map(p => `
  <div class="feat-card">
   <div class="feat-img">
    <span class="feat-tag">${CAT_MAP[p.cat] || "مشويات"}</span>
    ${p.img ? `<img loading="lazy" src="${p.img}" alt="${p.name}" onerror="this.remove()">` : `<div class="card-fallback">${p.name}</div>`}
   </div>
   <div class="feat-body">
    <b>${p.name}</b>
    <small>${p.desc || "مشويات طازجة على الفحم البلدي"}</small>
    <div class="feat-foot">
     <span class="pr">${p.price ? fmt(p.price) : "حسب الوزن / الطلب"}</span>
     <button class="feat-jump" type="button" data-jump="${p.cat}" data-name="${p.name}">اطلب الآن</button>
    </div>
   </div>
  </div>
 `).join("");
}

/* ===== دوال المنتجات والسلة ===== */
const key = p => p.opts ? `${p.id}:${sel[p.id] || 0}` : String(p.id);
const cur = p => p.opts ? p.opts[sel[p.id] || 0] : null;
const unit = p => cur(p) ? cur(p)[2] : p.price;
const prT = p => unit(p) ? fmt(unit(p)) : "السعر عند الطلب";

const ent = k => {
 const [i, o] = String(k).split(":");
 const p = P.find(x => x.id == i);
 if (!p) return null;
 const op = o !== undefined && p.opts ? p.opts[o] : null;
 if (o !== undefined && !op) return null;
 return {
  p,
  op,
  price: op ? op[2] : p.price,
  name: p.name + (op ? ` — ${op[0]}${op[1] ? ` (${op[1]})` : ""}` : "")
 };
};

const ctl = p => {
 const k = key(p), q = cart[k] || 0;
 return q
  ? `<div class="qty"><button type="button" data-m="${k}">−</button><b>${q}</b><button type="button" data-p="${k}">+</button></div>`
  : `<button class="add" type="button" data-p="${k}">إضافة للسلة</button>`;
};

const optH = p => p.opts ? `
 <div class="opts" role="group" aria-label="اختيار الوزن">
  ${p.opts.map((o, i) => {
   const on = (sel[p.id] || 0) === i;
   return `<button type="button" class="opt${on ? " on" : ""}" data-pid="${p.id}" data-o="${i}" aria-pressed="${on}"><span>${o[0]}</span>${o[1] ? `<small>${o[1]}</small>` : ""}${o[2] ? `<i>${fmt(o[2])}</i>` : ""}</button>`;
  }).join("")}
 </div>` : "";

const cardImg = p => `
 <div class="card-media">
  <span class="card-cat">${CAT_MAP[p.cat] || ""}</span>
  ${p.img ? `<img loading="lazy" src="${p.img}" alt="${p.name}" onerror="this.remove()">` : `<div class="card-fallback">${p.name}</div>`}
 </div>`;

const cardH = (p, i) => `
 <div class="card" data-pid="${p.id}" style="${anim ? `animation-delay:${Math.min(i, 8) * 35}ms` : "animation:none"}">
  ${cardImg(p)}
  <div class="bd">
   <b>${p.name}</b>
   <small>${p.desc || "محضر طازجًا على طريقة كباب قالوش"}</small>
   ${optH(p)}
   <div class="row">
    <span class="pr">${prT(p)}</span>
    <span class="cw">${ctl(p)}</span>
   </div>
  </div>
 </div>`;

function render(a) {
 anim = !!a;
 const catCounts = P.reduce((acc, x) => { acc[x.cat] = (acc[x.cat] || 0) + 1; return acc; }, {});
 $("#tabs").innerHTML = [["all", "الكل"], ...CATS].map(([k, n]) => {
  const thumb = k === "all" ? (IMAGES.all || IMAGES.grill || "") : (IMAGES[k] || "");
  const count = k === "all" ? P.length : (catCounts[k] || 0);
  return `<button type="button" class="tab ${cat === k ? "on" : ""}" data-c="${k}" role="tab" aria-selected="${cat === k}">
   ${thumb ? `<img class="tab-thumb" src="${thumb}" alt="">` : ""}
   <span>${n}</span>
   <span class="tab-cnt">${count}</span>
  </button>`;
 }).join("");

 const qNorm = term.trim();
 const l = P.filter(p => (cat === "all" || p.cat === cat) && (!qNorm || p.name.includes(qNorm) || (p.desc && p.desc.includes(qNorm))));
 $("#mc").textContent = `${l.length} صنف`;
 $("#pg").innerHTML = l.length ? l.map(cardH).join("") : '<div class="empty">عذرًا، لم نعثر على صنف مطابق لبحثك</div>';

 const of = P.filter(p => p.cat === "offers");
 $("#ofg").innerHTML = of.map(cardH).join("");
 $("#offers").hidden = !of.length;

 Object.keys(cart).forEach(k => { if (!ent(k)) delete cart[k]; });
 const L = Object.keys(cart).map(k => ({ k, e: ent(k), q: cart[k] }));
 const n = L.reduce((s, x) => s + x.q, 0);
 const tot = L.reduce((s, x) => s + x.q * x.e.price, 0);
 const np = L.some(x => !x.e.price);

 const c = $("#cnt");
 if (c.textContent != n) {
  c.classList.remove("bump");
  void c.offsetWidth;
  c.classList.add("bump");
 }
 c.textContent = n;
 $("#bar").classList.toggle("show", n > 0);
 $("#bi").textContent = `${n} صنف`;
 $("#bt").textContent = fmt(tot);
 $("#ct").textContent = fmt(tot) + (np ? " + أصناف تُسعَّر عند التأكيد" : "");

 $("#ci").innerHTML = L.length ? L.map(({ k, e, q }) => `
  <div class="ci">
   <div class="ci-im">${e.p.img ? `<img src="${e.p.img}" alt="${e.p.name}">` : ""}</div>
   <div style="flex:1">
    <b>${e.p.name}</b>
    ${e.op ? `<div class="wt">${e.op[0]}${e.op[1] ? ` · ${e.op[1]}` : ""}</div>` : ""}
    <div><small>${e.price ? `${fmt(e.price)} × ${q} = ${fmt(e.price * q)}` : "السعر عند الطلب"}</small></div>
   </div>
   <div class="qty"><button type="button" data-m="${k}">−</button><b>${q}</b><button type="button" data-p="${k}">+</button></div>
   <button type="button" data-d="${k}" style="color:var(--red)" aria-label="حذف">${I.x}</button>
  </div>`).join("") : '<div class="empty">السلة فارغة حاليًا</div>';

 $("#chk").style.display = L.length ? "flex" : "none";
 save();
}

/* ===== التفاعلات ===== */
document.addEventListener("click", e => {
 const t = e.target.closest("button");
 if (!t) return;
 if (t.dataset.o !== undefined) {
  const p = P.find(x => x.id == t.dataset.pid), o = +t.dataset.o, c = t.closest(".card");
  sel[p.id] = o;
  c.querySelectorAll(".opt").forEach((b, j) => {
   b.classList.toggle("on", j === o);
   b.setAttribute("aria-pressed", j === o);
  });
  c.querySelector(".pr").textContent = prT(p);
  c.querySelector(".cw").innerHTML = ctl(p);
 } else if (t.dataset.p) {
  cart[t.dataset.p] = (cart[t.dataset.p] || 0) + 1;
  render();
 } else if (t.dataset.m) {
  if (--cart[t.dataset.m] <= 0) delete cart[t.dataset.m];
  render();
 } else if (t.dataset.d) {
  delete cart[t.dataset.d];
  render();
 } else if (t.dataset.c) {
  cat = t.dataset.c;
  render(true);
 } else if (t.dataset.jump) {
  cat = t.dataset.jump;
  term = t.dataset.name || "";
  $("#q").value = term;
  $("#qClear").hidden = !term;
  render(true);
  $("#menu").scrollIntoView({ behavior: "smooth" });
 } else if (t.hasAttribute("data-close")) {
  document.querySelectorAll(".ov").forEach(o => o.classList.remove("show"));
 }
});

$("#goSpecial").onclick = () => {
 cat = "special";
 term = "";
 $("#q").value = "";
 $("#qClear").hidden = true;
 render(true);
 $("#menu").scrollIntoView({ behavior: "smooth" });
};

$("#q").oninput = e => {
 term = e.target.value;
 $("#qClear").hidden = !term;
 render(true);
};
$("#qClear").onclick = () => {
 term = "";
 $("#q").value = "";
 $("#qClear").hidden = true;
 render(true);
};

$("#bar").onclick = $("#cb").onclick = () => $("#cartOv").classList.add("show");
document.querySelectorAll(".ov").forEach(o => o.addEventListener("click", e => {
 if (e.target === o) o.classList.remove("show");
}));

/* ===== إتمام الطلب ===== */
$("#bw").innerHTML = I.wa.replace('fill="#fff"', 'fill="none"') + " اطلب عبر WhatsApp";
$("#bm").innerHTML = I.fb + " اطلب عبر Facebook";
$("#bm").classList.add("fb-btn");
$("#chk").onclick = () => {
 $("#cartOv").classList.remove("show");
 $("#chkOv").classList.add("show");
};

function msg() {
 const L = Object.keys(cart).map(k => ({ e: ent(k), q: cart[k] })).filter(x => x.e);
 const lines = L.map(({ e, q }, k) => {
  const opt = e.op ? ` (${e.op[0]}${e.op[1] ? ` - ${e.op[1]}` : ""})` : "";
  return `${k + 1}- ${e.p.name}${opt} — ${q} طلب`;
 }).join("\n");
 const name = $("#fn").value.trim();
 const phone = $("#fp").value.trim();
 const addr = $("#fd").value.trim();
 const notes = $("#fo").value.trim();
 const info = [
  `الاسم: ${name || "غير محدد"}`,
  `الهاتف: ${phone || "غير محدد"}`,
  `العنوان: ${addr || "غير محدد"}`,
  notes ? `ملاحظات: ${notes}` : ""
 ].filter(Boolean).join("\n");
 return `طلب جديد - ${CONFIG.name}\n----------------\nتفاصيل الطلب:\n${lines}\n----------------\nبيانات العميل:\n${info}\n----------------\nشكرًا لاختياركم ${CONFIG.name}`;
}

$("#bw").onclick = () => {
 if (!CONFIG.whatsapp) return toast("أضف رقم WhatsApp في CONFIG");
 window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg())}`, "_blank");
};

$("#bm").onclick = async () => {
 const targetUrl = CONFIG.messenger || CONFIG.facebook;
 if (!targetUrl) return toast("أضف رابط Facebook في CONFIG");
 let ok = false;
 try { await navigator.clipboard.writeText(msg()); ok = true; } catch (e) {}
 toast(ok ? "تم نسخ ملخص الطلب، الصقه في رسائل الصفحة وأرسله" : "انسخ ملخص طلبك يدويًا وأرسله في رسائل الصفحة");
 window.open(targetUrl, "_blank");
};

/* ===== الظهور التدريجي ===== */
const io = new IntersectionObserver(es => es.forEach(x => {
 if (x.isIntersecting) {
  x.target.classList.add("in");
  io.unobserve(x.target);
 }
}), { threshold: 0 });
document.querySelectorAll(".fade").forEach(e => io.observe(e));

renderFeatured();
render(true);

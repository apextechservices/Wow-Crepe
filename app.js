/* ================= WOW Crêpe — site logic =================
   Menu, prices, branches and reviews live in data/menu.js.
   You don't need to touch this file to change the menu.        */
(function () {
  "use strict";
  const DATA = window.WOW_DATA;
  const S = DATA.settings;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- translations ---------- */
  const T = {
    ar: {
      "nav.menu": "المنيو", "nav.about": "عننا", "nav.reviews": "آراء الناس", "nav.branches": "فروعنا",
      "hero.title": 'كريب يخليك تقول <span>واو!</span>',
      "hero.sub": "كريب حادق وحلو، راب، بطاطس وبوكسات — معمولين بحب وسخنين لحد عندك.",
      "hero.order": "اطلب دلوقتي", "hero.call": "كلمنا",
      "facts.branches": "فروع", "facts.hours": "كل يوم", "facts.items": "صنف",
      "steps.1t": "اختار أكلك", "steps.1d": "ضيف اللي نفسك فيه من المنيو للسلة.",
      "steps.2t": "اختار الفرع", "steps.2d": "توصيل لحد البيت أو استلام من الفرع.",
      "steps.3t": "ابعت على واتساب", "steps.3d": "الطلب بيوصل للفرع جاهز، وهما يأكدوا معاك.",
      "menu.title": "المنيو", "menu.search": "دوّر على صنف...", "menu.none": "مفيش أصناف بالاسم ده 🤔", "menu.all": "الكل", "menu.items": "صنف",
      "about.title": "أكل حلو.. وناس أحلى",
      "about.p1": 'في واو كريب بنعمل الكريب زي ما بنحبه: عجينة طازة، حشو كتير، وصوصات تخلّيك تقول "واو" من أول قضمة.',
      "about.p2": "من الكريب الحادق بالفراخ واللحوم، للراب والبطاطس المحملة، لحد الكريب الحلو بالنوتيلا والأوريو — في حاجة لكل مود، ولحد ٣ الفجر.",
      "about.l1": "بنفتح كل يوم من ١٢ الظهر لـ ٣ الفجر", "about.l2": "توصيل واستلام من ٣ فروع", "about.l3": "كل الأسعار شاملة الضريبة",
      "reviews.title": "آراء الناس", "reviews.sub": "جربتنا؟ قولنا رأيك وساعد غيرك يختار.", "reviews.cta": "اكتب تقييمك على جوجل",
      "reviews.emptyT": "كن أول واحد يقيّمنا!", "reviews.emptyD": "رأيك بيفرق معانا — اكتب تقييمك على جوجل وهنعرضه هنا.",
      "branches.title": "فروعنا", "branches.directions": "الاتجاهات", "branches.call": "اتصل",
      "footer.hotline": "الخط الساخن", "footer.rights": "كل الحقوق محفوظة",
      "cart.title": "طلبك", "cart.empty": "السلة فاضية.. يلا اختار من المنيو!", "cart.total": "الإجمالي",
      "cart.feeNote": "مصاريف التوصيل بيأكدها الفرع معاك.", "cart.send": "ابعت الطلب على واتساب", "cart.orCall": "أو اتصل بالفرع",
      "order.title": "بيانات الطلب", "order.delivery": "توصيل", "order.pickup": "استلام من الفرع", "order.branch": "الفرع",
      "order.name": "الاسم", "order.phone": "رقم الموبايل", "order.address": "العنوان بالتفصيل", "order.notes": "ملاحظات (اختياري)",
      "err.empty": "ضيف أصناف للسلة الأول.", "err.fields": "من فضلك كمّل البيانات المطلوبة.", "err.phone": "رقم الموبايل مش مظبوط.",
      "toast.added": "اتضاف للسلة ✓", "toast.sent": "بنفتحلك واتساب...",
      "status.open": "مفتوح دلوقتي · لحد ٣ الفجر", "status.closed": "مقفول دلوقتي · بنفتح ١٢ الظهر",
      "new": "جديد"
    },
    en: {
      "nav.menu": "Menu", "nav.about": "About", "nav.reviews": "Reviews", "nav.branches": "Branches",
      "hero.title": 'Crêpes that make you say <span>WOW!</span>',
      "hero.sub": "Savory & sweet crêpes, wraps, loaded fries and boxes — made with love and delivered hot.",
      "hero.order": "Order now", "hero.call": "Call us",
      "facts.branches": "Branches", "facts.hours": "Every day", "facts.items": "Items",
      "steps.1t": "Pick your food", "steps.1d": "Add what you're craving to your cart.",
      "steps.2t": "Choose a branch", "steps.2d": "Delivery to your door or pick up in store.",
      "steps.3t": "Send on WhatsApp", "steps.3d": "Your order reaches the branch ready — they confirm with you.",
      "menu.title": "Menu", "menu.search": "Search the menu...", "menu.none": "No items match that search 🤔", "menu.all": "All", "menu.items": "items",
      "about.title": "Good food, good people",
      "about.p1": "At WOW Crêpe we make crêpes the way we love them: fresh batter, generous fillings and sauces that make you say “WOW” from the first bite.",
      "about.p2": "From savory chicken and meat crêpes to wraps and loaded fries, all the way to sweet Nutella and Oreo crêpes — there's something for every mood, until 3 AM.",
      "about.l1": "Open every day, 12 PM – 3 AM", "about.l2": "Delivery & pickup from 3 branches", "about.l3": "All prices include VAT",
      "reviews.title": "Reviews", "reviews.sub": "Tried us? Tell us what you think and help others choose.", "reviews.cta": "Review us on Google",
      "reviews.emptyT": "Be the first to review us!", "reviews.emptyD": "Your opinion matters — leave a Google review and we'll feature it here.",
      "branches.title": "Our branches", "branches.directions": "Directions", "branches.call": "Call",
      "footer.hotline": "Hotline", "footer.rights": "All rights reserved",
      "cart.title": "Your order", "cart.empty": "Your cart is empty — pick something from the menu!", "cart.total": "Total",
      "cart.feeNote": "The branch will confirm the delivery fee with you.", "cart.send": "Send order on WhatsApp", "cart.orCall": "Or call the branch",
      "order.title": "Order details", "order.delivery": "Delivery", "order.pickup": "Pickup", "order.branch": "Branch",
      "order.name": "Name", "order.phone": "Mobile number", "order.address": "Full address", "order.notes": "Notes (optional)",
      "err.empty": "Add some items to your cart first.", "err.fields": "Please fill in the required fields.", "err.phone": "That mobile number doesn't look right.",
      "toast.added": "Added to cart ✓", "toast.sent": "Opening WhatsApp...",
      "status.open": "Open now · until 3 AM", "status.closed": "Closed now · opens 12 PM",
      "new": "NEW"
    }
  };

  let lang = localStorage.getItem("wow-lang") || "ar";
  const t = (k) => (T[lang] && T[lang][k]) || T.ar[k] || k;
  const L = (obj) => (obj && (obj[lang] || obj.ar)) || "";
  const money = (n) => `${n} ${L(S.currency)}`;
  const intlPhone = (p) => "20" + String(p).replace(/\D/g, "").replace(/^0/, "");
  const prettyPhone = (p) => String(p).replace(/\D/g, "").replace(/^(\d{4})(\d{3})(\d{4})$/, "$1 $2 $3");

  /* ---------- food photos, cropped from the menu images ---------- */
  const PHOTOS = {
    mix:     { src: "images/menu-1.webp", x: 345, y: 456, w: 230, h: 109 },
    chicken: { src: "images/menu-1.webp", x: 0,   y: 736, w: 300, h: 90 },
    meat:    { src: "images/menu-1.webp", x: 350, y: 852, w: 215, h: 108 },
    sweet:   { src: "images/menu-2.webp", x: 376, y: 262, w: 126, h: 88 },
    wrap:    { src: "images/menu-2.webp", x: 75,  y: 438, w: 180, h: 88 },
    shrimp:  { src: "images/menu-2.webp", x: 55,  y: 650, w: 190, h: 84 },
    fries:   { src: "images/menu-2.webp", x: 385, y: 876, w: 160, h: 108 }
  };
  const IMG_W = 640, IMG_H = 1138;
  function photoStyle(key) {
    const p = PHOTOS[key];
    if (!p) return "";
    return `background-image:url('${p.src}');aspect-ratio:${p.w}/${p.h};` +
      `background-size:${(IMG_W / p.w) * 100}% auto;` +
      `background-position:${(p.x / (IMG_W - p.w)) * 100}% ${(p.y / (IMG_H - p.h)) * 100}%`;
  }

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("wow-cart") || "[]"); } catch (e) { cart = []; }

  function findItem(catId, nameAr) {
    const cat = DATA.menu.find((c) => c.id === catId);
    return cat && cat.items.find((i) => i.name.ar === nameAr && !i.hidden);
  }
  // keep cart prices in sync with the current menu
  cart = cart.filter((line) => {
    const item = findItem(line.cat, line.name);
    if (!item) return false;
    const opt = item.prices.find((o) => o.ar === line.opt);
    if (!opt) return false;
    line.price = opt.price;
    return true;
  });

  const saveCart = () => localStorage.setItem("wow-cart", JSON.stringify(cart));
  const cartCount = () => cart.reduce((s, l) => s + l.qty, 0);
  const cartTotal = () => cart.reduce((s, l) => s + l.qty * l.price, 0);

  function addToCart(catId, itemIdx, optIdx) {
    const cat = DATA.menu.find((c) => c.id === catId);
    const item = cat.items[itemIdx];
    const opt = item.prices[optIdx];
    const line = cart.find((l) => l.cat === catId && l.name === item.name.ar && l.opt === opt.ar);
    if (line) line.qty++;
    else cart.push({ cat: catId, name: item.name.ar, opt: opt.ar, price: opt.price, qty: 1 });
    saveCart(); renderCart();
    toast(t("toast.added"));
    const btn = $("#cartBtn"); btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  }

  function lineLabel(line) {
    const item = findItem(line.cat, line.name);
    const opt = item.prices.find((o) => o.ar === line.opt);
    return { name: L(item.name), opt: L(opt) };
  }

  function renderCart() {
    const box = $("#cartItems");
    box.innerHTML = cart.map((line, i) => {
      const lb = lineLabel(line);
      return `<div class="cart-line">
        <div class="cart-line__info">
          <p class="cart-line__name">${esc(lb.name)}</p>
          <p class="cart-line__sub">${lb.opt ? esc(lb.opt) + " · " : ""}${money(line.price)}</p>
        </div>
        <div class="qty">
          <button type="button" data-q="-1" data-i="${i}" aria-label="-">−</button>
          <span>${line.qty}</span>
          <button type="button" data-q="1" data-i="${i}" aria-label="+">+</button>
        </div>
        <span class="cart-line__price">${line.qty * line.price}</span>
      </div>`;
    }).join("");
    const empty = cart.length === 0;
    $("#cartEmpty").style.display = empty ? "" : "none";
    $("#orderForm").style.display = empty ? "none" : "";
    $("#drawerFoot").style.display = empty ? "none" : "";
    $("#cartCount").textContent = cartCount();
    $("#fabCount").textContent = cartCount();
    $("#fabTotal").textContent = money(cartTotal());
    $("#fab").classList.toggle("show", !empty);
    $("#cartTotal").textContent = money(cartTotal());
  }

  $("#cartItems").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-q]");
    if (!b) return;
    const line = cart[+b.dataset.i];
    line.qty += +b.dataset.q;
    if (line.qty <= 0) cart.splice(+b.dataset.i, 1);
    saveCart(); renderCart();
  });

  /* ---------- drawer ---------- */
  const openDrawer = () => { $("#drawer").classList.add("open"); $("#backdrop").classList.add("show"); $("#drawer").setAttribute("aria-hidden", "false"); };
  const closeDrawer = () => { $("#drawer").classList.remove("open"); $("#backdrop").classList.remove("show"); $("#drawer").setAttribute("aria-hidden", "true"); };
  $("#cartBtn").onclick = openDrawer;
  $("#fab").onclick = openDrawer;
  $("#closeDrawer").onclick = closeDrawer;
  $("#backdrop").onclick = closeDrawer;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  /* ---------- order form → WhatsApp ---------- */
  const form = $("#orderForm");
  function syncOrderType() {
    const delivery = form.type.value === "delivery";
    $("#addressField").style.display = delivery ? "" : "none";
  }
  $$('input[name="type"]', form).forEach((r) => r.addEventListener("change", syncOrderType));
  $("#branchSelect").addEventListener("change", updateDrawerCall);

  function selectedBranch() { return DATA.branches.find((b) => b.id === form.branch.value) || DATA.branches[0]; }
  function updateDrawerCall() { $("#drawerCall").href = "tel:" + selectedBranch().phone; }

  $("#sendOrder").onclick = () => {
    const err = $("#formError");
    err.textContent = "";
    $$(".field", form).forEach((f) => f.classList.remove("invalid"));
    if (!cart.length) { err.textContent = t("err.empty"); return; }
    const delivery = form.type.value === "delivery";
    const req = ["name", "phone"].concat(delivery ? ["address"] : []);
    const missing = req.filter((n) => !form[n].value.trim());
    missing.forEach((n) => form[n].closest(".field").classList.add("invalid"));
    if (missing.length) { err.textContent = t("err.fields"); return; }
    const phone = form.phone.value.replace(/[^\d+]/g, "");
    if (phone.replace(/\D/g, "").length < 10) { form.phone.closest(".field").classList.add("invalid"); err.textContent = t("err.phone"); return; }

    const b = selectedBranch();
    // The message is always in Arabic so the branch staff can read it easily.
    const lines = cart.map((l) => `• ${l.qty} × ${l.name}${l.opt ? " (" + l.opt + ")" : ""} — ${l.qty * l.price} ج.م`);
    const msg = [
      "🧡 *طلب جديد من موقع واو كريب*",
      "",
      `*الفرع:* ${b.name.ar}`,
      `*نوع الطلب:* ${delivery ? "توصيل 🛵" : "استلام من الفرع 🏪"}`,
      "",
      ...lines,
      "",
      `*الإجمالي:* ${cartTotal()} ج.م${delivery ? " (من غير التوصيل)" : ""}`,
      "",
      `*الاسم:* ${form.name.value.trim()}`,
      `*الموبايل:* ${phone}`,
      delivery ? `*العنوان:* ${form.address.value.trim()}` : "",
      form.notes.value.trim() ? `*ملاحظات:* ${form.notes.value.trim()}` : ""
    ].filter((x, i, a) => x !== "" || (a[i - 1] !== "" && i > 0)).join("\n");

    toast(t("toast.sent"));
    window.open(`https://wa.me/${intlPhone(b.whatsapp || S.whatsapp)}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  /* ---------- menu ---------- */
  let activeCat = "all";
  function renderCats() {
    const cats = [{ id: "all", name: { ar: T.ar["menu.all"], en: T.en["menu.all"] } }].concat(DATA.menu);
    $("#cats").innerHTML = cats.map((c) =>
      `<button class="cat ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}" type="button">${esc(L(c.name))}</button>`).join("");
  }
  $("#cats").addEventListener("click", (e) => {
    const b = e.target.closest(".cat");
    if (!b) return;
    activeCat = b.dataset.cat;
    $("#menuSearch").value = "";
    renderCats(); renderMenu();
    const target = activeCat === "all" ? $("#menu") : $(`#cat-${activeCat}`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function renderMenu() {
    const q = $("#menuSearch").value.trim().toLowerCase();
    const cats = DATA.menu.filter((c) => activeCat === "all" || c.id === activeCat || q);
    let html = "";
    cats.forEach((cat) => {
      const items = cat.items
        .map((it, idx) => ({ it, idx }))
        .filter(({ it }) => !it.hidden)
        .filter(({ it }) => !q || [it.name.ar, it.name.en, it.desc.ar, it.desc.en].join(" ").toLowerCase().includes(q));
      if (!items.length) return;
      html += `<div class="menu-cat" id="cat-${cat.id}">
        <div class="menu-cat__head">
          <div><h3>${esc(L(cat.name))}</h3><span class="count">${items.length} ${t("menu.items")}</span></div>
          ${cat.photo && PHOTOS[cat.photo] ? `<div class="menu-cat__photo" style="${photoStyle(cat.photo)}" role="img" aria-label="${esc(L(cat.name))}"></div>` : ""}
        </div>
        <div class="menu-grid">
          ${items.map(({ it, idx }) => `
            <article class="item">
              <div class="item__top">
                <h4 class="item__name">${esc(L(it.name))}</h4>
                ${it.isNew ? `<span class="badge-new">${t("new")}</span>` : ""}
              </div>
              ${L(it.desc) ? `<p class="item__desc">${esc(L(it.desc))}</p>` : `<p class="item__desc"></p>`}
              <div class="item__opts">
                ${it.prices.map((o, oi) => `
                  <button class="opt" type="button" data-cat="${cat.id}" data-item="${idx}" data-opt="${oi}" aria-label="${esc(L(it.name))} ${esc(L(o))} ${o.price}">
                    ${L(o) ? `<span class="opt__label">${esc(L(o))}</span>` : ""}
                    <span class="opt__price">${money(o.price)}</span>
                    <span class="opt__plus">+</span>
                  </button>`).join("")}
              </div>
            </article>`).join("")}
        </div>
      </div>`;
    });
    $("#menuList").innerHTML = html || `<p class="no-results">${t("menu.none")}</p>`;
  }
  $("#menuList").addEventListener("click", (e) => {
    const b = e.target.closest(".opt");
    if (!b) return;
    addToCart(b.dataset.cat, +b.dataset.item, +b.dataset.opt);
    b.classList.add("added");
    b.querySelector(".opt__plus").textContent = "✓";
    setTimeout(() => { b.classList.remove("added"); b.querySelector(".opt__plus").textContent = "+"; }, 900);
  });
  $("#menuSearch").addEventListener("input", () => {
    if ($("#menuSearch").value && activeCat !== "all") { activeCat = "all"; renderCats(); }
    renderMenu();
  });

  /* ---------- reviews ---------- */
  function renderReviews() {
    const list = (DATA.reviews || []).filter((r) => r && r.text);
    $("#reviewLink").href = S.googleReviewsUrl;
    if (!list.length) {
      $("#reviewsGrid").innerHTML = `<div class="reviews__empty"><div class="big">⭐</div><h3>${t("reviews.emptyT")}</h3><p>${t("reviews.emptyD")}</p></div>`;
      return;
    }
    $("#reviewsGrid").innerHTML = list.map((r) => {
      const stars = Math.max(1, Math.min(5, r.stars || 5));
      return `<figure class="review">
        <div class="review__stars" aria-label="${stars}/5">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</div>
        <blockquote class="review__text">${esc(r.text)}</blockquote>
        <figcaption class="review__who"><span class="review__avatar">${esc((r.name || "?").trim().charAt(0))}</span>
          <span>${esc(r.name || "")}${r.branch ? `<br><span class="review__branch">${esc(r.branch)}</span>` : ""}</span></figcaption>
      </figure>`;
    }).join("");
  }

  /* ---------- branches + map ---------- */
  let activeBranch = DATA.branches[0].id;
  const mapSrc = (b) => `https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&hl=${lang}&output=embed`;
  const dirUrl = (b) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.mapQuery)}`;
  function renderBranches() {
    $("#branchList").innerHTML = DATA.branches.map((b) => `
      <div class="branch ${b.id === activeBranch ? "active" : ""}" data-branch="${b.id}" role="button" tabindex="0">
        <h3>${esc(L(b.name))}</h3>
        <p>${esc(L(b.address))}</p>
        <div class="branch__actions">
          <a class="chip chip--primary" href="${dirUrl(b)}" target="_blank" rel="noopener">📍 ${t("branches.directions")}</a>
          <a class="chip" href="tel:${b.phone}">📞 <span class="ltr">${prettyPhone(b.phone)}</span></a>
        </div>
      </div>`).join("");
    const b = DATA.branches.find((x) => x.id === activeBranch);
    const src = mapSrc(b);
    if ($("#mapFrame").getAttribute("src") !== src) $("#mapFrame").src = src;
    $("#branchSelect").innerHTML = DATA.branches.map((x) => `<option value="${x.id}">${esc(L(x.name))}</option>`).join("");
  }
  function pickBranch(el) {
    if (!el) return;
    activeBranch = el.dataset.branch;
    const prev = form.branch.value;
    renderBranches();
    form.branch.value = prev || activeBranch;
  }
  $("#branchList").addEventListener("click", (e) => { if (!e.target.closest("a")) pickBranch(e.target.closest(".branch")); });
  $("#branchList").addEventListener("keydown", (e) => { if (e.key === "Enter") pickBranch(e.target.closest(".branch")); });

  /* ---------- open / closed (Cairo time) ---------- */
  function renderStatus() {
    const h = +new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "Africa/Cairo" }).format(new Date());
    const { open, close } = S.hours;
    const isOpen = close < open ? (h >= open || h < close) : (h >= open && h < close);
    $("#statusPill").className = "status-pill " + (isOpen ? "open" : "closed");
    $("#statusText").textContent = isOpen ? t("status.open") : t("status.closed");
  }

  /* ---------- static text + language ---------- */
  function applyLang() {
    // stop the drawer / buttons from sliding across the screen when direction flips
    document.body.classList.add("no-anim");
    setTimeout(() => document.body.classList.remove("no-anim"), 50);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "واو كريب | WOW Crêpe" : "WOW Crêpe | واو كريب";
    $$("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
    $("#vatNote").textContent = L(S.vatNote);
    $("#hoursNote").textContent = "🕛 " + L(S.hours);
    $("#footerHours").textContent = L(S.hours);
    const branch = form.branch.value;
    renderCats(); renderMenu(); renderReviews(); renderBranches(); renderCart(); renderStatus();
    if (branch) form.branch.value = branch;
    updateDrawerCall();
  }
  $("#langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("wow-lang", lang); applyLang(); };

  /* ---------- misc ---------- */
  $("#menuToggle").onclick = () => $("#nav").classList.toggle("open");
  $$("#nav a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("open")));
  $("#heroCall").href = "tel:" + S.hotline;
  $("#heroPhone").textContent = prettyPhone(S.hotline);
  $("#footerPhone").href = "tel:" + S.hotline;
  $("#footerPhone").textContent = prettyPhone(S.hotline);
  $("#year").textContent = new Date().getFullYear();
  $("#factItems").textContent = DATA.menu.reduce((s, c) => s + c.items.filter((i) => !i.hidden).length, 0);
  $("#factHours").textContent = `${S.hours.open}–${S.hours.close}`;
  const soc = S.social || {};
  $("#social").innerHTML = Object.keys(soc).filter((k) => soc[k]).map((k) =>
    `<a href="${esc(soc[k])}" target="_blank" rel="noopener">${k.charAt(0).toUpperCase() + k.slice(1)}</a>`).join("");

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 1600);
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  syncOrderType();
  applyLang();
  setInterval(renderStatus, 60000);
})();

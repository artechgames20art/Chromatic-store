import "@fontsource/barlow-condensed/latin-800-italic.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-800.css";
import {
  createIcons,
  Search,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Truck,
  Banknote,
  Mouse,
  PackageCheck,
  MessageCircle,
} from "lucide";
createIcons({
  icons: {
    Search,
    ShoppingBag,
    ArrowLeft,
    ArrowRight,
    Truck,
    Banknote,
    Mouse,
    PackageCheck,
    MessageCircle,
  },
});
const products = [
    "Tissot PRX Blue Dial",
    "Yellow Alloy Rim",
    "Nissan GT-R White Caliper",
    "Emerald Alloy Rim",
    "Hublot Silver Chronograph",
    "Blue Racing Rim",
    "Nissan GT-R Red Caliper",
    "Orange Caliper Rim",
    "Crimson Five-Spoke",
    "Emerald Split-Spoke Rim",
    "Chromatic Car Care Duo",
    "Chromatic Total Interior Conditioner",
    "Chromatic Gloss Tyre Dressing",
  ],
  productImages = [
    [16, 17, 18],
    [1, 2],
    [10, 11, 12],
    [3, 4],
    [20, 19, 21],
    [5],
    [13, 14, 15],
    [6, 7],
    [9],
    [8],
    [0, 1],
    [0, 1],
    [0, 1, 2],
  ],
  prices = [
    3250, 2550, 2550, 2550, 2550, 2550, 2550, 2550, 2550, 2550, 2550, 1399,
    1099,
  ],
  originalPrices = [
    4500, 3300, 3300, 3300, 3550, 3300, 3300, 3300, 3300, 3300, 3150, 1599,
    1499,
  ],
  finishes = [
    "Blue sunburst integrated bracelet",
    "Yellow multi-spoke",
    "Black five-spoke · white caliper",
    "Emerald multi-spoke",
    "Silver chronograph · burgundy subdials",
    "Blue multi-spoke",
    "Black five-spoke · red caliper",
    "Orange caliper",
    "Red five-spoke",
    "Emerald split-spoke",
    "Gloss tyre dressing · 400 ml",
  ],
  money = (n) => "Rs. " + n.toLocaleString("en-US");
let cart;
try {
  const saved = JSON.parse(localStorage.cart || "[]");
  cart =
    localStorage.getItem("catalog-version") === "chromatic-groups-v7" &&
    saved.length === products.length
      ? saved.map((q) => (Number.isInteger(q) && q > 0 ? Math.min(q, 99) : 0))
      : products.map(() => 0);
} catch {
  cart = products.map(() => 0);
}
localStorage.setItem("catalog-version", "chromatic-groups-v7");
const modal = document.querySelector("dialog");
let slide = 0;
function show(n) {
  slide = (n + 3) % 3;
  num.textContent = "0" + (slide + 1);
  progress.style.width = ((slide + 1) * 100) / 3 + "%";
  watch.style.filter = `hue-rotate(${[0, 55, 145][slide]}deg)`;
  art.animate(
    [{ opacity: 0.25, transform: "perspective(800px) rotateY(45deg)" }, {}],
    500,
  );
}
show(0);
prev.onclick = () => show(slide - 1);
next.onclick = () => show(slide + 1);
function tilt(x = 0) {
  if (current >= 0) return;
  art.style.transform = `perspective(950px) rotateY(${x * 22}deg) rotate(${scrollY * 0.035}deg)`;
}
onpointermove = (e) => tilt(e.clientX / innerWidth - 0.5);
onscroll = () => tilt();
const observer = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.remove("hide");
  }),
);
const paths = products.map(
  (name) => "/products/" + name.toLowerCase().replaceAll(" ", "-"),
);
const current = paths.indexOf(location.pathname.replace(/\/$/, ""));
function render() {
  grid.replaceChildren();
  products.slice(0, 10).forEach((name, i) => {
    if (!name.toLowerCase().includes(query.value.toLowerCase().trim())) return;
    const item = document.createElement("button");
    item.className = "hide";
    item.innerHTML = `${photo(i)}<h3>${name}</h3><p class="sale-prices"><del>${money(originalPrices[i])}</del><strong>${money(prices[i])}</strong><small>12.12 SALE</small></p>`;
    grid.append(item);
    observer.observe(item);
    item.onclick = () => location.assign(paths[i]);
  });
  if (!grid.children.length) grid.textContent = "No watches found.";
}
render();
function renderCareCards() {
  const careGrid = document.getElementById("car-care-grid");
  if (!careGrid) return;
  [10, 12, 11].forEach((i) => {
    const card = document.createElement("button");
    card.className = "car-care-card hide";
    card.innerHTML = `${photo(i)}<h3>${products[i]}</h3><p class="sale-prices"><del>${money(originalPrices[i])}</del><strong>${money(prices[i])}</strong><small>CAR CARE</small></p><span class="care-card-link">View details & photos →</span>`;
    card.onclick = () => location.assign(paths[i]);
    careGrid.append(card);
    observer.observe(card);
  });
}
renderCareCards();
query.oninput = render;
document.getElementById("find").onclick = () => {
  query.hidden = false;
  shop.scrollIntoView();
  query.focus({ preventScroll: true });
};
function openPanel(html) {
  panel.innerHTML = html;
  modal.showModal();
  modal.scrollTop = 0;
}
closeBtn.onclick = () => modal.close();
function save() {
  localStorage.cart = JSON.stringify(cart);
  count.textContent = cart.reduce((a, b) => a + b, 0);
}
save();
function change(i, d) {
  cart[i] += d;
  save();
  bag.onclick();
}
const wa = "https://wa.me/923139364149?text=";
const subtotal = (items) => items.reduce((sum, q, i) => sum + q * prices[i], 0);
const deliveryFee = (items) => (items[10] > 0 ? 0 : 350);
const carCarePhotos = [
  ["/car-care/tyre-interior-set.jpg", "/car-care/tyre-interior-detail.jpg"],
  [
    "/car-care/interior-conditioner.jpg",
    "/car-care/interior-conditioner-promo.jpg",
  ],
  [
    "/car-care/tyre-dressing-hero.jpg",
    "/car-care/tyre-dressing-original.jpg",
    "/car-care/tyre-dressing-poster.jpg",
    "/car-care/tyre-dressing-application.jpg",
    "/car-care/tyre-dressing-lifestyle.jpg",
  ],
];
function photo(i, angle = 0) {
  if (i >= 10) {
    const src = carCarePhotos[i - 10][angle];
    return `<img src="${src}" alt="${products[i]} product photo ${angle + 1}">`;
  }
  const file = productImages[i][angle];
  return `<img src="/products/watch-${String(file).padStart(2, "0")}.jpg" alt="${products[i]} product photo ${angle + 1}">`;
}
const steps = (q) =>
  `<div class=steps><button aria-label="Decrease quantity">−</button><output>${q}</output><button aria-label="Increase quantity">+</button></div>`;
function detail(i, q = 1) {
  document.title = products[i] + " | Chromatic Store";
  document.querySelector(".perks").hidden = false;
  document.querySelector(".campaign").hidden = true;
  const page = document.querySelector("main");
  page.className = "watchPage";
  const isCare = i >= 10;
  const images = isCare ? carCarePhotos[i - 10] : productImages[i];
  const count = images.length;
  const detailCopy = {
    10: {
      label: "2 × 400 ml · CAR CARE DUO",
      description:
        "Gloss Tyre Dressing + Total Interior Conditioner. Includes a free applicator and free nationwide delivery.",
      delivery: "Free delivery + free applicator",
    },
    11: {
      label: "400 ml · INTERIOR CARE",
      description:
        "Chromatic Total Interior Conditioner. Refresh and care for your car’s interior.",
      delivery: "Rs. 350 nationwide",
    },
    12: {
      label: "400 ml · TYRE CARE",
      description:
        "Chromatic Gloss Tyre Dressing for a clean, dressed tyre finish.",
      delivery: "Rs. 350 nationwide",
    },
  };
  const care = detailCopy[i];
  let angle = 0;
  page.innerHTML = `<div class=crumb><a href="/#${isCare ? "car-care-products" : "shop"}">← ${isCare ? "All Car Care" : "All watches"}</a> &nbsp; / &nbsp; ${products[i]}</div><div class=product>
    <div class=gallery><div class=portrait>
      ${count > 1 ? '<button class="gallery-arrow gallery-prev" aria-label="Previous photo">‹</button>' : ""}
      <button class=gallery-image aria-label="Zoom product photo">${photo(i, angle)}<span>＋ &nbsp; View photo</span></button>
      ${count > 1 ? '<button class="gallery-arrow gallery-next" aria-label="Next photo">›</button>' : ""}
      <span class=gallery-count></span>
    </div>${count > 1 ? `<div class=gallery-thumbs>${images.map((_, j) => `<button class="gallery-thumb ${j === 0 ? "selected" : ""}" aria-label="View photo ${j + 1}">${photo(i, j)}</button>`).join("")}</div>` : ""}</div>
    <div class=info><small>${isCare ? care.label : "RIM WATCH COLLECTION"}</small><h1>${products[i]}</h1><h3 class="sale-prices"><del>${money(originalPrices[i])}</del><strong>${money(prices[i])}</strong><small>${isCare ? "CAR CARE" : "12.12 SALE"}</small></h3><p>${isCare ? care.description : `${finishes[i]} wheel-dial watch with a black metal bracelet. Carefully finished, authentic product photography.`}</p><div class=row>Quantity ${steps(q)}</div><div class=actions><button class=outline>Add to Cart</button><button class=cta>Buy Now</button></div><p>${isCare ? care.delivery : "Delivery across Pakistan · COD or advance<br>Delivery charges: Rs. 350 nationwide."}</p>
    ${isCare ? `<details open><summary>Product images</summary><p>Swipe the large photo or select a thumbnail to see all ${count} product photos.</p></details>` : `<details><summary>Watch details</summary><p>Black metal bracelet · ${finishes[i]} dial. Contact us to confirm dimensions and availability.</p></details><details><summary>Delivery & payment</summary><p>Delivery charges are Rs. 350 nationwide. Rs. 500 advance is required to confirm orders; remaining amount can be paid Cash on Delivery.</p></details><details><summary>Watch care</summary><p>Wipe gently with a dry cloth. Avoid water, perfume and direct impact.</p></details><details class=product-reviews><summary>Customer reviews</summary><p>No verified reviews have been published for this watch yet. Bought it? Share your honest feedback, name and city with us.</p><a target=_blank rel=noopener href="${wa + encodeURIComponent(`I purchased ${products[i]} from Chromatic Store and would like to share an honest review. My name and city: [your name, city]. My review: [your feedback].`)}">Share a real review on WhatsApp ↗</a></details>`}
    </div></div>`;
  const portrait = page.querySelector(".portrait");
  const imageButton = page.querySelector(".gallery-image");
  const countLabel = page.querySelector(".gallery-count");
  const thumbs = [...page.querySelectorAll(".gallery-thumb")];
  function setAngle(next) {
    angle = (next + count) % count;
    imageButton.innerHTML = `${photo(i, angle)}<span>＋ &nbsp; View photo</span>`;
    countLabel.textContent = `${String(angle + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
    thumbs.forEach((thumb, j) =>
      thumb.classList.toggle("selected", j === angle),
    );
  }
  setAngle(0);
  imageButton.onclick = () =>
    openPanel(`<div class=zoom>${photo(i, angle)}</div>`);
  page
    .querySelector(".gallery-prev")
    ?.addEventListener("click", () => setAngle(angle - 1));
  page
    .querySelector(".gallery-next")
    ?.addEventListener("click", () => setAngle(angle + 1));
  thumbs.forEach((thumb, j) => (thumb.onclick = () => setAngle(j)));
  let touchStart = 0;
  portrait.addEventListener(
    "touchstart",
    (e) => (touchStart = e.changedTouches[0].clientX),
    { passive: true },
  );
  portrait.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStart;
      if (Math.abs(dx) > 45) setAngle(angle + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
  const info = page.querySelector(".info");
  const [minus, plus, add, buy] = info.querySelectorAll("button");
  function update() {
    minus.disabled = q === 1;
    plus.disabled = q >= 99;
    info.querySelector("output").textContent = q;
    buy.textContent = "Buy Now · " + money(q * prices[i]);
    add.disabled = q + cart[i] > 99;
    add.textContent = add.disabled ? "Cart limit: 99" : "Add to Cart";
  }
  minus.onclick = () => {
    q--;
    update();
  };
  plus.onclick = () => {
    q++;
    update();
  };
  update();
  modal.onclose = update;
  add.onclick = () => change(i, q);
  buy.onclick = () =>
    checkout(
      products.map((_, j) => (i === j ? q : 0)),
      () => modal.close(),
    );
}
bag.onclick = () => {
  openPanel(
    `<h2>Your Cart</h2>` +
      (subtotal(cart)
        ? cart
            .map((q, i) =>
              q
                ? `<div class="row entry" data-id=${i}>${photo(i)}<div>${products[i]}<br>${money(q * prices[i])}</div>${steps(q)}</div>`
                : "",
            )
            .join("") +
          `<h3>Subtotal · ${money(subtotal(cart))}</h3><button class=cta>Checkout →</button>`
        : `<p>Your cart is empty.</p>`) +
      `<button class=continue>Continue shopping</button>`,
  );
  panel.querySelectorAll(".entry").forEach((el) => {
    const i = Number(el.dataset.id),
      [minus, plus] = el.querySelectorAll("button");
    minus.onclick = () => change(i, -1);
    plus.onclick = () => change(i, 1);
    plus.disabled = cart[i] >= 99;
  });
  if (subtotal(cart))
    panel.querySelector(".cta").onclick = () =>
      checkout([...cart], bag.onclick);
  panel.querySelector(".continue").onclick = () => {
    modal.close();
    shop.scrollIntoView();
  };
};
document.querySelectorAll(".car-care-add").forEach((button) => {
  button.onclick = () => change(Number(button.dataset.carCareIndex), 1);
});
document.querySelectorAll(".car-care-buy").forEach((button) => {
  button.onclick = () => {
    const index = Number(button.dataset.carCareIndex);
    checkout(
      products.map((_, i) => (i === index ? 1 : 0)),
      () => modal.close(),
    );
  };
});
function checkout(items, back) {
  const lines = items.flatMap((q, i) =>
    q
      ? [
          `${products[i]} × ${q} @ ${money(prices[i])} = ${money(q * prices[i])}`,
        ]
      : [],
  );
  openPanel(
    `<button class=back>← Back</button><h2>Checkout</h2>${lines.join("<br>")}<h3>Subtotal · ${money(subtotal(items))}</h3><p>Delivery · ${deliveryFee(items) === 0 ? "FREE with Car Care Duo" : money(deliveryFee(items))}</p><h3>Total · ${money(subtotal(items) + deliveryFee(items))}</h3><form><label>Full name<input name=customer required maxlength=45 pattern=".*\\S.*" autocomplete=name></label><label>Mobile number<input type=tel name=phone required pattern="(0|\\+?92)3[0-9]{9}" placeholder="03XXXXXXXXX" autocomplete=tel></label><label>City<input name=city required maxlength=36 pattern=".*\\S.*"></label><label>Delivery address<textarea name=address required maxlength=160 placeholder="House, street, area and landmark"></textarea></label><label>Order notes (optional)<input name=notes maxlength=90></label><fieldset><legend>Payment method</legend><label><input type=radio name=payment value="Cash on delivery" checked>Cash on delivery · Rs. 500 advance required</label><label><input type=radio name=payment value="Advance payment">Pay in full in advance</label></fieldset><p>Rs. 500 advance is required for every order, including COD. COD balance is due on delivery. For advance payment, request account details in WhatsApp. Delivery is Rs. 350 nationwide; Car Care Duo orders include free delivery.</p><button class=cta>Confirm Order</button></form>`,
  );
  panel.querySelector(".back").onclick = back;
  panel.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (!data.address.trim()) return alert("Please enter your address.");
    receipt(data, items, lines);
  };
}
async function receipt(d, items, lines) {
  const id = "CS-" + Date.now().toString(36).toUpperCase(),
    date = new Date().toLocaleDateString("en-GB"),
    total = money(subtotal(items) + deliveryFee(items));
  const delivery = [
    ["Name", d.customer],
    ["Phone", d.phone],
    ["City", d.city],
    ["Address", d.address],
    ["Notes", d.notes],
  ].filter(([, value]) => value.trim());
  const message = [
    "*Chromatic Store | New Order*",
    `Order ID: ${id}`,
    `Date: ${date}`,
    "",
    "*Order details*",
    ...lines,
    `Subtotal: ${money(subtotal(items))}`,
    `Delivery charges: ${deliveryFee(items) === 0 ? "FREE (Car Care Duo offer)" : money(deliveryFee(items))}`,
    `Total: ${total}`,
    `Payment: ${d.payment} (unpaid)`,
    "",
    "*Delivery details*",
    ...delivery.map(([label, value]) => `${label}: ${value.trim()}`),
    "",
    d.payment === "Advance payment"
      ? "Order request: Rs. 500 advance payment required to confirm, with remaining balance due on delivery. Please send advance payment instructions."
      : "Order request: Rs. 500 advance payment required to confirm. Remaining balance due on delivery. Please confirm total and share advance payment details.",
  ].join("\n");
  const url = wa + encodeURIComponent(message);
  openPanel(`<h2>Order receipt</h2>
    <p>Tap Send in WhatsApp to submit your order to 03139364149.</p>
    <a class=continue target=_blank rel=noopener href="${url}">WhatsApp didn’t open? Try again ↗</a>
    <div class=paper></div><div class=files></div>`);
  window.open(url, "_blank", "noopener");
  const box = panel.querySelector(".paper"),
    files = panel.querySelector(".files");
  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 3200;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 1000, 3200);
  ctx.fillStyle = "#101013";
  ctx.fillRect(0, 0, 1000, 186);
  let y = 86;
  function text(value, size = 30, color = "#202027", x = 58) {
    ctx.font = `bold ${size}px Arial`;
    ctx.fillStyle = color;
    let line = "";
    for (const ch of value.replace(/\s+/g, " ")) {
      if (ctx.measureText(line + ch).width > 940 - x) {
        ctx.fillText(line, x, y);
        y += size + 14;
        line = "";
      }
      line += ch;
    }
    ctx.fillText(line, x, y);
    y += size + 14;
  }
  const logo = document.querySelector(".brand img");
  if (logo.naturalWidth) ctx.drawImage(logo, 50, 32, 112, 116);
  text("CHROMATIC STORE", 46, "white", 190);
  text("ORDER ID: " + id, 26, "#ff7777", 190);
  y = 251;
  text("Date: " + date + "     •     AWAITING CONFIRMATION", 26, "#ba2027");
  function heading(label) {
    y += 14;
    ctx.fillStyle = "#ddd";
    ctx.fillRect(58, y, 882, 2);
    y += 56;
    text(label, 25, "#b52129");
  }
  heading("DELIVER TO");
  delivery.forEach(([label, value]) => {
    ctx.font = "bold 28px Arial";
    ctx.fillStyle = "#60606a";
    ctx.fillText(`${label}:`, 58, y);
    text(value.trim(), 30, "#202027", 230);
    y += 8;
  });
  heading("ORDER DETAILS");
  lines.forEach((v) => text(v));
  heading("PAYMENT");
  text("Subtotal     " + money(subtotal(items)), 35);
  text(
    "Delivery charges     " +
      (deliveryFee(items) === 0
        ? "FREE (Car Care Duo offer)"
        : money(deliveryFee(items))),
    32,
  );
  text("Total     " + total, 42);
  text("Method: " + d.payment);
  text("Status: Unpaid");
  heading("CHROMATIC STORE   /   0313 9364149");
  text("Advance due to confirm: Rs. 500", 28);
  text(
    d.payment === "Cash on delivery"
      ? "Remaining balance: Cash on delivery"
      : "Payment: full advance requested",
    25,
  );
  text(
    "Total including delivery: " + money(subtotal(items) + deliveryFee(items)),
    24,
  );
  const page = document.createElement("canvas");
  page.width = 1000;
  page.height = y + 30;
  page.getContext("2d").drawImage(canvas, 0, 0);
  box.append(page);
  page.toBlob((blob) => {
    if (blob)
      offer(new File([blob], id + ".png", { type: "image/png" }), "PNG");
  }, "image/png");
  function offer(file, kind) {
    const button = document.createElement("button");
    button.className = "outline";
    button.textContent = "Download " + kind;
    button.onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    };
    files.append(button);
    if (kind === "PDF" && navigator.canShare?.({ files: [file] })) {
      const share = button.cloneNode();
      share.textContent = "Share " + kind;
      share.onclick = async () => {
        try {
          await navigator.share({ files: [file] });
        } catch (err) {
          if (err.name !== "AbortError")
            alert("Download the file and attach it in WhatsApp.");
        }
      };
      files.append(share);
    }
  }

  try {
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF({ unit: "pt", format: [500, page.height / 2] });
    pdf.addImage(
      page.toDataURL("image/jpeg", 0.96),
      "JPEG",
      0,
      0,
      500,
      page.height / 2,
    );
    offer(
      new File([pdf.output("blob")], id + ".pdf", {
        type: "application/pdf",
      }),
      "PDF",
    );
  } catch {
    files.append("PDF unavailable. Please use PNG.");
  }
}

document.querySelectorAll(".campaign").forEach((campaign) => {
  const campaignTrack = campaign.querySelector(".campaign-track");
  if (!campaignTrack) return;
  const slides = [...campaignTrack.children];
  const dots = campaign.querySelector(".campaign-dots");
  let activeSlide = 0;
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "campaign-dot";
    dot.setAttribute("aria-label", `Show banner ${i + 1}`);
    dot.onclick = () => showCampaign(i);
    dots.append(dot);
  });
  function showCampaign(i) {
    activeSlide = (i + slides.length) % slides.length;
    campaignTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    dots
      .querySelectorAll("button")
      .forEach((dot, n) =>
        dot.setAttribute("aria-current", String(n === activeSlide)),
      );
  }
  campaign.querySelector(".campaign-prev").onclick = () =>
    showCampaign(activeSlide - 1);
  campaign.querySelector(".campaign-next").onclick = () =>
    showCampaign(activeSlide + 1);
  showCampaign(0);
  // The campaign carousel keeps rotating continuously, including while hovered or focused.
  setInterval(() => showCampaign(activeSlide + 1), 5000);
});

if (current >= 0) {
  detail(current);
  shop.querySelector("h2").textContent = "YOU MAY ALSO LIKE";
  if (current < 10) {
    grid.children[current]?.remove();
    grid.classList.add("related");
  } else {
    document.body.classList.add("care-detail-page");
  }
}

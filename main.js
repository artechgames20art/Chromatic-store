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
    "GT Rim Red",
    "GT Rim Yellow",
    "GT Rim Green",
    "Silver Chronograph",
  ],
  prices = [3499, 3499, 3499, 4499],
  money = (n) => "Rs. " + n.toLocaleString("en-US");
const cart = JSON.parse(localStorage.cart || "[0,0,0,0]"),
  modal = document.querySelector("dialog");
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
  products.forEach((name, i) => {
    if (!name.toLowerCase().includes(query.value.toLowerCase().trim())) return;
    const item = document.createElement("button");
    item.className = "hide";
    item.innerHTML = `<img src=/${i}.jpg alt="${name}">${name}<h3>${money(prices[i])}　＋</h3>`;
    grid.append(item);
    observer.observe(item);
    item.onclick = () => location.assign(paths[i]);
  });
  if (!grid.children.length) grid.textContent = "No watches found.";
}
render();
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
const photo = (i) => `<img src="/${i}.jpg" alt="${products[i]}">`;
const steps = (q) =>
  `<div class=steps><button aria-label="Decrease quantity">−</button><output>${q}</output><button aria-label="Increase quantity">+</button></div>`;
function detail(i, q = 1) {
  document.title = products[i] + " | Chromatic Store";
  document.querySelector(".perks").hidden = true;
  const page = document.querySelector("main");
  page.className = "watchPage";
  const colors = ["Racing Red", "Velocity Yellow", "Emerald Green", "Silver"];
  page.innerHTML = `<div class=crumb><a href="/#shop">← All watches</a> &nbsp; / &nbsp; ${products[i]}</div><div class=product><button class=portrait aria-label="Zoom product photo">${photo(i)}<div>＋ &nbsp; Click to zoom</div></button><div class=info><small>${i === 3 ? "CLASSIC" : "PERFORMANCE"} SERIES</small><h1>${products[i]}</h1><h3>${money(prices[i])}</h3><p>${i === 3 ? "A silver-tone bracelet frames a cream dial with contrasting burgundy subdials." : "A rotating wheel-inspired dial with " + ["red", "yellow", "green"][i] + " brake accents and a black metal bracelet."}</p><div class=finish>Finish — ${colors[i]}<div>${colors.map((color, j) => (i === 3 || j === 3 ? "" : `<a href="${paths[j]}" aria-label="${color}" class="${i === j ? "chosen" : ""}">${photo(j)}</a>`)).join("")}</div></div><div class=row>Quantity ${steps(q)}</div><div class=actions><button class=outline>Add to Cart</button><button class=cta>Buy Now</button></div><p>Delivery across Pakistan · COD or advance<br>Delivery charges: Rs. 350 nationwide.</p><a href="${wa + encodeURIComponent("Please send actual photos and sizing for " + products[i])}">Ask for real photos & sizing ↗</a>
  <details><summary>Watch details</summary><p>${i === 3 ? "Silver-tone bracelet · Cream dial · Burgundy subdials" : "Black metal bracelet · Rotating rim dial · " + colors[i] + " accents"}. Images are illustrative. Ask us for exact dimensions and current stock.</p></details>
  <details><summary>Delivery & payment</summary><p>Delivery charges are Rs. 350 nationwide. Dispatch timing is confirmed on WhatsApp. Choose cash on delivery or request advance payment instructions at checkout.</p></details>
  <details><summary>Watch care</summary><p>Wipe gently with a dry cloth. Avoid water, perfume and direct impact.</p></details></div></div>`;
  page.querySelector(".portrait").onclick = () =>
    openPanel(`<div class=zoom>${photo(i)}</div>`);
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
function checkout(items, back) {
  const lines = items.flatMap((q, i) =>
    q
      ? [
          `${products[i]} × ${q} @ ${money(prices[i])} = ${money(q * prices[i])}`,
        ]
      : [],
  );
  openPanel(
    `<button class=back>← Back</button><h2>Checkout</h2>${lines.join("<br>")}<h3>Subtotal · ${money(subtotal(items))}</h3><form><label>Full name<input name=customer required maxlength=45 pattern=".*\\S.*" autocomplete=name></label><label>Mobile number<input type=tel name=phone required pattern="(0|\\+?92)3[0-9]{9}" placeholder="03XXXXXXXXX" autocomplete=tel></label><label>City<input name=city required maxlength=36 pattern=".*\\S.*"></label><label>Delivery address<textarea name=address required maxlength=160 placeholder="House, street, area and landmark"></textarea></label><label>Order notes (optional)<input name=notes maxlength=90></label><fieldset><legend>Payment method</legend><label><input type=radio name=payment value="Cash on delivery" checked>Cash on delivery · Rs. 500 advance required</label><label><input type=radio name=payment value="Advance payment">Pay in full in advance</label></fieldset><p>Rs. 500 advance is required for every order, including COD. COD balance is due on delivery. For advance payment, request account details in WhatsApp. Delivery charges: Rs. 350 nationwide.</p><button class=cta>Confirm Order</button></form>`,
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
    total = money(subtotal(items) + 350);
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
    `Delivery charges: Rs. 350`,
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
  text("Delivery charges     Rs. 350", 32);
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
    "Total including Rs. 350 delivery: " + money(subtotal(items) + 350) + "",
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

const campaignTrack = document.querySelector(".campaign-track");
if (campaignTrack) {
  const slides = [...campaignTrack.children];
  const dots = document.querySelector(".campaign-dots");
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
  document.querySelector(".campaign-prev").onclick = () =>
    showCampaign(activeSlide - 1);
  document.querySelector(".campaign-next").onclick = () =>
    showCampaign(activeSlide + 1);
  showCampaign(0);
  let timer = setInterval(() => showCampaign(activeSlide + 1), 5000);
  campaignTrack.parentElement.addEventListener("mouseenter", () =>
    clearInterval(timer),
  );
  campaignTrack.parentElement.addEventListener("mouseleave", () => {
    clearInterval(timer);
    timer = setInterval(() => showCampaign(activeSlide + 1), 5000);
  });
  campaignTrack.parentElement.addEventListener("focusin", () =>
    clearInterval(timer),
  );
  campaignTrack.parentElement.addEventListener("focusout", () => {
    clearInterval(timer);
    timer = setInterval(() => showCampaign(activeSlide + 1), 5000);
  });
  campaignTrack.parentElement.addEventListener(
    "touchstart",
    () => clearInterval(timer),
    { passive: true },
  );
  campaignTrack.parentElement.addEventListener(
    "touchend",
    () => {
      clearInterval(timer);
      timer = setInterval(() => showCampaign(activeSlide + 1), 5000);
    },
    { passive: true },
  );
  if (matchMedia("(prefers-reduced-motion: reduce)").matches)
    clearInterval(timer);
}

if (current >= 0) {
  detail(current);
  shop.querySelector("h2").textContent = "YOU MAY ALSO LIKE";
  grid.children[current].remove();
  grid.classList.add("related");
}

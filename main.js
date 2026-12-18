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
  art.style.transform = `perspective(950px) rotateY(${x * 22}deg) rotate(${scrollY * 0.035}deg)`;
}
onpointermove = (e) => tilt(e.clientX / innerWidth - 0.5);
onscroll = () => tilt();
const observer = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.remove("hide");
  }),
);
function render() {
  grid.replaceChildren();
  products.forEach((name, i) => {
    if (!name.toLowerCase().includes(query.value.toLowerCase().trim())) return;
    const item = document.createElement("button");
    item.className = "hide";
    item.innerHTML = `<img src=/${i}.jpg alt="${name}">${name}<h3>${money(prices[i])}　＋</h3>`;
    grid.append(item);
    observer.observe(item);
    item.onclick = () => {
      openPanel(
        `<h2>${name}</h2><img src=/${i}.jpg alt="${name}"><h3>${money(prices[i])}</h3><button class=cta>Add to Cart</button>`,
      );
      panel.querySelector("button").onclick = () => change(i, 1);
    };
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
bag.onclick = () => {
  const total = cart.reduce((a, b, i) => a + b * prices[i], 0);
  if (!total)
    return openPanel(
      "<h2>Your cart is empty</h2><a class=cta href=#shop onclick=\"this.closest('dialog').close()\">Shop Watches</a>",
    );
  openPanel(
    "<h2>Your Cart</h2>" +
      cart
        .map((q, i) =>
          q
            ? `<div class=row>${products[i]}<br>${money(q * prices[i])}<div><button data-i=${i}>−</button> ${q} <button data-i=${i}>+</button></div></div>`
            : "",
        )
        .join("") +
      `<h3>Subtotal: ${money(total)}</h3><p>Cash on delivery · Delivery charges confirmed on WhatsApp</p><button class=cta>Checkout</button>`,
  );
  panel
    .querySelectorAll("[data-i]")
    .forEach(
      (btn) =>
        (btn.onclick = () =>
          change(+btn.dataset.i, btn.textContent === "+" ? 1 : -1)),
    );
  panel.lastChild.onclick = () => {
    openPanel(
      `<h2>Delivery Details</h2><form><input required placeholder="Full name"><input required type=tel pattern="[+]?[0-9]{10,13}" placeholder="Phone e.g. 03123456789"><input required placeholder=City><textarea required placeholder="Complete address"></textarea><button class=cta>Generate Receipt</button></form>`,
    );
    panel.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const fields = [...panel.querySelectorAll("input,textarea")].map((el) =>
        el.value.trim(),
      );
      if (fields.includes("")) return alert("Please complete all fields");
      const text =
        `Chromatic Store • Order #${Date.now()}\n${new Date().toLocaleDateString("en-GB")}\n\n` +
        cart
          .map((q, i) =>
            q ? `${products[i]} × ${q}: ${money(q * prices[i])}\n` : "",
          )
          .join("") +
        `\nSubtotal: ${money(total)}\nCash on delivery\nDelivery charges pending confirmation\n\nShip to:\n${fields.join("\n")}`;
      openPanel(
        "<h2>Order Receipt</h2><pre></pre><p>Tap Send in WhatsApp to submit your order.</p><a class=cta target=_blank>Send via WhatsApp ↗</a><button>Download</button>",
      );
      panel.querySelector("pre").textContent = text;
      panel.querySelector("a").href =
        "https://wa.me/923139364149?text=" + encodeURIComponent(text);
      panel.lastChild.onclick = () => {
        const a = document.createElement("a");
        a.download = "Chromatic-receipt.txt";
        a.href = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
        a.click();
      };
    };
  };
};

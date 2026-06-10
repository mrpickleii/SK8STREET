import {
  addToCart,
  applyDiscountCode,
  calculateCartTotals,
  removeFromCart,
  updateQuantity,
} from "./cart.mjs";

const PLN = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  maximumFractionDigits: 2,
});

const boardProducts = [
  {
    id: "street-phantom",
    name: "Street Phantom",
    description: "Lekki deck streetowy z twardymi kółkami i mocnym concave do flipów oraz grindów.",
    price: 399,
    sizes: ["7.75", "8.0", "8.25", "8.5"],
    images: ["assets/street-phantom-1.png", "assets/street-phantom-2.png", "assets/street-phantom-3.png"],
    accent: "#18f5b4",
  },
  {
    id: "urban-crusher",
    name: "Urban Crusher",
    description: "Kompletna deskorolka pod miejskie spoty, curb'y i szybkie przejazdy po asfalcie.",
    price: 429,
    sizes: ["8.0", "8.125", "8.25", "8.375"],
    images: ["assets/urban-crusher-1.png", "assets/urban-crusher-2.png", "assets/urban-crusher-3.png"],
    accent: "#ff3a6f",
  },
  {
    id: "neon-riot",
    name: "Neon Riot",
    description: "Agresywny set z neonową grafiką, szerokim deckiem i szybkim łożyskiem ABEC 9.",
    price: 459,
    sizes: ["8.125", "8.25", "8.5", "8.75"],
    images: ["assets/neon-riot-1.png", "assets/neon-riot-2.png", "assets/neon-riot-3.png"],
    accent: "#b6ff00",
  },
  {
    id: "concrete-killer",
    name: "Concrete Killer",
    description: "Stabilny komplet do bowl'a i skateparku z odpornym deckiem siedmiowarstwowym.",
    price: 449,
    sizes: ["8.25", "8.375", "8.5", "8.75"],
    images: ["assets/concrete-killer-1.png", "assets/concrete-killer-2.png", "assets/concrete-killer-3.png"],
    accent: "#ff4040",
  },
  {
    id: "midnight-grind",
    name: "Midnight Grind",
    description: "Ciemny, szybki set dla nocnych sesji i skaterów lubiących sztywną odpowiedź decku.",
    price: 419,
    sizes: ["7.875", "8.0", "8.25", "8.5"],
    images: ["assets/midnight-grind-1.png", "assets/midnight-grind-2.png", "assets/midnight-grind-3.png"],
    accent: "#4b5dff",
  },
  {
    id: "toxic-wheels",
    name: "Toxic Wheels",
    description: "Krzykliwy komplet z miększymi kółkami, dobry do cruisingu i technicznych linii.",
    price: 389,
    sizes: ["7.75", "8.0", "8.125", "8.25"],
    images: ["assets/toxic-wheels-1.png", "assets/toxic-wheels-2.png", "assets/toxic-wheels-3.png"],
    accent: "#14ff52",
  },
];

const clothingProducts = [
  {
    id: "oversize-hoodie",
    name: "Bluza Oversize SK8 STREET",
    description: "Ciężka bluza oversize z kapturowym krojem, kieszenią i neonowym nadrukiem.",
    price: 289,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Black Acid", "Neon Lime", "Concrete Grey"],
    swatches: ["#0e1017", "#b6ff00", "#c6cbd1"],
    images: ["assets/oversize-hoodie-front.png", "assets/oversize-hoodie-back.png", "assets/oversize-hoodie-model.png"],
  },
  {
    id: "urban-shadow",
    name: "Koszulka Urban Shadow",
    description: "Miękka koszulka street fit z grafiką SK8 i oddychającą bawełną.",
    price: 149,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Shadow Black", "Cyber Cyan", "White Noise"],
    swatches: ["#22242c", "#00efff", "#f6f8ff"],
    images: ["assets/urban-shadow-front.png", "assets/urban-shadow-back.png", "assets/urban-shadow-model.png"],
  },
  {
    id: "concrete-rider",
    name: "Longsleeve Concrete Rider",
    description: "Longsleeve z mocniejszą gramaturą, dobry na wieczorne sesje i chłodniejsze dni.",
    price: 179,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Concrete", "Ink", "Neon Trim"],
    swatches: ["#c6cbd1", "#141414", "#14ff52"],
    images: ["assets/concrete-rider-front.png", "assets/concrete-rider-back.png", "assets/concrete-rider-model.png"],
  },
  {
    id: "street-chaos",
    name: "Bluza Street Chaos",
    description: "Fioletowa bluza z żółtym kontrastem i grubym wykończeniem rękawów.",
    price: 319,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Chaos Violet", "Warning Yellow", "Night Black"],
    swatches: ["#7a14ff", "#fff63d", "#11131a"],
    images: ["assets/street-chaos-front.png", "assets/street-chaos-back.png", "assets/street-chaos-model.png"],
  },
  {
    id: "midnight-skate",
    name: "Koszulka Midnight Skate",
    description: "Koszulka o prostym kroju z mocnym nadrukiem pod nocne jazdy.",
    price: 139,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Midnight", "Hot Pink", "Ice"],
    swatches: ["#080c20", "#ff45cd", "#e7f0ff"],
    images: ["assets/midnight-skate-front.png", "assets/midnight-skate-back.png", "assets/midnight-skate-model.png"],
  },
  {
    id: "asphalt-king",
    name: "Bluza Asphalt King",
    description: "Ciemna bluza z pomarańczowym akcentem, uszyta do codziennego katowania miasta.",
    price: 299,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Asphalt", "Traffic Orange", "Smoke"],
    swatches: ["#1e1e1e", "#ff541c", "#8d929b"],
    images: ["assets/asphalt-king-front.png", "assets/asphalt-king-back.png", "assets/asphalt-king-model.png"],
  },
];

const lookbookItems = [
  "Night rail session",
  "Concrete bowl",
  "Asphalt drop",
  "Warehouse line",
  "City spot",
  "After dark crew",
  "Model fit one",
  "Stairs and sparks",
  "Downtown ledge",
].map((name, index) => ({
  name,
  image: `assets/lookbook-${index + 1}.png`,
}));

const reviews = [
  {
    name: "Maja",
    image: "assets/avatar-1.png",
    text: "Street Phantom przyszedł następnego dnia. Grip trzyma jak trzeba, a deck ma świetny pop.",
  },
  {
    name: "Igor",
    image: "assets/avatar-2.png",
    text: "Bluza SK8 STREET jest ciężka, wygodna i wygląda dużo drożej niż kosztuje.",
  },
  {
    name: "Oskar",
    image: "assets/avatar-3.png",
    text: "Dostałem pomoc z rozmiarem deski. Concrete Killer jest idealny pod skatepark.",
  },
  {
    name: "Lena",
    image: "assets/avatar-4.png",
    text: "Kod rabatowy działa od razu, koszyk jest prosty, a paczka była solidnie zabezpieczona.",
  },
];

const faqs = [
  ["Jak dobrać rozmiar deskorolki?", "Do streetu najczęściej wybierane są szerokości 8.0-8.25. Jeśli zależy Ci na większej stabilności w bowl'u, wybierz 8.5 lub więcej."],
  ["Kiedy wysyłacie zamówienia?", "Zamówienia złożone do 13:00 pakujemy zwykle tego samego dnia. Standardowy koszt dostawy w sklepie wynosi 19 zł."],
  ["Czy mogę zwrócić produkt?", "Tak, masz 14 dni na zwrot nieużywanego produktu. Sprzęt po montażu lub jeździe ocenimy indywidualnie."],
  ["Czy ubrania są oversize?", "Bluzy mają luźniejszy krój. Koszulki i longsleeve'y są regular fit, ale w kartach produktów możesz wybrać rozmiar XS-XXL."],
  ["Czy kod MAXLUBISIUSIAKI działa?", "Tak. Wpisz kod w koszyku, a system automatycznie naliczy 67% rabatu na wartość produktów."],
];

let cart = JSON.parse(localStorage.getItem("sk8-cart") || "[]");
let discount = JSON.parse(localStorage.getItem("sk8-discount") || "null");
let toastTimer = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function saveCart() {
  localStorage.setItem("sk8-cart", JSON.stringify(cart));
  localStorage.setItem("sk8-discount", JSON.stringify(discount));
}

function money(value) {
  return PLN.format(value);
}

function allProducts() {
  return [...boardProducts, ...clothingProducts];
}

function productById(id) {
  return allProducts().find((product) => product.id === id);
}

function createProductCard(product, type) {
  const defaultOption = type === "boards" ? product.sizes[1] || product.sizes[0] : `${product.sizes[2]} / ${product.colors[0]}`;
  const card = document.createElement("article");
  card.className = `product-card tilt-card reveal ${type === "clothes" ? "clothing" : "board"}`;
  card.dataset.productId = product.id;
  card.style.setProperty("--accent", product.accent || "#b6ff00");
  card.innerHTML = `
    <div class="product-media" data-media>
      ${product.images
        .map((src, index) => `<img src="${src}" alt="${product.name} - zdjęcie ${index + 1}" class="${index === 0 ? "is-active" : ""}" />`)
        .join("")}
      <button class="quick-button" type="button" data-quick="${product.id}">Szybki podgląd</button>
      <div class="media-dots" aria-hidden="true">
        ${product.images.map((_, index) => `<button class="media-dot ${index === 0 ? "is-active" : ""}" type="button" data-image-index="${index}"></button>`).join("")}
      </div>
    </div>
    <div class="product-info">
      <div class="product-top">
        <div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
        </div>
        <strong class="price">${money(product.price)}</strong>
      </div>
      ${type === "clothes" ? createSwatches(product) : ""}
      <div class="product-options">
        ${createOptionControls(product, type, defaultOption)}
      </div>
      <div class="add-row">
        <button class="button button-primary magnetic" type="button" data-add="${product.id}" data-type="${type}">
          Dodaj do koszyka
        </button>
      </div>
    </div>
  `;
  return card;
}

function createSwatches(product) {
  return `
    <div class="color-swatches" aria-label="Dostępne kolory">
      ${product.swatches.map((color, index) => `<button class="swatch ${index === 0 ? "is-active" : ""}" type="button" data-color-index="${index}" style="background:${color}" aria-label="Wybierz kolor ${product.colors[index]}"></button>`).join("")}
    </div>
  `;
}

function createOptionControls(product, type) {
  if (type === "boards") {
    return `
      <label>
        Rozmiar
        <select data-option="size">
          ${product.sizes.map((size) => `<option>${size}</option>`).join("")}
        </select>
      </label>
      <label>
        Ilość
        <input data-option="quantity" type="number" min="1" max="20" value="1" />
      </label>
    `;
  }

  return `
    <label>
      Rozmiar
      <select data-option="size">
        ${product.sizes.map((size) => `<option>${size}</option>`).join("")}
      </select>
    </label>
    <label>
      Ilość
      <input data-option="quantity" type="number" min="1" max="20" value="1" />
    </label>
    <label>
      Kolor
      <select data-option="color">
        ${product.colors.map((color) => `<option>${color}</option>`).join("")}
      </select>
    </label>
  `;
}

function renderProducts() {
  $("#boardsGrid").append(...boardProducts.map((product) => createProductCard(product, "boards")));
  $("#clothesGrid").append(...clothingProducts.map((product) => createProductCard(product, "clothes")));
  enhanceSelects();
  bindProductMedia();
  bindTilt();
  bindMagnetic();
}

function renderLookbook() {
  $("#lookbookGrid").innerHTML = lookbookItems
    .map((item) => `
      <figure class="lookbook-item reveal">
        <img src="${item.image}" alt="${item.name}" />
        <span>${item.name}</span>
      </figure>
    `)
    .join("");
}

function renderReviews() {
  $("#reviewsGrid").innerHTML = reviews
    .map((review) => `
      <article class="review-card reveal tilt-card">
        <img src="${review.image}" alt="Zdjęcie klienta ${review.name}" />
        <div class="stars" aria-label="Ocena 5 na 5">★★★★★</div>
        <h3>${review.name}</h3>
        <p>${review.text}</p>
      </article>
    `)
    .join("");
}

function renderFaq() {
  $("#faqList").innerHTML = faqs
    .map(([question, answer], index) => `
      <article class="accordion-item ${index === 0 ? "is-open" : ""}">
        <button class="accordion-button" type="button" aria-expanded="${index === 0}">
          ${question}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </button>
        <div class="accordion-content">
          <div><p>${answer}</p></div>
        </div>
      </article>
    `)
    .join("");
}

function selectedCartProduct(card, product, type) {
  const size = $('[data-option="size"]', card)?.value || product.sizes?.[0] || "";
  const color = $('[data-option="color"]', card)?.value;
  const quantity = Number($('[data-option="quantity"]', card)?.value || 1);
  const option = type === "clothes" ? `${size} / ${color}` : size;
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0],
    option,
    quantity,
  };
}

function handleAddToCart(button) {
  const card = button.closest(".product-card");
  const product = productById(button.dataset.add);
  const selected = selectedCartProduct(card, product, button.dataset.type);
  cart = addToCart(cart, selected, selected.quantity);
  saveCart();
  renderCart();
  bumpCart();
  showToast(`${product.name} dodano do koszyka`);
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  $("#cartCount").textContent = count;
  const empty = cart.length === 0;
  $("#cartItems").innerHTML = empty
    ? `<p class="empty-cart">Koszyk czeka na pierwszy drop.</p>`
    : cart
        .map((item) => `
          <article class="cart-item">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <h4>${item.name}</h4>
              <p>${item.option} / ${money(item.price)}</p>
              <div class="quantity-stepper" aria-label="Zmień ilość ${item.name}">
                <button type="button" data-step="-1" data-id="${item.id}" data-option="${item.option}">-</button>
                <span>${item.quantity}</span>
                <button type="button" data-step="1" data-id="${item.id}" data-option="${item.option}">+</button>
              </div>
            </div>
            <button class="remove-item" type="button" data-remove="${item.id}" data-option="${item.option}">Usuń</button>
          </article>
        `)
        .join("");

  renderSummary("#cartSummary");
  renderCheckoutSummary();
}

function syncCustomSelect(select) {
  const shell = select.nextElementSibling;
  if (!shell?.classList.contains("custom-select")) return;
  $(".select-value", shell).textContent = select.value;
  $$(".select-option", shell).forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.value === select.value);
  });
}

function enhanceSelects(root = document) {
  $$("select:not([data-enhanced])", root).forEach((select) => {
    select.dataset.enhanced = "true";
    select.classList.add("native-select");

    const shell = document.createElement("div");
    shell.className = "custom-select";
    shell.innerHTML = `
      <button class="select-trigger" type="button" aria-haspopup="listbox" aria-expanded="false">
        <span class="select-value">${select.value}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div class="select-menu" role="listbox">
        ${[...select.options]
          .map((option) => `<button class="select-option ${option.selected ? "is-selected" : ""}" type="button" role="option" data-value="${option.value}">${option.textContent}</button>`)
          .join("")}
      </div>
    `;

    select.after(shell);

    $(".select-trigger", shell).addEventListener("click", () => {
      const open = shell.classList.toggle("is-open");
      $(".select-trigger", shell).setAttribute("aria-expanded", String(open));
      $$(".custom-select").forEach((other) => {
        if (other !== shell) {
          other.classList.remove("is-open");
          $(".select-trigger", other)?.setAttribute("aria-expanded", "false");
        }
      });
    });

    $$(".select-option", shell).forEach((button) => {
      button.addEventListener("click", () => {
        select.value = button.dataset.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        syncCustomSelect(select);
        shell.classList.remove("is-open");
        $(".select-trigger", shell).setAttribute("aria-expanded", "false");
      });
    });

    select.addEventListener("change", () => syncCustomSelect(select));
  });
}

function renderSummary(selector) {
  const totals = calculateCartTotals(cart, discount);
  $(selector).innerHTML = `
    <div><dt>Wartość produktów</dt><dd>${money(totals.itemsValue)}</dd></div>
    <div><dt>Dostawa</dt><dd>${money(totals.delivery)}</dd></div>
    <div><dt>Rabat</dt><dd>-${money(totals.discountValue)}</dd></div>
    <div><dt>Razem</dt><dd>${money(totals.total)}</dd></div>
  `;
}

function renderCheckoutSummary() {
  $("#checkoutItems").innerHTML = cart.length
    ? cart
        .map((item) => `
          <article class="cart-item">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <h4>${item.name}</h4>
              <p>${item.option} x ${item.quantity}</p>
            </div>
            <strong>${money(item.price * item.quantity)}</strong>
          </article>
        `)
        .join("")
    : `<p class="empty-cart">Dodaj produkty, a pojawią się w checkout.</p>`;
  renderSummary("#checkoutSummary");
}

function handleCartStep(button) {
  const item = cart.find((entry) => entry.id === button.dataset.id && entry.option === button.dataset.option);
  if (!item) return;
  cart = updateQuantity(cart, item.id, item.option, item.quantity + Number(button.dataset.step));
  saveCart();
  renderCart();
}

function handleRemove(button) {
  cart = removeFromCart(cart, button.dataset.remove, button.dataset.option);
  saveCart();
  renderCart();
  showToast("Produkt usunięty z koszyka");
}

function handleDiscount() {
  const value = $("#discountCode").value;
  const nextDiscount = applyDiscountCode(value);
  const message = $("#discountMessage");

  if (!nextDiscount) {
    discount = null;
    message.textContent = "Nieprawidłowy kod rabatowy.";
    message.classList.add("is-error");
  } else {
    discount = nextDiscount;
    message.textContent = nextDiscount.message;
    message.classList.remove("is-error");
    showToast(nextDiscount.message);
  }

  saveCart();
  renderCart();
}

function openCart() {
  document.body.classList.add("cart-open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("cart-open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
}

function openCheckout() {
  if (!cart.length) {
    showToast("Dodaj coś do koszyka przed finalizacją.");
    return;
  }

  renderCheckoutSummary();
  closeCart();
  document.body.classList.add("checkout-open");
  $("#checkout").classList.add("is-open");
  $("#checkout").setAttribute("aria-hidden", "false");
}

function closeCheckout() {
  document.body.classList.remove("checkout-open");
  $("#checkout").classList.remove("is-open");
  $("#checkout").setAttribute("aria-hidden", "true");
}

function bumpCart() {
  const trigger = $(".cart-trigger");
  trigger.classList.remove("bump");
  requestAnimationFrame(() => trigger.classList.add("bump"));
}

function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function setMedia(card, index) {
  $$("img", card).forEach((image, imageIndex) => image.classList.toggle("is-active", imageIndex === index));
  $$(".media-dot", card).forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === index));
}

function bindProductMedia() {
  $$(".product-card").forEach((card) => {
    let interval = null;
    let index = 0;
    let cycling = false;
    const images = $$("img", card);
    const startCycle = () => {
      if (cycling) return;
      cycling = true;
      clearInterval(interval);
      index = (index + 1) % images.length;
      setMedia(card, index);
      interval = setInterval(() => {
        index = (index + 1) % images.length;
        setMedia(card, index);
      }, 750);
    };
    const stopCycle = () => {
      cycling = false;
      clearInterval(interval);
      index = 0;
      setMedia(card, index);
    };
    card.addEventListener("mouseenter", startCycle);
    card.addEventListener("pointerenter", startCycle);
    card.addEventListener("mouseleave", stopCycle);
    card.addEventListener("pointerleave", stopCycle);
    $$(".media-dot", card).forEach((dot) => {
      dot.addEventListener("click", () => {
        index = Number(dot.dataset.imageIndex);
        setMedia(card, index);
      });
    });
  });
}

function openQuickView(id) {
  const product = productById(id);
  const dialog = $("#quickView");
  $("#quickViewBody").innerHTML = `
    <div class="quick-body">
      <img src="${product.images[0]}" alt="${product.name}" />
      <div class="quick-copy">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <strong class="price">${money(product.price)}</strong>
        <p>Dostępne rozmiary: ${product.sizes.join(", ")}</p>
        ${product.colors ? `<p>Dostępne kolory: ${product.colors.join(", ")}</p>` : ""}
        <button class="button button-primary magnetic" type="button" data-quick-add="${product.id}">
          Dodaj pierwszy wariant
        </button>
      </div>
    </div>
  `;
  dialog.showModal();
  bindMagnetic();
}

function bindAccordion() {
  $("#faqList").addEventListener("click", (event) => {
    const button = event.target.closest(".accordion-button");
    if (!button) return;
    const item = button.closest(".accordion-item");
    const willOpen = !item.classList.contains("is-open");
    $$(".accordion-item").forEach((entry) => {
      entry.classList.remove("is-open");
      $(".accordion-button", entry).setAttribute("aria-expanded", "false");
    });
    item.classList.toggle("is-open", willOpen);
    button.setAttribute("aria-expanded", String(willOpen));
  });
}

function bindCounters() {
  const counters = $$("[data-count]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.done) return;
        entry.target.dataset.done = "true";
        const target = Number(entry.target.dataset.count);
        const suffix = entry.target.dataset.suffix || "";
        const start = performance.now();
        const duration = 1300;
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          entry.target.textContent = `${Math.round(target * eased).toLocaleString("pl-PL")}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    },
    { threshold: 0.45 },
  );
  counters.forEach((counter) => observer.observe(counter));
}

function bindReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  $$(".reveal").forEach((item) => observer.observe(item));
}

function bindActiveNav() {
  const links = $$(".nav a");
  const sections = links
    .map((link) => $(link.getAttribute("href")))
    .filter(Boolean);
  const setActive = (id) => {
    links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`));
  };
  const updateFromScroll = () => {
    const marker = 130;
    let current = sections[0]?.id;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= marker) {
        current = section.id;
      }
    });
    if (current) setActive(current);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        setActive(entry.target.id);
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );
  sections.forEach((section) => observer.observe(section));
  window.addEventListener("scroll", updateFromScroll, { passive: true });
  updateFromScroll();
}

function bindParallax() {
  const items = $$("[data-parallax]");
  let ticking = false;
  const update = () => {
    const scrollY = window.scrollY;
    items.forEach((item) => {
      const speed = Number(item.dataset.parallax);
      const y = scrollY * speed;
      item.style.transform = item.classList.contains("hero-media")
        ? `translate3d(0, ${y}px, 0) scale(1.06)`
        : `translate3d(0, ${y * -0.25}px, 0)`;
    });
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
    $("#topbar").classList.toggle("is-scrolled", window.scrollY > 20);
  });
  update();
}

function bindCursor() {
  const dot = $(".cursor-dot");
  const ring = $(".cursor-ring");
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let ringX = x;
  let ringY = y;
  window.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  });
  const animate = () => {
    ringX += (x - ringX) * 0.18;
    ringY += (y - ringY) * 0.18;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  };
  animate();
  document.addEventListener("pointerover", (event) => {
    if (event.target.closest("a, button, input, select, textarea")) ring.classList.add("is-hovering");
  });
  document.addEventListener("pointerout", (event) => {
    if (event.target.closest("a, button, input, select, textarea")) ring.classList.remove("is-hovering");
  });
}

function bindTilt() {
  $$(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -7}deg) rotateY(${x * 9}deg) translateY(-0.25rem)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function bindMagnetic() {
  $$(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.14}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

function bindForms() {
  $("#checkoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const message = $("#checkoutMessage");
    if (!cart.length) {
      message.textContent = "Dodaj produkt do koszyka przed finalizacją.";
      return;
    }
    message.textContent = "Zamówienie przyjęte. Potwierdzenie poleci na e-mail.";
    showToast("Zamówienie zapisane w demo sklepu SK8 STREET");
  });

  $("#contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    $("#contactMessage").textContent = "Wiadomość wysłana. Odezwamy się po sesji.";
    event.currentTarget.reset();
  });
}

function bindAdVideo() {
  const video = $("#adVideo");
  const button = $("[data-play-ad]");
  if (!video || !button) return;

  button.addEventListener("click", async () => {
    video.controls = true;
    video.muted = true;
    $("#ad").classList.add("is-playing");
    try {
      await video.play();
    } catch {
      showToast("Kliknij jeszcze raz na odtwarzaczu, żeby uruchomić film.");
    }
  });

  video.addEventListener("pause", () => {
    if (!video.ended) return;
    $("#ad").classList.remove("is-playing");
  });

  video.addEventListener("ended", () => {
    $("#ad").classList.remove("is-playing");
    video.controls = false;
    video.currentTime = 0;
  });
}

function bindMenu() {
  const toggle = $(".menu-toggle");
  const nav = $(".nav");
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function bindGlobalClicks() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) handleAddToCart(addButton);

    const quickButton = event.target.closest("[data-quick]");
    if (quickButton) openQuickView(quickButton.dataset.quick);

    const quickAddButton = event.target.closest("[data-quick-add]");
    if (quickAddButton) {
      const product = productById(quickAddButton.dataset.quickAdd);
      const option = product.colors ? `${product.sizes[0]} / ${product.colors[0]}` : product.sizes[0];
      cart = addToCart(cart, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        option,
      }, 1);
      saveCart();
      renderCart();
      bumpCart();
      showToast(`${product.name} dodano do koszyka`);
      $("#quickView").close();
    }

    const stepButton = event.target.closest("[data-step]");
    if (stepButton) handleCartStep(stepButton);

    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) handleRemove(removeButton);

    const swatchButton = event.target.closest(".swatch");
    if (swatchButton) {
      const card = swatchButton.closest(".product-card");
      const product = productById(card.dataset.productId);
      const colorSelect = $('[data-option="color"]', card);
      if (product?.colors && colorSelect) {
        colorSelect.value = product.colors[Number(swatchButton.dataset.colorIndex)];
        colorSelect.dispatchEvent(new Event("change", { bubbles: true }));
        $$(".swatch", card).forEach((swatch) => swatch.classList.toggle("is-active", swatch === swatchButton));
      }
    }

    if (event.target.closest("[data-open-cart]")) openCart();
    if (event.target.closest("[data-close-cart]")) closeCart();
    if (event.target.closest("[data-open-checkout]")) openCheckout();
    if (event.target.closest("[data-close-checkout]")) closeCheckout();
    if (event.target.closest("[data-close-quick]")) $("#quickView").close();
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".custom-select")) {
      $$(".custom-select.is-open").forEach((shell) => {
        shell.classList.remove("is-open");
        $(".select-trigger", shell)?.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCheckout();
      if ($("#cartDrawer").getAttribute("aria-hidden") === "false") closeCart();
      if ($("#quickView").open) $("#quickView").close();
    }
  });

  $("#applyDiscount").addEventListener("click", handleDiscount);
  $("#discountCode").addEventListener("keydown", (event) => {
    if (event.key === "Enter") handleDiscount();
  });
}

function init() {
  renderProducts();
  renderLookbook();
  renderReviews();
  renderFaq();
  renderCart();
  bindGlobalClicks();
  bindAccordion();
  bindCounters();
  bindReveal();
  bindActiveNav();
  bindParallax();
  bindCursor();
  bindForms();
  enhanceSelects();
  bindMenu();
  bindAdVideo();

  if (discount?.message) {
    $("#discountMessage").textContent = discount.message;
  }

  window.addEventListener("load", () => {
    setTimeout(() => document.body.classList.add("loaded"), 650);
  });
}

init();

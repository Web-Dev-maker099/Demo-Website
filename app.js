const products = [
  {
    id: "everyday-canvas-tote",
    name: "Everyday Canvas Tote",
    category: "Bags & accessories",
    price: 2450,
    description: "A sturdy, easy-to-carry tote for market mornings, books and everything in between.",
    image: "photo-1590874103328-eac38a683ce7",
    alt: "Neutral canvas tote bag with simple styling",
    details: ["Heavyweight cotton canvas", "Roomy open main compartment", "Comfortable shoulder-length handles", "Natural, unlined finish"]
  },
  {
    id: "classic-dial-watch",
    name: "Classic Dial Watch",
    category: "Accessories",
    price: 7850,
    description: "A clean-faced everyday watch with a quiet profile that works from weekday to weekend.",
    image: "photo-1523275335684-37898b6baf30",
    alt: "Minimal wristwatch with a light dial",
    details: ["Minimal analogue dial", "Adjustable everyday strap", "Lightweight, low-profile case", "Presented in a simple gift box"]
  },
  {
    id: "studio-wireless-headphones",
    name: "Studio Wireless Headphones",
    category: "Electronics",
    price: 11200,
    description: "Comfort-first over-ear headphones for your commute, your desk or an unhurried afternoon.",
    image: "photo-1505740420928-5e560c06d30e",
    alt: "Over-ear headphones on a warm neutral background",
    details: ["Over-ear padded cups", "Fold-flat headband design", "Wireless listening with wired option", "Soft-touch finish"]
  },
  {
    id: "weekend-carryall",
    name: "Weekend Carryall",
    category: "Bags & accessories",
    price: 6250,
    description: "A roomy, dependable bag designed for short trips and busy days out.",
    image: "photo-1553062407-98eeb64c6a62",
    alt: "Practical travel backpack ready for a weekend away",
    details: ["Durable woven outer fabric", "Multiple zip compartments", "Padded adjustable shoulder straps", "Fits everyday travel essentials"]
  },
  {
    id: "everyday-sneakers",
    name: "Everyday Sneakers",
    category: "Fashion",
    price: 8950,
    description: "A versatile low-top with a cushioned sole and an easy-to-style everyday shape.",
    image: "photo-1542291026-7eec264c27ff",
    alt: "Bright red low-top sneaker photographed from above",
    details: ["Low-profile lace-up design", "Cushioned insole", "Textured rubber outsole", "Made for everyday casual wear"]
  },
  {
    id: "weekender-sunglasses",
    name: "Weekender Sunglasses",
    category: "Fashion",
    price: 3900,
    description: "An easy, classic frame with a comfortable fit for bright days and slow weekends.",
    image: "photo-1511499767150-a48a237f0083",
    alt: "Classic sunglasses in a sunlit outdoor setting",
    details: ["Classic rounded frame", "Lightweight construction", "Tinted lenses", "Protective storage pouch included"]
  },
  {
    id: "compact-digital-camera",
    name: "Compact Digital Camera",
    category: "Electronics",
    price: 18900,
    description: "A pocketable camera for everyday snapshots, travel notes and small adventures.",
    image: "photo-1516035069371-29a1b244cc32",
    alt: "Compact camera with lens in a studio setup",
    details: ["Compact point-and-shoot format", "Built-in flash", "Simple, intuitive controls", "Wrist strap attachment"]
  },
  {
    id: "tabletop-bluetooth-speaker",
    name: "Tabletop Bluetooth Speaker",
    category: "Electronics",
    price: 6800,
    description: "A neat little speaker with a considered shape for your shelf, kitchen or bedside table.",
    image: "photo-1608043152269-423dbba4e7e1",
    alt: "Compact home audio speaker on a tabletop",
    details: ["Wireless Bluetooth connection", "Compact shelf-friendly footprint", "Simple tactile controls", "Rechargeable battery"]
  },
  {
    id: "ceramic-coffee-set",
    name: "Ceramic Coffee Set",
    category: "Home & living",
    price: 4200,
    description: "Two softly finished ceramic cups for the first coffee and the one after lunch.",
    image: "photo-1514228742587-6b1558fcca3d",
    alt: "Handmade-style ceramic coffee cups on a table",
    details: ["Set of two matching cups", "Glazed stoneware ceramic", "Comfortable curved handles", "Each piece has a subtly individual finish"]
  },
  {
    id: "soft-knit-throw",
    name: "Soft Knit Throw",
    category: "Home & living",
    price: 7400,
    description: "A generously sized, textured layer for a sofa, reading chair or cool evening.",
    image: "photo-1600210492486-724fe5c67fb0",
    alt: "Soft neutral throw styled across a living room",
    details: ["Soft textured knit", "Generous sofa-sized dimensions", "Subtle woven edge detail", "Cool machine wash"]
  },
  {
    id: "daily-journal-set",
    name: "Daily Journal Set",
    category: "Stationery",
    price: 1850,
    description: "A simple lined notebook and pen set for lists, plans and half-formed ideas.",
    image: "photo-1455390582262-044cdead277a",
    alt: "Open notebook and pen on a tidy desk",
    details: ["Lined, lay-flat notebook", "Smooth-writing black ink pen", "Compact bag-friendly format", "Uncoated paper cover"]
  },
  {
    id: "woven-market-basket",
    name: "Woven Market Basket",
    category: "Home & living",
    price: 3100,
    description: "A lightweight woven basket for market produce, picnic bits or everyday storage.",
    image: "photo-1455669175216-9017c9b02fc6",
    alt: "Traditional woven market baskets",
    details: ["Handwoven natural-look material", "Open top for easy access", "Two integrated carry handles", "Lightweight and versatile"]
  }
];

const categories = [
  { name: "Home & living", image: "photo-1600210492486-724fe5c67fb0", alt: "Quiet neutral living room with thoughtful details" },
  { name: "Electronics", image: "photo-1505740420928-5e560c06d30e", alt: "Headphones and personal audio" },
  { name: "Fashion", image: "photo-1542291026-7eec264c27ff", alt: "Everyday sneaker in a bright, simple composition" },
  { name: "Bags & accessories", image: "photo-1553062407-98eeb64c6a62", alt: "Everyday travel bag" },
  { name: "Accessories", image: "photo-1523275335684-37898b6baf30", alt: "A classic wristwatch" },
  { name: "Stationery", image: "photo-1455390582262-044cdead277a", alt: "Notebook and pen on a desk" }
];

const imageUrl = (photo, width = 720) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=82`;
const money = (price) => `Rs. ${price.toLocaleString("en-PK")}`;

function renderHeader() {
  const activePage = document.body.dataset.page;
  const links = [
    ["Home", "index.html", "home"],
    ["Shop", "shop.html", "shop"],
    ["Categories", "categories.html", "categories"],
    ["About", "about.html", "about"],
    ["Contact", "contact.html", "contact"]
  ];
  document.getElementById("site-header").innerHTML = `
    <div class="announcement">A considered collection for everyday living <span aria-hidden="true">&nbsp; · &nbsp;</span> Demo store — all items are out of stock</div>
    <header class="site-header">
      <div class="header-main">
        <a class="brand" href="index.html" aria-label="BDS Sellers home"><span class="brand-name">BDS Sellers</span><span class="brand-tag">Thoughtful finds, everyday</span></a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
        </button>
        <nav class="main-nav" id="main-nav" aria-label="Main navigation">
          ${links.map(([label, href, page]) => `<a href="${href}" ${activePage === page ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
        </nav>
      </div>
    </header>`;

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !expanded);
  });
}

function renderFooter() {
  document.getElementById("site-footer").innerHTML = `
    <footer class="site-footer">
      <div class="footer-main">
        <div class="footer-brand">
          <a class="brand" href="index.html"><span class="brand-name">BDS Sellers</span><span class="brand-tag">Thoughtful finds, everyday</span></a>
          <p class="footer-about">A small collection of useful things, chosen with care. Based in Pakistan.</p>
        </div>
        <div class="footer-column"><h2>Explore</h2><a href="shop.html">Shop all</a><a href="categories.html">Categories</a><a href="about.html">About us</a></div>
        <div class="footer-column"><h2>Need a hand?</h2><a href="contact.html">Contact us</a><a href="faqs.html">FAQs</a><a href="mailto:hello@bdssellers.com">hello@bdssellers.com</a></div>
        <div class="footer-column"><h2>The details</h2><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms &amp; conditions</a><a href="returns.html">Returns &amp; refunds</a></div>
      </div>
      <div class="footer-bottom"><p>© ${new Date().getFullYear()} BDS Sellers. Demo website.</p><p>No orders or payments are processed on this site.</p></div>
    </footer>`;
}

function productCard(product) {
  const href = `product.html?id=${encodeURIComponent(product.id)}`;
  return `<article class="product-card">
    <a class="product-image-link" href="${href}" aria-label="View ${product.name}">
      <img src="${imageUrl(product.image)}" alt="${product.alt}" loading="lazy">
      <span class="stock-badge">OUT OF STOCK</span>
    </a>
    <div class="product-meta"><span>${product.category}</span></div>
    <h3 class="product-name"><a href="${href}">${product.name}</a></h3>
    <p class="product-price">${money(product.price)}</p>
    <p class="product-description">${product.description}</p>
    <div class="product-card-footer"><span class="out-label">OUT OF STOCK</span><a class="view-link" href="${href}">View details →</a></div>
  </article>`;
}

function categoryCard(category, includeCount = true) {
  const count = products.filter(product => product.category === category.name).length;
  return `<a class="category-card" href="categories.html?category=${encodeURIComponent(category.name)}">
    <img src="${imageUrl(category.image, 900)}" alt="${category.alt}" loading="lazy">
    <span class="category-card-label"><strong>${category.name}</strong>${includeCount ? `<span>${count} ${count === 1 ? "item" : "items"}</span>` : "<span>Explore →</span>"}</span>
  </a>`;
}

function renderHome() {
  document.getElementById("home-categories").innerHTML = categories.slice(0, 4).map(category => categoryCard(category)).join("");
  document.getElementById("featured-products").innerHTML = products.slice(0, 4).map(productCard).join("");
}

function renderShop() {
  const grid = document.getElementById("shop-products");
  const search = document.getElementById("shop-search");
  const filter = document.getElementById("category-filter");
  const count = document.getElementById("result-count");
  const empty = document.getElementById("shop-empty");
  categories
    .map(category => category.name)
    .filter(name => products.some(product => product.category === name))
    .forEach(name => filter.add(new Option(name, name)));

  const initialCategory = new URLSearchParams(location.search).get("category");
  if ([...filter.options].some(option => option.value === initialCategory)) filter.value = initialCategory;
  search.value = new URLSearchParams(location.search).get("q") || "";

  function update() {
    const query = search.value.trim().toLocaleLowerCase();
    const selected = filter.value;
    const matches = products.filter(product => {
      const searchable = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase();
      return (!query || searchable.includes(query)) && (!selected || product.category === selected);
    });
    grid.innerHTML = matches.map(productCard).join("");
    count.textContent = `${matches.length} ${matches.length === 1 ? "product" : "products"}`;
    empty.hidden = matches.length > 0;
    grid.hidden = matches.length === 0;
  }
  search.addEventListener("input", update);
  filter.addEventListener("change", update);
  update();
}

function renderProduct() {
  const id = new URLSearchParams(location.search).get("id");
  const product = products.find(item => item.id === id);
  const root = document.getElementById("product-detail");
  if (!product) {
    document.getElementById("product-breadcrumb").textContent = "Not found";
    root.innerHTML = `<div class="empty-state"><h1>We couldn’t find that item.</h1><p>It may have moved. Browse the full collection to see what’s here.</p><a class="button button-dark" href="shop.html">Browse the collection <span aria-hidden="true">→</span></a></div>`;
    return;
  }
  document.title = `${product.name} | BDS Sellers`;
  document.getElementById("product-breadcrumb").textContent = product.name;
  root.innerHTML = `
    <div class="detail-image"><img src="${imageUrl(product.image, 1000)}" alt="${product.alt}"><span class="stock-badge">OUT OF STOCK</span></div>
    <div class="detail-copy">
      <p class="detail-category">${product.category}</p>
      <h1>${product.name}</h1>
      <p class="detail-price">${money(product.price)}</p>
      <span class="detail-stock">OUT OF STOCK</span>
      <p class="detail-description">${product.description}</p>
      <hr class="detail-divider">
      <h2>Product details</h2>
      <ul class="detail-list">${product.details.map(detail => `<li>${detail}</li>`).join("")}</ul>
      <div class="unavailable-box"><p>Currently unavailable — All products are out of stock.</p><button type="button" disabled aria-disabled="true">Currently unavailable</button></div>
    </div>`;
}

function renderCategories() {
  const categoryGrid = document.getElementById("all-categories");
  const productGrid = document.getElementById("category-products");
  const pills = document.getElementById("category-pills");
  const selected = new URLSearchParams(location.search).get("category") || "";
  categoryGrid.innerHTML = categories.map(category => categoryCard(category, false)).join("");

  function update(category) {
    const matches = products.filter(product => !category || product.category === category);
    productGrid.innerHTML = matches.map(productCard).join("");
    pills.innerHTML = `<a class="category-pill ${!category ? "active" : ""}" href="categories.html">All products</a>` +
      categories.filter(item => products.some(product => product.category === item.name)).map(item =>
        `<a class="category-pill ${category === item.name ? "active" : ""}" href="categories.html?category=${encodeURIComponent(item.name)}">${item.name}</a>`
      ).join("");
  }
  update(categories.some(item => item.name === selected) ? selected : "");
}

function renderContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const fields = [
    { name: "name", error: "name-error", message: "Please enter your name (at least 2 characters)." },
    { name: "email", error: "email-error", message: "Please enter a valid email address." },
    { name: "subject", error: "subject-error", message: "Please add a subject." },
    { name: "message", error: "message-error", message: "Please enter a message (at least 10 characters)." }
  ];
  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    fields.forEach(field => {
      const input = form.elements[field.name];
      const error = document.getElementById(field.error);
      const fieldValid = input.checkValidity() && input.value.trim().length >= (field.name === "name" ? 2 : field.name === "message" ? 10 : 1);
      error.textContent = fieldValid ? "" : field.message;
      input.setAttribute("aria-invalid", String(!fieldValid));
      valid = valid && fieldValid;
    });
    if (valid) {
      status.textContent = "Thanks — this demo form is validated, but messages are not sent or stored.";
      status.classList.add("form-status-success");
    } else {
      status.textContent = "Please check the highlighted fields and try again.";
      status.classList.remove("form-status-success");
      form.querySelector('[aria-invalid="true"]').focus();
    }
  });
}

renderHeader();
renderFooter();
const page = document.body.dataset.page;
if (page === "home") renderHome();
if (page === "shop") renderShop();
if (page === "product") renderProduct();
if (page === "categories") renderCategories();
if (page === "contact") renderContactForm();

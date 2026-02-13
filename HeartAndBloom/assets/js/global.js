/* Global Scripts - Heart & Bloom (scaled) */

document.addEventListener('DOMContentLoaded', () => {
  initDrawer();
  initAccordions();
  initStickyATC();
  initWhatsApp();
  initSearch();
  initCartLogic();
  initQuantity();
});

/* --- SEARCH INDEX --- */
const productsIndex = [
  { url: "product-0-1.html", title: "0–1 Years Development Kit", keywords: "baby, infant, newborn, 0-1" },
  { url: "product-1-2.html", title: "1–2 Years Development Kit", keywords: "toddler, walking, 1-2" },
  { url: "product-2-3.html", title: "2–3 Years Development Kit", keywords: "terrible twos, potty, 2-3" },
  { url: "product-3-4.html", title: "3–4 Years Development Kit", keywords: "preschool, 3-4" },
  { url: "product-4-5.html", title: "4–5 Years Development Kit", keywords: "pre-k, 4-5" },
  { url: "product-5-6.html", title: "5–6 Years Development Kit", keywords: "kindergarten, 5-6" },
  { url: "product-6-7.html", title: "6–7 Years Development Kit", keywords: "school, 6-7" },
  { url: "product-7-8.html", title: "7–8 Years Development Kit", keywords: "7-8" },
  { url: "product-8-9.html", title: "8–9 Years Development Kit", keywords: "8-9" },
  { url: "product-9-10.html", title: "9–10 Years Development Kit", keywords: "pre-teen, 9-10" },
];

/* --- 1. CART DRAWER SYSTEM --- */
function initDrawer() {
  // Inject Drawer HTML
  const drawerHTML = `
      <div class="cart-drawer-overlay" id="drawer-overlay"></div>
      <div class="cart-drawer" id="cart-drawer">
        <div class="drawer-header">
          <h3>Your Cart</h3>
          <button id="drawer-close" style="font-size: 2.4rem;">&times;</button>
        </div>
        <div class="drawer-body" id="drawer-items">
          <!-- Items Injected Here -->
          <div style="text-align:center; padding: 4rem; color: #777;">Your cart is empty</div>
        </div>
        <div class="drawer-footer">
          <div style="display:flex; justify-content:space-between; margin-bottom: 1.5rem; font-weight:700; font-size: 1.8rem;">
             <span>Total</span>
             <span id="drawer-total">₹0</span>
          </div>
          <button class="btn btn-primary" style="width:100%">Checkout</button>
        </div>
      </div>
    `;
  document.body.insertAdjacentHTML('beforeend', drawerHTML);

  // Bind Events
  const cartBtns = document.querySelectorAll('a[aria-label="Cart"]');
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const closeBtn = document.getElementById('drawer-close');

  function openDrawer(e) {
    if (e) e.preventDefault();
    drawer.classList.add('open');
    overlay.classList.add('open');
    renderCart(); // Refresh items
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
  }

  cartBtns.forEach(btn => btn.addEventListener('click', openDrawer));
  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  // Expose global
  window.cartDrawer = { open: openDrawer, close: closeDrawer };
}

/* --- 2. CART STATE LOGIC --- */
function initCartLogic() {
  updateCartBadge();

  // Bind Add to Cart
  const atcButtons = document.querySelectorAll('.btn-atc');
  atcButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const qtyInput = document.getElementById('quantity');
      const qty = qtyInput ? parseInt(qtyInput.value) : 1;

      // Dynamic Item Data from Page Title
      const pageTitle = document.querySelector('h1').textContent;

      addToCart({
        id: pageTitle, // Use title as ID for simplicity
        title: pageTitle,
        price: 5500,
        image: 'assets/images/product_box.png',
        qty: qty
      });
    });
  });
}

function addToCart(item) {
  // Get existing
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');

  // Check duplication
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push(item);
  }

  localStorage.setItem('cart', JSON.stringify(cart));

  updateCartBadge();
  window.cartDrawer.open(); // Auto open drawer on add
}

function renderCart() {
  const container = document.getElementById('drawer-items');
  const totalEl = document.getElementById('drawer-total');
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');

  if (cart.length === 0) {
    container.innerHTML = '<div style="text-align:center; padding: 4rem; color: #777;">Your cart is empty. <br><br> <a href="collection.html" style="text-decoration:underline;">Continue Shopping</a></div>';
    totalEl.textContent = '₹0';
    return;
  }

  let html = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    html += `
        <div class="cart-item">
          <img src="${item.image}" class="cart-item-img" alt="${item.title}">
          <div style="flex:1;">
             <div style="font-weight:600; margin-bottom: 0.5rem; font-size: 1.4rem;">${item.title}</div>
             <div style="color:#777; font-size:1.4rem;">₹${item.price.toLocaleString()} x ${item.qty}</div>
             <div style="margin-top: 0.5rem;">
                <button onclick="removeFromCart(${index})" style="color:red; font-size:1.2rem; text-decoration:underline;">Remove</button>
             </div>
          </div>
        </div>
      `;
  });

  container.innerHTML = html;
  totalEl.textContent = '₹' + total.toLocaleString();
}

// Global scope for HTML access
window.removeFromCart = function (index) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartBadge();
}

function updateCartBadge() {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  document.querySelectorAll('.cart-count-bubble').forEach(badge => {
    if (count > 0) {
      badge.textContent = count;
      badge.classList.add('active');
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  });
}

/* --- 3. HELPERS --- */
function initQuantity() {
  const qtyInput = document.getElementById('quantity');
  if (!qtyInput) return;

  document.getElementById('qty-minus').addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    if (val > 1) qtyInput.value = val - 1;
  });

  document.getElementById('qty-plus').addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    qtyInput.value = val + 1;
  });
}

function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      header.nextElementSibling.classList.toggle('open');
      const icon = header.querySelector('.icon-plus');
      if (icon) icon.textContent = icon.textContent === '+' ? '-' : '+';
    });
  });
}

function initStickyATC() {
  const stickyBar = document.getElementById('sticky-atc-bar');
  const mainATC = document.querySelector('.btn-atc');
  if (!stickyBar || !mainATC) return;

  // Bind Sticky Button
  stickyBar.querySelector('button').addEventListener('click', () => {
    const qty = 1;
    const pageTitle = document.querySelector('h1').textContent;

    addToCart({
      id: pageTitle,
      title: pageTitle,
      price: 5500,
      image: 'assets/images/product_box.png',
      qty: qty
    });
  });

  const observer = new IntersectionObserver(e => {
    e[0].isIntersecting ? stickyBar.classList.remove('visible') : stickyBar.classList.add('visible');
  }, { threshold: 0 });
  observer.observe(mainATC);
}

function initSearch() {
  // 1. Inject HTML
  const overlay = document.createElement('div');
  overlay.className = 'search-overlay';
  overlay.innerHTML = `
      <div class="search-bar-container" style="flex-direction: column;">
        <div style="display:flex; width:100%; gap:1rem;">
             <input type="text" class="search-input" id="search-input-field" placeholder="Search for kits (e.g., '3-4 years')...">
             <button class="btn btn-primary" id="search-close" style="white-space:nowrap;">Close</button>
        </div>
        <div id="search-results" style="width:100%; max-height: 300px; overflow-y:auto; margin-top: 2rem; display:none;">
           <!-- Results -->
        </div>
      </div>
    `;
  document.body.appendChild(overlay);

  // 2. Event Listeners
  const searchTriggers = document.querySelectorAll('a[aria-label="Search"]');
  const input = document.getElementById('search-input-field');
  const resultsContainer = document.getElementById('search-results');

  searchTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      overlay.classList.add('active');
      input.focus();
    });
  });

  document.getElementById('search-close').addEventListener('click', () => {
    overlay.classList.remove('active');
  });

  // 3. Search Logic
  input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (query.length < 2) {
      resultsContainer.style.display = 'none';
      return;
    }

    const matches = productsIndex.filter(p =>
      p.title.toLowerCase().includes(query) || p.keywords.includes(query)
    );

    if (matches.length > 0) {
      resultsContainer.style.display = 'block';
      resultsContainer.innerHTML = matches.map(p => `
                <a href="${p.url}" style="display:flex; align-items:center; gap:1rem; padding: 1rem; border-bottom:1px solid #eee; transition: background 0.2s;">
                    <span style="font-size:2rem;">📦</span>
                    <div>
                        <div style="font-weight:600; font-size:1.6rem;">${p.title}</div>
                        <div style="color:#777;">View Kit &rarr;</div>
                    </div>
                </a>
            `).join('');
    } else {
      resultsContainer.style.display = 'block';
      resultsContainer.innerHTML = '<div style="padding:1rem; color:#777;">No kits found. Try "3-4 years".</div>';
    }
  });
}

function initWhatsApp() {
  if (document.querySelector('.whatsapp-float')) return;
  const waBtn = document.createElement('a');
  waBtn.href = "https://wa.me/919999999999";
  waBtn.target = "_blank";
  waBtn.className = "whatsapp-float";
  waBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>';
  document.body.appendChild(waBtn);
}

/* ==========================================================================
   ALSHAL (الشال) - Application Controller & Router Engine
   Manages SPA Navigation, Live Filters, Modals & Cart Integration
   ========================================================================== */

import { PRODUCTS_DATA, CATEGORIES_DATA } from './data.js';
import { store } from './state.js';
import { 
  createProductCard, 
  createCategoryCard, 
  renderShopView, 
  renderProductDetailView,
  updateCartDrawerUI, 
  updateWishlistBadgeUI,
  formatPrice 
} from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  renderHomepageSections();
  setupRouter();
  setupGlobalEventListeners();

  // Subscribe state store updates to re-render views & cart UI
  store.subscribe(() => {
    renderCurrentView();
    updateCartDrawerUI();
    updateWishlistBadgeUI();
  });

  // Initial State & Route Handling
  handleHashRoute();
  updateCartDrawerUI();
  updateWishlistBadgeUI();

  setupScrollNavbar();
  setupScrollReveals();
}

/* Homepage Renders */
function renderHomepageSections() {
  const categoriesContainer = document.getElementById('category-grid-container');
  if (categoriesContainer) {
    categoriesContainer.innerHTML = CATEGORIES_DATA.map(createCategoryCard).join('');
  }

  const featuredContainer = document.getElementById('featured-products-grid');
  if (featuredContainer) {
    featuredContainer.innerHTML = PRODUCTS_DATA.filter(p => p.featured).slice(0, 4).map(createProductCard).join('');
  }

  const bestSellersContainer = document.getElementById('bestsellers-products-grid');
  if (bestSellersContainer) {
    bestSellersContainer.innerHTML = PRODUCTS_DATA.filter(p => p.bestSeller).slice(0, 6).map(createProductCard).join('');
  }
}

/* View Router Engine */
function setupRouter() {
  window.addEventListener('hashchange', handleHashRoute);
}

function handleHashRoute() {
  const hash = window.location.hash;

  if (hash.startsWith('#product/')) {
    const productId = hash.replace('#product/', '');
    store.setView('product-detail', productId);
  } else if (hash.startsWith('#category/')) {
    const catId = hash.replace('#category/', '');
    store.filters.category = catId;
    store.setView('shop', catId);
  } else if (hash === '#shop') {
    store.setView('shop', store.filters.category || 'all');
  } else if (hash === '#categories') {
    store.setView('home');
    setTimeout(() => {
      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  } else {
    store.setView('home');
  }
}

function renderCurrentView() {
  const viewHome = document.getElementById('view-home');
  const viewShop = document.getElementById('view-shop');
  const viewDetail = document.getElementById('view-product-detail');

  if (store.currentView === 'home') {
    if (viewHome) viewHome.style.display = 'block';
    if (viewShop) viewShop.style.display = 'none';
    if (viewDetail) viewDetail.style.display = 'none';
    renderHomepageSections();
  } else if (store.currentView === 'shop') {
    if (viewHome) viewHome.style.display = 'none';
    if (viewShop) viewShop.style.display = 'block';
    if (viewDetail) viewDetail.style.display = 'none';
    renderShopView();
    bindShopListeners();
  } else if (store.currentView === 'product-detail') {
    if (viewHome) viewHome.style.display = 'none';
    if (viewShop) viewShop.style.display = 'none';
    if (viewDetail) viewDetail.style.display = 'block';
    const product = PRODUCTS_DATA.find(p => p.id === store.selectedProductId) || PRODUCTS_DATA[0];
    renderProductDetailView(product);
  }

  updateActiveNavLink();
  setupScrollReveals();
}

function updateActiveNavLink() {
  const links = document.querySelectorAll('.nav-link');
  const cat = store.filters.category || 'all';
  const view = store.currentView;
  const hash = window.location.hash;

  links.forEach(link => {
    const action = link.dataset.action;
    const linkCat = link.dataset.category;

    if (view === 'home' && hash === '#categories' && action === 'navigate-collections') {
      link.classList.add('active');
    } else if (view === 'home' && (!hash || hash === '#' || hash === '#home') && action === 'navigate-home') {
      link.classList.add('active');
    } else if (view === 'shop' && linkCat === cat) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* Shop View Specific Listeners */
function bindShopListeners() {
  const searchInput = document.getElementById('shop-search-input');
  searchInput?.addEventListener('input', (e) => {
    store.setFilter('searchQuery', e.target.value);
  });

  const priceSlider = document.getElementById('price-slider-input');
  priceSlider?.addEventListener('input', (e) => {
    store.setFilter('maxPrice', parseInt(e.target.value));
  });

  const sortSelect = document.getElementById('shop-sort-select');
  sortSelect?.addEventListener('change', (e) => {
    store.setFilter('sortBy', e.target.value);
  });

  document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
    store.resetFilters();
  });

  document.getElementById('empty-reset-filters-btn')?.addEventListener('click', () => {
    store.resetFilters();
  });
}

/* Global Delegated Event Listeners */
function setupGlobalEventListeners() {
  // Mobile Nav Drawer Toggle
  const mobileToggleBtn = document.getElementById('mobile-menu-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('mobile-drawer-close-btn');

  function closeMobileNav() {
    mobileDrawer?.classList.remove('open');
    drawerBackdrop?.classList.remove('open');
    document.body.style.overflow = '';
  }

  mobileToggleBtn?.addEventListener('click', () => {
    mobileDrawer?.classList.add('open');
    drawerBackdrop?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  drawerCloseBtn?.addEventListener('click', closeMobileNav);
  drawerBackdrop?.addEventListener('click', closeMobileNav);

  // Cart Drawer Toggle
  const cartTriggerBtns = document.querySelectorAll('.cart-trigger-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartCloseBtn = document.getElementById('cart-close-btn');

  cartTriggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cartDrawer?.classList.add('open');
      drawerBackdrop?.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  cartCloseBtn?.addEventListener('click', () => {
    cartDrawer?.classList.remove('open');
    drawerBackdrop?.classList.remove('open');
    document.body.style.overflow = '';
  });

  // Cart Drawer Action Delegation
  cartDrawer?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;
    const size = btn.dataset.size;

    if (action === 'increase-qty') {
      store.updateCartQty(id, size, 1);
    } else if (action === 'decrease-qty') {
      store.updateCartQty(id, size, -1);
    } else if (action === 'remove-item') {
      store.removeFromCart(id, size);
    }
  });

  // Global Action Delegation
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;

    const action = el.dataset.action;
    const id = el.dataset.id;

    if (action === 'navigate-home') {
      e.preventDefault();
      closeMobileNav();
      store.filters.category = 'all';
      window.location.hash = '';
    } else if (action === 'navigate-collections') {
      e.preventDefault();
      closeMobileNav();
      window.location.hash = '#categories';
    } else if (action === 'filter-category') {
      e.preventDefault();
      closeMobileNav();
      const cat = el.dataset.category || 'all';
      store.filters.category = cat;
      window.location.hash = `#category/${cat}`;
    } else if (action === 'open-detail') {
      e.preventDefault();
      if (id) window.location.hash = `#product/${id}`;
    } else if (action === 'set-category-filter') {
      store.setFilter('category', id);
    } else if (action === 'toggle-color-filter') {
      const color = el.dataset.color;
      const currentColors = [...store.filters.selectedColors];
      const idx = currentColors.indexOf(color);
      if (idx > -1) currentColors.splice(idx, 1);
      else currentColors.push(color);
      store.setFilter('selectedColors', currentColors);
    } else if (action === 'toggle-size-filter') {
      const size = el.dataset.size;
      const currentSizes = [...store.filters.selectedSizes];
      const idx = currentSizes.indexOf(size);
      if (idx > -1) currentSizes.splice(idx, 1);
      else currentSizes.push(size);
      store.setFilter('selectedSizes', currentSizes);
    } else if (action === 'addcart') {
      const product = PRODUCTS_DATA.find(p => p.id === id);
      if (product) {
        store.addToCart(product, product.sizes?.[0] || '42', 1);
      }
    } else if (action === 'wishlist') {
      const product = PRODUCTS_DATA.find(p => p.id === id);
      if (product) {
        store.toggleWishlist(product);
      }
    } else if (action === 'quickview') {
      const product = PRODUCTS_DATA.find(p => p.id === id);
      if (product) {
        openQuickViewModal(product);
      }
    }
  });

  // Quick View Modal Backdrop Close
  const quickViewModal = document.getElementById('quickview-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  modalCloseBtn?.addEventListener('click', () => {
    quickViewModal?.classList.remove('open');
  });

  quickViewModal?.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
      quickViewModal.classList.remove('open');
    }
  });

  // Newsletter Submit
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    if (input && input.value) {
      store.showToast('شكراً لاشتراكك! كود الخصم وصلك على إيميلك 🎁');
      input.value = '';
    }
  });
}

/* Quick View Modal Handler */
function openQuickViewModal(product) {
  const modal = document.getElementById('quickview-modal');
  const body = document.getElementById('modal-quickview-content');
  if (!modal || !body) return;

  let selectedSize = product.sizes?.[0] || '42';
  let quantity = 1;

  const mainImg = (product.images && product.images.length > 0) ? product.images[0] : (product.image || '');

  body.innerHTML = `
    <div class="quickview-grid">
      <div class="quickview-image-box">
        <img src="${mainImg}" alt="${product.name}">
      </div>
      <div class="quickview-info">
        <span class="badge badge-gold" style="align-self: flex-start;">${product.categoryAr || 'المنتجات'}</span>
        <h2 style="font-size: 1.8rem; font-weight: 900; color: var(--color-primary);">${product.name}</h2>
        <p style="font-size: 0.95rem; color: var(--color-text-muted); line-height: 1.6;">${product.description}</p>
        
        <div style="font-family: var(--font-latin); font-size: 1.6rem; font-weight: 800; color: var(--color-primary)">
          ${formatPrice(product.price)} <span style="font-family: var(--font-arabic-body); font-size: 1rem;">ج.م</span>
        </div>

        ${product.type === 'footwear' && product.sizes && product.sizes.length > 0 ? `
          <div>
            <label style="font-weight: 700; font-size: 0.9rem; display: block; margin-bottom: 6px;">اختر المقاس:</label>
            <div class="size-picker-options">
              ${product.sizes.map(size => `
                <button class="size-btn ${size === selectedSize ? 'active' : ''}" data-modal-size="${size}">${size}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div style="display: flex; gap: 16px; align-items: center; margin-top: 16px;">
          <div class="cart-quantity-controls" style="padding: 8px 16px; border: 1px solid var(--color-border); border-radius: var(--radius-sm)">
            <button class="qty-btn" id="modal-qty-dec">-</button>
            <span id="modal-qty-val" style="font-family: var(--font-latin); font-weight: 700;">1</span>
            <button class="qty-btn" id="modal-qty-inc">+</button>
          </div>

          <button class="btn btn-primary" id="modal-addcart-btn" style="flex: 1;">
            أضف لشنطة التسوق
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');

  const sizeBtns = body.querySelectorAll('[data-modal-size]');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.modalSize;
    });
  });

  const qtyVal = body.querySelector('#modal-qty-val');
  body.querySelector('#modal-qty-dec')?.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      if (qtyVal) qtyVal.textContent = quantity;
    }
  });

  body.querySelector('#modal-qty-inc')?.addEventListener('click', () => {
    quantity++;
    if (qtyVal) qtyVal.textContent = quantity;
  });

  body.querySelector('#modal-addcart-btn')?.addEventListener('click', () => {
    store.addToCart(product, selectedSize, quantity);
    modal.classList.remove('open');
  });
}

function setupScrollNavbar() {
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });
}

function setupScrollReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

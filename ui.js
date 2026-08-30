/* ==========================================================================
   ALSHAL (الشال) - UI Renderer Engine (Phase 2)
   Generates Shop Page View, Product Details View, Filters & Related Products
   ========================================================================== */

import { CATEGORIES_LIST, PRODUCTS_DATA } from './data.js';
import { store } from './state.js';

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US').format(price);
}

export function createProductCard(product) {
  const isWishlisted = store.isInWishlist(product.id);
  const mainImage = (product.images && product.images.length > 0) ? product.images[0] : (product.image || '');
  
  return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image-box" data-action="open-detail" data-id="${product.id}">
        <img src="${mainImage}" alt="${product.name}" class="product-img" loading="lazy">
        
        <div class="product-badges">
          ${product.badge ? `<span class="badge badge-gold">${product.badge}</span>` : ''}
          ${product.oldPrice ? `<span class="badge badge-sale">خصم ${product.discount || 15}%</span>` : ''}
        </div>

        <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" 
                data-action="wishlist" 
                data-id="${product.id}" 
                title="إضافة للمفضلة">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? '#D93838' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        <div class="product-actions-overlay">
          <button class="action-quickview-btn" data-action="quickview" data-id="${product.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            نظرة سريعة
          </button>
          <button class="action-addcart-btn" data-action="addcart" data-id="${product.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            أضف للسلة
          </button>
        </div>
      </div>

      <div class="product-details">
        <span class="product-category">${product.categoryAr || 'الأحذية والشنط'}</span>
        <h3 class="product-title" data-action="open-detail" data-id="${product.id}">${product.name}</h3>
        
        <div class="product-rating">
          ★ ${product.rating || '4.9'}
          <span>(${product.reviews || 34})</span>
        </div>

        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(product.price)}
            <span class="product-price-currency">ج.م</span>
          </div>
          ${product.oldPrice ? `
            <span style="text-decoration: line-through; color: #999; font-size: 0.85rem; font-family: var(--font-latin)">
              ${formatPrice(product.oldPrice)}
            </span>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

export function createCategoryCard(category) {
  return `
    <a href="#shop" class="category-card" data-action="filter-category" data-category="${category.id}">
      <img src="${category.image}" alt="${category.title}" class="category-img" loading="lazy">
      <div class="category-overlay"></div>
      <div class="category-content">
        <span class="badge badge-gold" style="margin-bottom: 8px;">${category.badge}</span>
        <h3 class="category-title">${category.title}</h3>
        <p class="category-subtitle">${category.subtitle}</p>
        <span class="category-arrow">
          تسوق الآن
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </span>
      </div>
    </a>
  `;
}

/* Shop Page Render */
export function renderShopView() {
  const container = document.getElementById('view-shop');
  if (!container) return;

  const filteredProducts = store.getFilteredProducts();
  const currentCatObj = CATEGORIES_LIST.find(c => c.id === store.filters.category) || CATEGORIES_LIST[0];

  container.innerHTML = `
    <div class="container" style="padding-top: 40px; padding-bottom: 80px;">
      
      <!-- Breadcrumb Bar -->
      <div class="breadcrumb-bar">
        <a href="#" data-action="navigate-home">الرئيسية</a>
        <span>/</span>
        <a href="#shop" data-action="filter-category" data-category="all">المتجر</a>
        <span>/</span>
        <span class="active">${currentCatObj.name}</span>
      </div>

      <div class="section-header text-right" style="margin-bottom: 32px; text-align: right;">
        <span class="section-tag">كتالوج المنتجات الكامل</span>
        <h1 class="section-title" style="font-size: 2.5rem;">${currentCatObj.name}</h1>
        <p class="section-subtitle" style="margin-right: 0;">اختر من بين تشكيلتنا الفاخرة من الأحذية والشنط المصممة بعناية لأعظم أداء وستايل.</p>
      </div>

      <div class="shop-layout">
        
        <!-- Filter Sidebar -->
        <aside class="filter-sidebar">
          
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
            <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--color-primary);">تصفية النتائج</h3>
            <button id="reset-filters-btn" style="font-size: 0.82rem; font-weight: 700; color: #D93838; cursor: pointer;">مسح الكل ✕</button>
          </div>

          <!-- Category Filter Group -->
          <div class="filter-group">
            <h4 class="filter-title">الأقسام</h4>
            <ul class="filter-category-list">
              ${CATEGORIES_LIST.map(cat => {
                const count = cat.id === 'all' ? PRODUCTS_DATA.length : PRODUCTS_DATA.filter(p => p.category === cat.id || p.type === cat.id).length;
                return `
                  <li>
                    <button class="filter-category-btn ${store.filters.category === cat.id ? 'active' : ''}" 
                            data-action="set-category-filter" 
                            data-id="${cat.id}">
                      <span>${cat.name}</span>
                      <span style="font-family: var(--font-latin); opacity: 0.6">(${count})</span>
                    </button>
                  </li>
                `;
              }).join('')}
            </ul>
          </div>

          <!-- Price Range Filter Group -->
          <div class="filter-group">
            <h4 class="filter-title">
              <span>السعر الأقصى</span>
              <span style="font-family: var(--font-latin); color: var(--color-accent-hover)" id="price-range-label">${formatPrice(store.filters.maxPrice)} ج.م</span>
            </h4>
            <div class="price-range-container">
              <input type="range" min="1000" max="6000" step="250" value="${store.filters.maxPrice}" class="price-range-slider" id="price-slider-input">
              <div style="display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--color-text-muted); font-family: var(--font-latin);">
                <span>1,000 ج.م</span>
                <span>6,000 ج.م</span>
              </div>
            </div>
          </div>

          <!-- Color Swatch Filter Group -->
          <div class="filter-group">
            <h4 class="filter-title">الألوان</h4>
            <div class="color-swatch-grid">
              ${[
                { name: "أبيض", hex: "#FFFFFF" },
                { name: "أسود", hex: "#111111" },
                { name: "بني", hex: "#653818" },
                { name: "بيج", hex: "#E5E0D8" },
                { name: "رمادي", hex: "#666666" },
                { name: "كحلي", hex: "#1B2A4A" }
              ].map(c => `
                <div class="color-swatch-item ${store.filters.selectedColors.includes(c.name) ? 'active' : ''}" 
                     style="background-color: ${c.hex};" 
                     title="${c.name}"
                     data-action="toggle-color-filter" 
                     data-color="${c.name}">
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Shoe Sizes Filter Group -->
          <div class="filter-group">
            <h4 class="filter-title">مقاسات الأحذية</h4>
            <div class="size-picker-options">
              ${["40", "41", "42", "43", "44", "45"].map(s => `
                <button class="size-btn ${store.filters.selectedSizes.includes(s) ? 'active' : ''}" 
                        data-action="toggle-size-filter" 
                        data-size="${s}">${s}</button>
              `).join('')}
            </div>
          </div>

        </aside>

        <!-- Main Product Results Grid -->
        <main>
          
          <!-- Shop Toolbar -->
          <div class="shop-toolbar">
            
            <!-- Live Search Bar -->
            <div style="position: relative; flex: 1; max-width: 380px;">
              <input type="text" 
                     id="shop-search-input" 
                     value="${store.filters.searchQuery}" 
                     placeholder="ابحث عن اسم المنتج، الكوتشي، أو الشنطة..." 
                     style="width: 100%; padding: 10px 16px; border: 1px solid var(--color-border); border-radius: var(--radius-xs); font-size: 0.9rem;">
            </div>

            <!-- Products Counter & Sort Bar -->
            <div style="display: flex; align-items: center; gap: 16px;">
              <span style="font-size: 0.9rem; color: var(--color-text-muted)">
                عرض <strong style="color: var(--color-primary); font-family: var(--font-latin)">${filteredProducts.length}</strong> منتج
              </span>

              <select class="sort-select" id="shop-sort-select">
                <option value="newest" ${store.filters.sortBy === 'newest' ? 'selected' : ''}>الأحدث وصولاً</option>
                <option value="price-asc" ${store.filters.sortBy === 'price-asc' ? 'selected' : ''}>السعر: من الأقل للأعلى</option>
                <option value="price-desc" ${store.filters.sortBy === 'price-desc' ? 'selected' : ''}>السعر: من الأعلى للأقل</option>
                <option value="popularity" ${store.filters.sortBy === 'popularity' ? 'selected' : ''}>الأكثر شعبية</option>
              </select>
            </div>

          </div>

          <!-- Product Grid Render -->
          ${filteredProducts.length > 0 ? `
            <div class="product-grid">
              ${filteredProducts.map(createProductCard).join('')}
            </div>
          ` : `
            <div style="text-align: center; padding: 80px 20px; background: var(--color-bg-card); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 16px auto; color: var(--color-accent)">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <h3 style="font-size: 1.4rem; font-weight: 800; color: var(--color-primary); margin-bottom: 8px;">لا توجد منتجات تطابق اختياراتك</h3>
              <p style="font-size: 0.95rem; color: var(--color-text-muted); margin-bottom: 20px;">جرب تغيير فلاتر البحث أو تغيير القسم لنتائج أكثر.</p>
              <button class="btn btn-primary" id="empty-reset-filters-btn">إعادة ضبط التصفية</button>
            </div>
          `}

        </main>

      </div>

    </div>
  `;
}

/* Product Details Page Render */
export function renderProductDetailView(product) {
  const container = document.getElementById('view-product-detail');
  if (!container || !product) return;

  const isWishlisted = store.isInWishlist(product.id);
  const relatedProducts = PRODUCTS_DATA
    .filter(p => p.id !== product.id && (p.category === product.category || p.type === product.type))
    .slice(0, 4);

  const mainImage = (product.images && product.images.length > 0) ? product.images[0] : (product.image || '');
  const imageList = (product.images && product.images.length > 0) ? product.images : (product.image ? [product.image] : []);

  let selectedSize = product.sizes?.[0] || null;
  let selectedColor = product.colors?.[0]?.name || null;
  let quantity = 1;

  container.innerHTML = `
    <div class="container" style="padding-top: 40px; padding-bottom: 90px;">
      
      <!-- Breadcrumb Navigation -->
      <div class="breadcrumb-bar">
        <a href="#" data-action="navigate-home">الرئيسية</a>
        <span>/</span>
        <a href="#shop" data-action="filter-category" data-category="${product.category}">${product.categoryAr}</a>
        <span>/</span>
        <span class="active">${product.name}</span>
      </div>

      <!-- Main Product Details Grid -->
      <div class="product-detail-grid">
        
        <!-- Gallery Section -->
        <div class="detail-gallery-box">
          <div class="detail-main-img-wrapper">
            <img src="${mainImage}" alt="${product.name}" class="detail-main-img" id="detail-main-display-img">
          </div>
          
          <div class="detail-thumbnails-row">
            ${imageList.map((img, idx) => `
              <img src="${img}" alt="Thumbnail ${idx + 1}" class="detail-thumb-img ${idx === 0 ? 'active' : ''}" data-action="switch-detail-img" data-src="${img}">
            `).join('')}
          </div>
        </div>

        <!-- Product Info Section -->
        <div class="product-detail-info">
          
          <div>
            <span class="stock-badge">
              <span style="width: 8px; height: 8px; border-radius: 50%; background: #2E7D32;"></span>
              ${product.stock > 0 ? `متوفر في المخزون (${product.stock} قطعة)` : 'طلب مسبق'}
            </span>
            <span class="badge badge-gold" style="margin-right: 8px;">${product.categoryAr}</span>
          </div>

          <h1 style="font-size: 2.4rem; font-weight: 900; color: var(--color-primary); line-height: 1.2;">${product.name}</h1>
          
          <div style="display: flex; align-items: center; gap: 12px;">
            <div class="product-rating" style="font-size: 1.05rem;">
              ★ ${product.rating || '4.9'}
              <span style="font-size: 0.9rem;">(${product.reviews || 42} تقييم مشتري)</span>
            </div>
          </div>

          <!-- Pricing Row -->
          <div style="display: flex; align-items: baseline; gap: 16px; margin: 8px 0;">
            <span style="font-family: var(--font-latin); font-size: 2.2rem; font-weight: 900; color: var(--color-primary)">
              ${formatPrice(product.price)} <span style="font-family: var(--font-arabic-body); font-size: 1.1rem; color: var(--color-text-muted)">ج.م</span>
            </span>
            ${product.oldPrice ? `
              <span style="text-decoration: line-through; color: #999; font-size: 1.2rem; font-family: var(--font-latin)">
                ${formatPrice(product.oldPrice)} ج.م
              </span>
              <span class="badge badge-sale">خصم ${product.discount}%</span>
            ` : ''}
          </div>

          <p style="font-size: 1.05rem; color: var(--color-text-muted); line-height: 1.7;">
            ${product.description}
          </p>

          <!-- Color Swatches Selector -->
          ${product.colors && product.colors.length > 0 ? `
            <div>
              <label style="font-weight: 800; font-size: 0.95rem; display: block; margin-bottom: 8px;">اختر اللون:</label>
              <div class="color-swatch-grid">
                ${product.colors.map((c, idx) => `
                  <div class="color-swatch-item ${idx === 0 ? 'active' : ''}" 
                       style="background-color: ${c.hex};" 
                       title="${c.name}" 
                       data-action="select-detail-color" 
                       data-color="${c.name}"></div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Size Selector (ONLY FOR SHOES, STRICTLY HIDDEN FOR BAGS) -->
          ${product.type === 'footwear' && product.sizes && product.sizes.length > 0 ? `
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <label style="font-weight: 800; font-size: 0.95rem;">اختر المقاس الأوروبي:</label>
                <a href="#size-guide" style="font-size: 0.82rem; color: var(--color-accent-hover); font-weight: 700;">دليل المقاسات 📐</a>
              </div>
              <div class="size-picker-options">
                ${product.sizes.map((s, idx) => `
                  <button class="size-btn ${idx === 0 ? 'active' : ''}" data-action="select-detail-size" data-size="${s}">${s}</button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Action Quantity & Add to Cart -->
          <div style="display: flex; gap: 16px; align-items: center; margin-top: 16px;">
            
            <div class="cart-quantity-controls" style="padding: 12px 20px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-bg-warm);">
              <button class="qty-btn" id="detail-qty-dec" style="font-size: 1.1rem;">-</button>
              <span id="detail-qty-val" style="font-family: var(--font-latin); font-weight: 800; font-size: 1.1rem; min-width: 24px; text-align: center;">1</span>
              <button class="qty-btn" id="detail-qty-inc" style="font-size: 1.1rem;">+</button>
            </div>

            <button class="btn btn-primary" id="detail-add-cart-btn" style="flex: 1; padding: 16px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              أضف لشنطة التسوق
            </button>

            <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" 
                    style="position: relative; top: 0; left: 0; width: 50px; height: 50px; border: 1px solid var(--color-border);"
                    data-action="wishlist" 
                    data-id="${product.id}" 
                    title="المفضلة">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="${isWishlisted ? '#D93838' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>

          </div>

          <!-- Specifications Card (Type Specific) -->
          <div class="specs-card-grid">
            ${product.type === 'bags' ? `
              <div class="spec-item-box">
                <span class="spec-label">الخامة الرئيسية</span>
                <span class="spec-value">${product.specs?.material || 'جلد معالج فاخر'}</span>
              </div>
              <div class="spec-item-box">
                <span class="spec-label">الأابعاد والتصميم</span>
                <span class="spec-value" style="font-family: var(--font-latin)">${product.specs?.dimensions || '38 × 28 سم'}</span>
              </div>
              <div class="spec-item-box">
                <span class="spec-label">السعة التخزينية</span>
                <span class="spec-value">${product.specs?.capacity || '16 لتر'}</span>
              </div>
              <div class="spec-item-box">
                <span class="spec-label">التقسيم الداخلي</span>
                <span class="spec-value">${product.specs?.compartments || 'جيوب متعددة بسوستة'}</span>
              </div>
            ` : `
              <div class="spec-item-box">
                <span class="spec-label">نوع الجلد والخامة</span>
                <span class="spec-value">${product.specs?.material || 'أقمشة تنفسية مع سويد'}</span>
              </div>
              <div class="spec-item-box">
                <span class="spec-label">نوع النعل الخارجي</span>
                <span class="spec-value">${product.specs?.sole || 'نعل مطاطي طبقي'}</span>
              </div>
              <div class="spec-item-box">
                <span class="spec-label">وزن الحذاء</span>
                <span class="spec-value" style="font-family: var(--font-latin)">${product.specs?.weight || '320 جرام'}</span>
              </div>
              <div class="spec-item-box">
                <span class="spec-label">توسيد الراحة</span>
                <span class="spec-value">${product.specs?.comfort || 'فوم مزدوج امتصاص صدمات'}</span>
              </div>
            `}
          </div>

          <!-- Guarantee Features Bar -->
          <div style="display: flex; gap: 16px; padding: 16px 0; border-top: 1px solid var(--color-border); font-size: 0.85rem; color: var(--color-text-muted);">
            <div>🚚 شحن سريع خلال 48 ساعة</div>
            <div>🔄 استبدال واسترجاع 14 يوم</div>
            <div>💵 دفع عند الاستلام</div>
          </div>

        </div>

      </div>

      <!-- Related Products Section ("منتجات قد تعجبك") -->
      ${relatedProducts.length > 0 ? `
        <div style="margin-top: 80px; padding-top: 60px; border-top: 1px solid var(--color-border);" class="reveal">
          <div class="section-header text-right" style="text-align: right; margin-bottom: 36px;">
            <span class="section-tag">اقتراحاتنا لك</span>
            <h2 class="section-title">منتجات قد تعجبك</h2>
          </div>

          <div class="product-grid">
            ${relatedProducts.map(createProductCard).join('')}
          </div>
        </div>
      ` : ''}

    </div>
  `;

  setupProductDetailInteractions(product, selectedSize, selectedColor, quantity);
}

function setupProductDetailInteractions(product, selectedSize, selectedColor, quantity) {
  const displayImg = document.getElementById('detail-main-display-img');
  const thumbs = document.querySelectorAll('.detail-thumb-img');

  thumbs.forEach(t => {
    t.addEventListener('click', () => {
      thumbs.forEach(other => other.classList.remove('active'));
      t.classList.add('active');
      if (displayImg) displayImg.src = t.dataset.src;
    });
  });

  const sizeBtns = document.querySelectorAll('[data-action="select-detail-size"]');
  sizeBtns.forEach(sb => {
    sb.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      sb.classList.add('active');
      selectedSize = sb.dataset.size;
    });
  });

  const colorSwatches = document.querySelectorAll('[data-action="select-detail-color"]');
  colorSwatches.forEach(cs => {
    cs.addEventListener('click', () => {
      colorSwatches.forEach(c => c.classList.remove('active'));
      cs.classList.add('active');
      selectedColor = cs.dataset.color;
    });
  });

  const qtyVal = document.getElementById('detail-qty-val');
  document.getElementById('detail-qty-dec')?.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      if (qtyVal) qtyVal.textContent = quantity;
    }
  });

  document.getElementById('detail-qty-inc')?.addEventListener('click', () => {
    quantity++;
    if (qtyVal) qtyVal.textContent = quantity;
  });

  document.getElementById('detail-add-cart-btn')?.addEventListener('click', () => {
    store.addToCart(product, selectedSize || 'مقاس واحد', quantity, selectedColor);
  });
}

export function updateCartDrawerUI() {
  const container = document.getElementById('cart-items-container');
  const badge = document.getElementById('cart-badge-count');
  const subtotalEl = document.getElementById('cart-subtotal-price');
  const progressFill = document.getElementById('free-shipping-fill');
  const progressText = document.getElementById('free-shipping-text');

  if (!container) return;

  const count = store.getCartCount();
  const subtotal = store.getCartSubtotal();

  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

  if (subtotalEl) {
    subtotalEl.textContent = `${formatPrice(subtotal)} ج.م`;
  }

  const freeThreshold = 1500;
  if (progressFill && progressText) {
    if (subtotal >= freeThreshold) {
      progressFill.style.width = '100%';
      progressText.innerHTML = `🎉 مبروك! حصلت على <span>شحن مجاني</span> لجميع محافظات مصر!`;
    } else {
      const percentage = Math.min(100, (subtotal / freeThreshold) * 100);
      const remaining = freeThreshold - subtotal;
      progressFill.style.width = `${percentage}%`;
      progressText.innerHTML = `باقي <span>${formatPrice(remaining)} ج.م</span> للحصول على شحن مجاني!`;
    }
  }

  if (store.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--color-text-muted);">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 16px auto; color: var(--color-accent)">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
        <h4 style="font-size: 1.2rem; color: var(--color-primary); margin-bottom: 8px;">حقيبة التسوق فارغة</h4>
        <p style="font-size: 0.9rem;">تصفح التشكيلة وأضف منتجاتك المفضلة الآن</p>
      </div>
    `;
    return;
  }

  container.innerHTML = store.cart.map(item => {
    const itemImg = (item.product.images && item.product.images.length > 0) ? item.product.images[0] : (item.product.image || '');
    return `
      <div class="cart-item">
        <img src="${itemImg}" alt="${item.product.name}" class="cart-item-img">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.product.name}</h4>
          <div style="font-size: 0.8rem; color: var(--color-text-muted)">اللون: ${item.color} | المقاس: ${item.size}</div>
          <div class="cart-item-price">${formatPrice(item.product.price)} ج.م</div>
          
          <div class="cart-quantity-controls">
            <button class="qty-btn" data-action="decrease-qty" data-id="${item.product.id}" data-size="${item.size}">-</button>
            <span style="font-family: var(--font-latin); font-weight: 700; font-size: 0.9rem">${item.qty}</span>
            <button class="qty-btn" data-action="increase-qty" data-id="${item.product.id}" data-size="${item.size}">+</button>
          </div>
        </div>
        <button class="qty-btn" data-action="remove-item" data-id="${item.product.id}" data-size="${item.size}" style="border: none; color: #D93838;">
          ✕
        </button>
      </div>
    `;
  }).join('');
}

export function updateWishlistBadgeUI() {
  const badge = document.getElementById('wishlist-badge-count');
  if (badge) {
    const count = store.wishlist.length;
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

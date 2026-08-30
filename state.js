/* ==========================================================================
   ALSHAL (الشال) - Store State & Filter Engine
   Manages SPA View Routing, Shop Filters, Cart & Wishlist
   ========================================================================== */

import { PRODUCTS_DATA } from './data.js';

class AppStore {
  constructor() {
    this.cart = this.loadFromStorage('alshal_cart', []);
    this.wishlist = this.loadFromStorage('alshal_wishlist', []);
    
    // View Router State
    this.currentView = 'home'; // 'home' | 'shop' | 'product-detail'
    this.selectedProductId = null;

    // Filter Engine State
    this.filters = {
      searchQuery: '',
      category: 'all',
      maxPrice: 6000,
      selectedColors: [],
      selectedSizes: [],
      minRating: 0,
      sortBy: 'newest'
    };

    this.quickViewProduct = null;
    this.subscribers = [];
  }

  loadFromStorage(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Storage save error:", e);
    }
  }

  subscribe(callback) {
    this.subscribers.push(callback);
  }

  notify() {
    this.subscribers.forEach(fn => fn(this));
  }

  // Navigation Router Methods
  setView(viewName, param = null) {
    this.currentView = viewName;
    if (viewName === 'product-detail') {
      this.selectedProductId = param;
    } else if (viewName === 'shop' && param) {
      this.filters.category = param;
    }
    this.notify();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Filter Engine Methods
  setFilter(key, value) {
    this.filters[key] = value;
    this.notify();
  }

  resetFilters() {
    this.filters = {
      searchQuery: '',
      category: 'all',
      maxPrice: 6000,
      selectedColors: [],
      selectedSizes: [],
      minRating: 0,
      sortBy: 'newest'
    };
    this.notify();
  }

  getFilteredProducts() {
    return PRODUCTS_DATA.filter(p => {
      // 1. Search Query
      if (this.filters.searchQuery && this.filters.searchQuery.trim() !== '') {
        const q = this.filters.searchQuery.toLowerCase();
        const matchesName = (p.name || '').toLowerCase().includes(q);
        const matchesDesc = (p.description || '').toLowerCase().includes(q);
        const matchesCat = (p.categoryAr || '').toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }

      // 2. Category Filter
      if (this.filters.category && this.filters.category !== 'all') {
        const cat = this.filters.category;
        if (cat === 'footwear' || cat === 'shoes-all') {
          if (p.type !== 'footwear' && p.category !== 'shoes' && p.category !== 'sneakers' && p.category !== 'slippers' && p.category !== 'sandals') return false;
        } else if (cat === 'women-bags') {
          if (p.category !== 'women-bags' && p.category !== 'handbags' && p.category !== 'shoulder-bags' && p.category !== 'women-outing') return false;
        } else if (cat === 'bags') {
          if (p.type !== 'bags') return false;
        } else {
          if (p.category !== cat && p.type !== cat) return false;
        }
      }

      // 3. Max Price Filter
      if (this.filters.maxPrice && p.price > this.filters.maxPrice) return false;

      // 4. Color Filter
      if (this.filters.selectedColors && this.filters.selectedColors.length > 0) {
        const hasColor = p.colors?.some(c => this.filters.selectedColors.includes(c.name));
        if (!hasColor) return false;
      }

      // 5. Size Filter (for shoes)
      if (this.filters.selectedSizes && this.filters.selectedSizes.length > 0) {
        if (p.sizes && p.sizes.length > 0) {
          const hasSize = p.sizes.some(s => this.filters.selectedSizes.includes(s));
          if (!hasSize) return false;
        }
      }

      // 6. Rating Filter
      if (this.filters.minRating && this.filters.minRating > 0) {
        if (p.rating < this.filters.minRating) return false;
      }

      return true;
    }).sort((a, b) => {
      if (this.filters.sortBy === 'price-asc') return a.price - b.price;
      if (this.filters.sortBy === 'price-desc') return b.price - a.price;
      if (this.filters.sortBy === 'popularity') return (b.reviews || 0) - (a.reviews || 0);
      return 0; // newest default
    });
  }

  // Cart Methods
  addToCart(product, size = "42", qty = 1, selectedColor = null) {
    const color = selectedColor || product.colors?.[0]?.name || "افتراضي";
    const existingIndex = this.cart.findIndex(
      item => item.product.id === product.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].qty += qty;
    } else {
      this.cart.push({ product, size, color, qty });
    }

    this.saveToStorage('alshal_cart', this.cart);
    this.notify();
    this.showToast(`تمت إضافة "${product.name}" إلى حقيبة التسوق!`);
  }

  removeFromCart(productId, size) {
    this.cart = this.cart.filter(
      item => !(item.product.id === productId && item.size === size)
    );
    this.saveToStorage('alshal_cart', this.cart);
    this.notify();
  }

  updateCartQty(productId, size, delta) {
    const item = this.cart.find(
      i => i.product.id === productId && i.size === size
    );
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        this.removeFromCart(productId, size);
      } else {
        this.saveToStorage('alshal_cart', this.cart);
        this.notify();
      }
    }
  }

  getCartCount() {
    return this.cart.reduce((total, item) => total + item.qty, 0);
  }

  getCartSubtotal() {
    return this.cart.reduce((total, item) => total + (item.product.price * item.qty), 0);
  }

  // Wishlist Methods
  toggleWishlist(product) {
    const index = this.wishlist.findIndex(item => item.id === product.id);
    if (index > -1) {
      this.wishlist.splice(index, 1);
      this.showToast(`تم إزالة "${product.name}" من قائمة المفضلة`);
    } else {
      this.wishlist.push(product);
      this.showToast(`تمت إضافة "${product.name}" إلى قائمة المفضلة ❤️`);
    }
    this.saveToStorage('alshal_wishlist', this.wishlist);
    this.notify();
  }

  isInWishlist(productId) {
    return this.wishlist.some(item => item.id === productId);
  }

  // Toast Notification
  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
}

export const store = new AppStore();

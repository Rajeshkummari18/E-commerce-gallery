// State Management
let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('aura_wishlist')) || [];
let comparedProducts = JSON.parse(localStorage.getItem('aura_compare')) || [];
let currentTheme = localStorage.getItem('aura_theme') || 'dark';
let currentUser = JSON.parse(localStorage.getItem('aura_user')) || null;

// Active Filters State
let searchString = '';
let selectedCategories = [];
let maxPrice = 400;
let inStockOnly = false;
let currentSort = 'featured';

// Quick View Active Options
let selectedColor = '';
let selectedSize = '';
let quickViewQty = 1;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved theme
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon();

  // Load Lucide Icons
  lucide.createIcons();

  // Initial Renderings
  renderProducts();
  updateCartCounters();
  updateWishlistCounter();
  renderComparisonBar();
  renderAuthWidget();

  // Event Listeners
  setupEventListeners();
});

// Setup DOM Event Listeners
function setupEventListeners() {
  // Theme Toggle
  document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

  // Search Input
  document.getElementById('search-input').addEventListener('input', (e) => {
    searchString = e.target.value.toLowerCase().trim();
    renderProductsWithSkeleton();
  });

  // Sort Selector
  document.getElementById('sort-select').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
  });

  // Price Slider
  const priceSlider = document.getElementById('price-range');
  const priceMaxDisplay = document.getElementById('price-max-display');
  priceSlider.addEventListener('input', (e) => {
    maxPrice = parseInt(e.target.value);
    priceMaxDisplay.textContent = `$${maxPrice}`;
    renderProductsWithSkeleton();
  });

  // Availability Filter
  document.getElementById('instock-checkbox').addEventListener('change', (e) => {
    inStockOnly = e.target.checked;
    renderProductsWithSkeleton();
  });

  // Category Checkboxes
  const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
  categoryCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      selectedCategories = Array.from(categoryCheckboxes)
        .filter(c => c.checked)
        .map(c => c.value);
      renderProductsWithSkeleton();
    });
  });

  // Header quick navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Toggle active link class
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const category = link.getAttribute('data-category');
      
      // Update check box selections
      categoryCheckboxes.forEach(cb => {
        if (category === 'all') {
          cb.checked = false;
        } else {
          cb.checked = (cb.value === category);
        }
      });
      
      selectedCategories = category === 'all' ? [] : [category];
      renderProductsWithSkeleton();
    });
  });

  // Reset Filters Button
  document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);

  // Cart Drawer toggling
  const cartDrawer = document.getElementById('cart-drawer');
  document.getElementById('cart-toggle-btn').addEventListener('click', () => {
    renderCart();
    cartDrawer.classList.add('open');
  });
  document.getElementById('cart-drawer-close').addEventListener('click', () => {
    cartDrawer.classList.remove('open');
  });
  cartDrawer.addEventListener('click', (e) => {
    if (e.target === cartDrawer) cartDrawer.classList.remove('open');
  });

  // Wishlist Drawer toggling
  const wishlistDrawer = document.getElementById('wishlist-drawer');
  document.getElementById('wishlist-toggle-btn').addEventListener('click', () => {
    renderWishlist();
    wishlistDrawer.classList.add('open');
  });
  document.getElementById('wishlist-drawer-close').addEventListener('click', () => {
    wishlistDrawer.classList.remove('open');
  });
  wishlistDrawer.addEventListener('click', (e) => {
    if (e.target === wishlistDrawer) wishlistDrawer.classList.remove('open');
  });

  // Quick View Modal closing
  const quickViewModal = document.getElementById('quickview-modal');
  document.getElementById('modal-close').addEventListener('click', closeQuickView);
  quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) closeQuickView();
  });

  // Tech Specs toggle within Modal
  const specsToggle = document.getElementById('specs-toggle');
  const specsContainer = document.getElementById('specs-table-container');
  specsToggle.addEventListener('click', () => {
    specsToggle.classList.toggle('active');
    specsContainer.classList.toggle('collapsed');
  });

  // Quantity Controls inside Modal
  document.getElementById('qty-minus').addEventListener('click', () => {
    if (quickViewQty > 1) {
      quickViewQty--;
      document.getElementById('qty-val').textContent = quickViewQty;
    }
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    quickViewQty++;
    document.getElementById('qty-val').textContent = quickViewQty;
  });

  // Add to cart from Modal
  document.getElementById('modal-add-to-cart-btn').addEventListener('click', () => {
    const modalAddBtn = document.getElementById('modal-add-to-cart-btn');
    const productId = parseInt(modalAddBtn.getAttribute('data-product-id'));
    addToCart(productId, quickViewQty, selectedColor, selectedSize);
    closeQuickView();
  });

  // Comparison Bar Events
  document.getElementById('clear-compare-btn').addEventListener('click', clearComparedProducts);
  document.getElementById('compare-now-btn').addEventListener('click', openCompareModal);

  // Compare Modal Closing
  const compareModal = document.getElementById('compare-modal');
  document.getElementById('compare-modal-close').addEventListener('click', () => {
    compareModal.classList.remove('open');
  });
  compareModal.addEventListener('click', (e) => {
    if (e.target === compareModal) compareModal.classList.remove('open');
  });

  // Checkout simulation
  document.getElementById('checkout-btn').addEventListener('click', processCheckout);

  // Mobile Filter Drawer controls
  const filtersSidebar = document.getElementById('sidebar-filters');
  const mobileFilterBtn = document.getElementById('mobile-filter-btn');
  const closeFiltersBtn = document.getElementById('close-filters-btn');

  if (mobileFilterBtn && closeFiltersBtn) {
    mobileFilterBtn.addEventListener('click', () => {
      filtersSidebar.classList.add('open');
    });
    closeFiltersBtn.addEventListener('click', () => {
      filtersSidebar.classList.remove('open');
    });
  }

  // Submit full-page login form
  const loginPageForm = document.getElementById('login-page-form');
  if (loginPageForm) {
    loginPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const password = document.getElementById('auth-password').value;
      
      // Real credential validation
      if (email === 'rajesh16rpl@gmail.com' && password === 'rajesh1813') {
        currentUser = {
          name: "RAJESH",
          email: email,
          avatar: "R"
        };
        localStorage.setItem('aura_user', JSON.stringify(currentUser));
        renderAuthWidget();
        showToast(`Welcome back, ${currentUser.name}!`, 'success');
      } else {
        showToast('Invalid email or password!', 'error');
      }
    });
  }

  // Social log-in bindings
  const googleBtn = document.getElementById('google-login-btn');
  if (googleBtn) {
    googleBtn.addEventListener('click', () => {
      currentUser = {
        name: 'John Doe',
        email: 'john.doe@gmail.com',
        avatar: 'J'
      };
      localStorage.setItem('aura_user', JSON.stringify(currentUser));
      renderAuthWidget();
      showToast('Successfully signed in with Google', 'success');
    });
  }

  const githubBtn = document.getElementById('github-login-btn');
  if (githubBtn) {
    githubBtn.addEventListener('click', () => {
      currentUser = {
        name: 'GitHub Dev',
        email: 'git.dev@github.com',
        avatar: 'G'
      };
      localStorage.setItem('aura_user', JSON.stringify(currentUser));
      renderAuthWidget();
      showToast('Successfully signed in with GitHub', 'success');
    });
  }

  // Click outside user dropdown menu to close it
  window.addEventListener('click', (e) => {
    const dropdown = document.getElementById('user-dropdown');
    const avatarBtn = document.getElementById('avatar-btn');
    if (dropdown && dropdown.classList.contains('open')) {
      if (!dropdown.contains(e.target) && (!avatarBtn || !avatarBtn.contains(e.target))) {
        dropdown.classList.remove('open');
      }
    }
  });
}

// Reset Filters
function resetFilters() {
  searchString = '';
  document.getElementById('search-input').value = '';
  
  selectedCategories = [];
  document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);

  maxPrice = 400;
  const priceSlider = document.getElementById('price-range');
  priceSlider.value = 400;
  document.getElementById('price-max-display').textContent = '$400';

  inStockOnly = false;
  document.getElementById('instock-checkbox').checked = false;

  currentSort = 'featured';
  document.getElementById('sort-select').value = 'featured';

  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('data-category') === 'all') {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  renderProductsWithSkeleton();
  showToast('Filters cleared successfully', 'info');
}

// Render Products Grid with a premium skeleton loading effect
function renderProductsWithSkeleton() {
  const productsGrid = document.getElementById('products-grid');
  const skeletonGrid = document.getElementById('skeleton-grid');
  
  productsGrid.style.display = 'none';
  skeletonGrid.style.display = 'grid';

  // Simulating small loading lag for responsive, polished feel
  setTimeout(() => {
    renderProducts();
    skeletonGrid.style.display = 'none';
    productsGrid.style.display = 'grid';
  }, 250);
}

// Core Product Filter & Render Engine
function renderProducts() {
  const productsGrid = document.getElementById('products-grid');
  productsGrid.innerHTML = '';

  // Filter Items
  let filtered = products.filter(p => {
    // Search filter
    const matchesSearch = p.name.toLowerCase().includes(searchString) || 
                          p.brand.toLowerCase().includes(searchString) || 
                          p.description.toLowerCase().includes(searchString);
    
    // Category filter
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
    
    // Price filter
    const matchesPrice = p.price <= maxPrice;
    
    // Availability filter
    const matchesStock = !inStockOnly || p.inStock;

    return matchesSearch && matchesCategory && matchesPrice && matchesStock;
  });

  // Sort Items
  if (currentSort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Active Filters Summary Tags Rendering
  renderActiveFiltersSummary();

  // If empty state
  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="drawer-empty-state" style="grid-column: 1 / -1; padding: 4rem 0;">
        <i data-lucide="package-search"></i>
        <h3>No Premium Items Match Your Selection</h3>
        <p>Try clearing filters or adjusting parameters to search the catalog.</p>
        <button class="btn outline-btn" onclick="resetFilters()" style="margin-top: 1rem;">Reset All Filters</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  // Draw Card Elements
  filtered.forEach(p => {
    const isWishlisted = wishlist.includes(p.id);
    const isCompared = comparedProducts.includes(p.id);
    const hasDiscount = p.originalPrice > p.price;
    const discountPercent = hasDiscount ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
    
    // Stars SVG creation
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(p.rating)) {
        starsHtml += '<i data-lucide="star" class="filled"></i>';
      } else {
        starsHtml += '<i data-lucide="star"></i>';
      }
    }

    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', p.id);
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        
        <div class="card-badges">
          ${hasDiscount ? `<span class="badge-item badge-sale">-${discountPercent}% OFF</span>` : ''}
          ${!p.inStock ? `<span class="badge-item badge-out">Sold Out</span>` : ''}
        </div>

        <button class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" aria-label="Add to Wishlist" onclick="handleWishlistClick(event, ${p.id})">
          <i data-lucide="heart"></i>
        </button>

        <div class="card-action-overlay">
          <button class="btn outline-btn" onclick="triggerQuickView(${p.id})">Quick View</button>
          ${p.inStock ? 
            `<button class="btn primary-btn" onclick="handleAddToCartClick(event, ${p.id})"><i data-lucide="shopping-cart"></i> Add</button>` : 
            `<button class="btn outline-btn" disabled>Sold Out</button>`
          }
        </div>
      </div>

      <div class="card-details">
        <div class="product-meta">
          <span>${p.brand}</span>
          <span>${p.category}</span>
        </div>
        <h3>${p.name}</h3>
        
        <div class="rating-row">
          <div class="stars-display">${starsHtml}</div>
          <span class="rating-num">${p.rating}</span>
          <span class="reviews-count">(${p.reviewsCount})</span>
        </div>

        <div class="price-row">
          <span class="price-current">$${p.price.toFixed(2)}</span>
          ${hasDiscount ? `<span class="price-original">$${p.originalPrice.toFixed(2)}</span>` : ''}
        </div>

        <label class="card-compare-label" onclick="event.stopPropagation();">
          <input type="checkbox" ${isCompared ? 'checked' : ''} onchange="handleCompareCheckbox(event, ${p.id})">
          Compare item
        </label>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  lucide.createIcons();
}

// Render active filter summary tags
function renderActiveFiltersSummary() {
  const container = document.getElementById('active-filters-summary');
  container.innerHTML = '';

  let hasFilters = false;

  if (searchString) {
    createFilterTag(`Search: "${searchString}"`, () => {
      searchString = '';
      document.getElementById('search-input').value = '';
      renderProductsWithSkeleton();
    });
    hasFilters = true;
  }

  selectedCategories.forEach(cat => {
    createFilterTag(cat, () => {
      selectedCategories = selectedCategories.filter(c => c !== cat);
      document.querySelectorAll('.category-checkbox').forEach(cb => {
        if (cb.value === cat) cb.checked = false;
      });
      renderProductsWithSkeleton();
    });
    hasFilters = true;
  });

  if (maxPrice < 400) {
    createFilterTag(`Max Price: $${maxPrice}`, () => {
      maxPrice = 400;
      const priceSlider = document.getElementById('price-range');
      priceSlider.value = 400;
      document.getElementById('price-max-display').textContent = '$400';
      renderProductsWithSkeleton();
    });
    hasFilters = true;
  }

  if (inStockOnly) {
    createFilterTag('In Stock Only', () => {
      inStockOnly = false;
      document.getElementById('instock-checkbox').checked = false;
      renderProductsWithSkeleton();
    });
    hasFilters = true;
  }

  if (hasFilters) {
    const clearAll = document.createElement('button');
    clearAll.className = 'btn outline-btn';
    clearAll.style.padding = '4px 12px';
    clearAll.style.fontSize = '12px';
    clearAll.style.borderRadius = '20px';
    clearAll.innerHTML = '<i data-lucide="x"></i> Clear All';
    clearAll.onclick = resetFilters;
    container.appendChild(clearAll);
  }

  lucide.createIcons();
}

function createFilterTag(label, removeCallback) {
  const container = document.getElementById('active-filters-summary');
  const tag = document.createElement('div');
  tag.className = 'filter-tag';
  tag.innerHTML = `
    <span>${label}</span>
    <button aria-label="Remove Filter"><i data-lucide="x"></i></button>
  `;
  tag.querySelector('button').addEventListener('click', removeCallback);
  container.appendChild(tag);
}

// Theme Engine
function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('aura_theme', currentTheme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const sunIcons = document.querySelectorAll('.sun-icon');
  const moonIcons = document.querySelectorAll('.moon-icon');
  
  if (currentTheme === 'dark') {
    sunIcons.forEach(i => i.style.display = 'block');
    moonIcons.forEach(i => i.style.display = 'none');
  } else {
    sunIcons.forEach(i => i.style.display = 'none');
    moonIcons.forEach(i => i.style.display = 'block');
  }
}

// Wishlist Logic
function handleWishlistClick(event, productId) {
  event.stopPropagation();
  toggleWishlist(productId);
}

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  const prod = products.find(p => p.id === productId);

  if (index === -1) {
    wishlist.push(productId);
    showToast(`Added "${prod.name}" to Wishlist`, 'success');
  } else {
    wishlist.splice(index, 1);
    showToast(`Removed "${prod.name}" from Wishlist`, 'info');
  }

  localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  updateWishlistCounter();
  
  // Re-render product grids to update heart state
  renderProducts();
  if (document.getElementById('wishlist-drawer').classList.contains('open')) {
    renderWishlist();
  }
}

function updateWishlistCounter() {
  document.getElementById('wishlist-count').textContent = wishlist.length;
}

// Render Wishlist items
function renderWishlist() {
  const drawerBody = document.getElementById('wishlist-drawer-body');
  drawerBody.innerHTML = '';

  if (wishlist.length === 0) {
    drawerBody.innerHTML = `
      <div class="drawer-empty-state">
        <i data-lucide="heart"></i>
        <h3>Your Wishlist is Empty</h3>
        <p>Bookmark items you love and they will appear here.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  wishlist.forEach(id => {
    const p = products.find(prod => prod.id === id);
    if (!p) return;

    const item = document.createElement('div');
    item.className = 'drawer-item';
    item.innerHTML = `
      <div class="drawer-item-img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="drawer-item-details">
        <h4 class="drawer-item-title">${p.name}</h4>
        <span class="drawer-item-price">$${p.price.toFixed(2)}</span>
        
        <div style="margin-top: 8px; display: flex; gap: 8px;">
          ${p.inStock ? 
            `<button class="btn primary-btn wishlist-add-to-cart" onclick="addToCart(${p.id}, 1); toggleWishlist(${p.id});"><i data-lucide="shopping-cart"></i> Cart</button>` :
            `<button class="btn outline-btn wishlist-add-to-cart" disabled>Out of Stock</button>`
          }
        </div>
      </div>
      <div class="drawer-item-actions">
        <button class="remove-item-btn" onclick="toggleWishlist(${p.id})" aria-label="Remove item"><i data-lucide="trash-2"></i></button>
      </div>
    `;
    drawerBody.appendChild(item);
  });

  lucide.createIcons();
}

// Cart Drawer Logic
function handleAddToCartClick(event, productId) {
  event.stopPropagation();
  const prod = products.find(p => p.id === productId);
  
  // Default values
  const defaultColor = prod.colors && prod.colors.length > 0 ? prod.colors[0].name : '';
  const defaultSize = prod.sizes && prod.sizes.length > 0 ? prod.sizes[0] : '';
  
  addToCart(productId, 1, defaultColor, defaultSize);
  
  // Slide cart open automatically for user feedback
  document.getElementById('cart-drawer').classList.add('open');
}

function addToCart(productId, quantity, color = '', size = '') {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  // Search if item with same options is already in cart
  const existingItem = cart.find(item => 
    item.id === productId && 
    item.color === color && 
    item.size === size
  );

  if (existingItem) {
    existingItem.qty += quantity;
  } else {
    cart.push({
      id: productId,
      qty: quantity,
      color: color,
      size: size
    });
  }

  localStorage.setItem('aura_cart', JSON.stringify(cart));
  updateCartCounters();
  renderCart();
  
  showToast(`Added ${quantity}x "${prod.name}" to cart`, 'success');
}

function updateCartCounters() {
  const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = totalItemsCount;
  document.getElementById('cart-drawer-count').textContent = `${totalItemsCount} items`;
}

function changeCartQty(index, delta) {
  cart[index].qty += delta;

  if (cart[index].qty <= 0) {
    const removedItemName = products.find(p => p.id === cart[index].id).name;
    cart.splice(index, 1);
    showToast(`Removed "${removedItemName}" from cart`, 'info');
  }

  localStorage.setItem('aura_cart', JSON.stringify(cart));
  updateCartCounters();
  renderCart();
}

function removeCartItem(index) {
  const removedItemName = products.find(p => p.id === cart[index].id).name;
  cart.splice(index, 1);
  localStorage.setItem('aura_cart', JSON.stringify(cart));
  updateCartCounters();
  renderCart();
  showToast(`Removed "${removedItemName}" from cart`, 'info');
}

function renderCart() {
  const drawerBody = document.getElementById('cart-drawer-body');
  drawerBody.innerHTML = '';

  let subtotal = 0;

  if (cart.length === 0) {
    drawerBody.innerHTML = `
      <div class="drawer-empty-state">
        <i data-lucide="shopping-bag"></i>
        <h3>Your Cart is Empty</h3>
        <p>Add some premium products to start your collection.</p>
      </div>
    `;
    
    document.getElementById('cart-subtotal').textContent = '$0.00';
    document.getElementById('cart-shipping').textContent = '$0.00';
    document.getElementById('cart-total').textContent = '$0.00';
    
    // Disable checkout btn
    document.getElementById('checkout-btn').setAttribute('disabled', 'true');
    lucide.createIcons();
    return;
  }

  // Enable checkout btn
  document.getElementById('checkout-btn').removeAttribute('disabled');

  cart.forEach((item, index) => {
    const p = products.find(prod => prod.id === item.id);
    if (!p) return;

    const itemPrice = p.price * item.qty;
    subtotal += itemPrice;

    const itemEl = document.createElement('div');
    itemEl.className = 'drawer-item';
    itemEl.innerHTML = `
      <div class="drawer-item-img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="drawer-item-details">
        <h4 class="drawer-item-title">${p.name}</h4>
        <div class="drawer-item-meta">
          ${item.color ? `<span>Color: ${item.color}</span>` : ''}
          ${item.size ? `<span>Variant: ${item.size}</span>` : ''}
        </div>
        <span class="drawer-item-price">$${p.price.toFixed(2)}</span>
      </div>
      <div class="drawer-item-actions">
        <button class="remove-item-btn" onclick="removeCartItem(${index})" aria-label="Remove item"><i data-lucide="x"></i></button>
        <div class="drawer-item-qty">
          <button class="qty-sub-btn" onclick="changeCartQty(${index}, -1)" aria-label="Decrease quantity"><i data-lucide="minus"></i></button>
          <span class="qty-sub-val">${item.qty}</span>
          <button class="qty-sub-btn" onclick="changeCartQty(${index}, 1)" aria-label="Increase quantity"><i data-lucide="plus"></i></button>
        </div>
      </div>
    `;

    drawerBody.appendChild(itemEl);
  });

  // Calculate pricing summaries
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;

  lucide.createIcons();
}

// Quick View Modal Logic
function triggerQuickView(productId) {
  openQuickView(productId);
}

function openQuickView(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById('quickview-modal');

  // Fill details
  document.getElementById('modal-brand').textContent = prod.brand;
  document.getElementById('modal-title').textContent = prod.name;
  document.getElementById('modal-desc').textContent = prod.longDescription || prod.description;
  document.getElementById('modal-price').textContent = `$${prod.price.toFixed(2)}`;

  const originalPriceEl = document.getElementById('modal-original-price');
  if (prod.originalPrice > prod.price) {
    originalPriceEl.textContent = `$${prod.originalPrice.toFixed(2)}`;
    originalPriceEl.style.display = 'inline';
  } else {
    originalPriceEl.style.display = 'none';
  }

  // Review & Rating details
  document.getElementById('modal-reviews-count').textContent = `(${prod.reviewsCount} verified reviews)`;
  
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    starsHtml += `<i data-lucide="star" ${i <= Math.floor(prod.rating) ? 'class="filled"' : ''}></i>`;
  }
  document.getElementById('modal-stars').innerHTML = starsHtml;

  // Add to Cart binder
  const modalAddBtn = document.getElementById('modal-add-to-cart-btn');
  modalAddBtn.setAttribute('data-product-id', prod.id);
  if (prod.inStock) {
    modalAddBtn.removeAttribute('disabled');
    modalAddBtn.innerHTML = '<i data-lucide="shopping-cart"></i> Add to Cart';
  } else {
    modalAddBtn.setAttribute('disabled', 'true');
    modalAddBtn.innerHTML = 'Temporarily Out of Stock';
  }

  // Features list
  const featuresList = document.getElementById('modal-features-list');
  featuresList.innerHTML = '';
  prod.features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    featuresList.appendChild(li);
  });

  // Specs Table
  const specsTable = document.getElementById('modal-specs-table');
  specsTable.innerHTML = '';
  Object.keys(prod.specs).forEach(key => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${key}</td><td>${prod.specs[key]}</td>`;
    specsTable.appendChild(tr);
  });

  // Reset specifications toggle view
  document.getElementById('specs-toggle').classList.remove('active');
  document.getElementById('specs-table-container').classList.add('collapsed');

  // Reset quantity to 1
  quickViewQty = 1;
  document.getElementById('qty-val').textContent = 1;

  // Colors render
  const colorsGroup = document.getElementById('modal-colors-group');
  const colorsContainer = document.getElementById('modal-colors');
  colorsContainer.innerHTML = '';
  
  if (prod.colors && prod.colors.length > 0) {
    colorsGroup.style.display = 'flex';
    selectedColor = prod.colors[0].name; // Default first active
    prod.colors.forEach((col, index) => {
      const btn = document.createElement('button');
      btn.className = `swatch-btn ${index === 0 ? 'active' : ''}`;
      btn.style.backgroundColor = col.hex;
      btn.setAttribute('title', col.name);
      btn.addEventListener('click', () => {
        document.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = col.name;
      });
      colorsContainer.appendChild(btn);
    });
  } else {
    colorsGroup.style.display = 'none';
    selectedColor = '';
  }

  // Sizes/Variants render
  const sizesGroup = document.getElementById('modal-sizes-group');
  const sizesContainer = document.getElementById('modal-sizes');
  const sizesLabel = document.getElementById('modal-sizes-label');
  sizesContainer.innerHTML = '';

  if (prod.sizes && prod.sizes.length > 0) {
    sizesGroup.style.display = 'flex';
    sizesLabel.textContent = prod.category === 'Electronics' ? 'Select Connection' : 'Select Size';
    selectedSize = prod.sizes[0]; // Default first active
    prod.sizes.forEach((s, index) => {
      const btn = document.createElement('button');
      btn.className = `size-btn ${index === 0 ? 'active' : ''}`;
      btn.textContent = s;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = s;
      });
      sizesContainer.appendChild(btn);
    });
  } else {
    sizesGroup.style.display = 'none';
    selectedSize = '';
  }

  // Images setup
  const mainImg = document.getElementById('modal-main-img');
  mainImg.src = prod.image;

  const thumbnailsRow = document.getElementById('modal-thumbnails');
  thumbnailsRow.innerHTML = '';
  
  if (prod.additionalImages && prod.additionalImages.length > 1) {
    prod.additionalImages.forEach((img, idx) => {
      const thumb = document.createElement('div');
      thumb.className = `thumbnail-item ${idx === 0 ? 'active' : ''}`;
      thumb.innerHTML = `<img src="${img}" alt="${prod.name} gallery image ${idx+1}">`;
      thumb.addEventListener('click', () => {
        document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImg.src = img;
      });
      thumbnailsRow.appendChild(thumb);
    });
  }

  // Display Modal
  modal.classList.add('open');
  lucide.createIcons();
}

function closeQuickView() {
  document.getElementById('quickview-modal').classList.remove('open');
}

// Compare Engine Logic
function handleCompareCheckbox(event, productId) {
  const isChecked = event.target.checked;
  const index = comparedProducts.indexOf(productId);

  if (isChecked) {
    if (comparedProducts.length >= 3) {
      event.target.checked = false;
      showToast('You can compare a maximum of 3 items at once.', 'error');
      return;
    }
    if (index === -1) {
      comparedProducts.push(productId);
      showToast('Added to comparison', 'info');
    }
  } else {
    if (index !== -1) {
      comparedProducts.splice(index, 1);
      showToast('Removed from comparison', 'info');
    }
  }

  localStorage.setItem('aura_compare', JSON.stringify(comparedProducts));
  renderComparisonBar();
}

function clearComparedProducts() {
  comparedProducts = [];
  localStorage.setItem('aura_compare', JSON.stringify(comparedProducts));
  renderComparisonBar();
  
  // Uncheck all boxes
  renderProducts();
}

function renderComparisonBar() {
  const bar = document.getElementById('comparison-bar');
  const strip = document.getElementById('compare-thumbnails');
  const countSpan = document.getElementById('compare-count');
  
  strip.innerHTML = '';

  if (comparedProducts.length === 0) {
    bar.classList.remove('open');
    return;
  }

  countSpan.textContent = comparedProducts.length;

  comparedProducts.forEach(id => {
    const p = products.find(prod => prod.id === id);
    if (!p) return;

    const thumb = document.createElement('div');
    thumb.className = 'compare-thumb-item';
    thumb.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <span>${p.name.split(' ').slice(0,2).join(' ')}</span>
      <button class="remove-compare-pill" onclick="removeComparedProduct(${p.id})" aria-label="Remove comparison"><i data-lucide="x"></i></button>
    `;
    strip.appendChild(thumb);
  });

  bar.classList.add('open');
  lucide.createIcons();
}

function removeComparedProduct(productId) {
  comparedProducts = comparedProducts.filter(id => id !== productId);
  localStorage.setItem('aura_compare', JSON.stringify(comparedProducts));
  renderComparisonBar();
  renderProducts();
}

// Compare Modal rendering & opening
function openCompareModal() {
  const modal = document.getElementById('compare-modal');
  const table = document.getElementById('compare-table');
  table.innerHTML = '';

  const prods = comparedProducts.map(id => products.find(p => p.id === id)).filter(Boolean);
  if (prods.length === 0) return;

  // Compile unique keys of specifications
  const allSpecsKeys = new Set();
  prods.forEach(p => {
    Object.keys(p.specs).forEach(k => allSpecsKeys.add(k));
  });

  // Assemble HTML structures dynamically
  let html = '<thead><tr><th>Features / Details</th>';
  prods.forEach(p => {
    html += `
      <th>
        <div class="product-header-cell">
          <img src="${p.image}" alt="${p.name}">
          <h4>${p.name}</h4>
          <span style="font-weight:700;">$${p.price.toFixed(2)}</span>
          ${p.inStock ? 
            `<button class="btn primary-btn" style="padding: 4px 10px; font-size:12px;" onclick="addToCart(${p.id}, 1)">Add to Cart</button>` : 
            `<button class="btn outline-btn" style="padding: 4px 10px; font-size:12px;" disabled>Sold Out</button>`
          }
        </div>
      </th>
    `;
  });
  html += '</tr></thead><tbody>';

  // Category Row
  html += '<tr><td>Category</td>';
  prods.forEach(p => html += `<td>${p.category}</td>`);
  html += '</tr>';

  // Rating Row
  html += '<tr><td>Rating</td>';
  prods.forEach(p => {
    html += `<td>${p.rating} / 5 (${p.reviewsCount} reviews)</td>`;
  });
  html += '</tr>';

  // Stock status
  html += '<tr><td>Availability</td>';
  prods.forEach(p => {
    html += `<td>${p.inStock ? '<span style="color:var(--color-success); font-weight:600;">In Stock</span>' : '<span style="color:var(--color-danger); font-weight:600;">Out of Stock</span>'}</td>`;
  });
  html += '</tr>';

  // Specifications
  allSpecsKeys.forEach(key => {
    html += `<tr><td>${key}</td>`;
    prods.forEach(p => {
      html += `<td>${p.specs[key] || '-'}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody>';
  table.innerHTML = html;

  modal.classList.add('open');
}

// Toast Notifications System
function showToast(message, type = 'info') {
  const stack = document.getElementById('toast-stack');
  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type}`;

  let icon = 'info';
  if (type === 'success') icon = 'check-circle-2';
  if (type === 'error') icon = 'alert-triangle';

  toast.innerHTML = `
    <i data-lucide="${icon}"></i>
    <span>${message}</span>
    <button class="toast-close-btn" aria-label="Close Notification"><i data-lucide="x"></i></button>
  `;

  toast.querySelector('.toast-close-btn').addEventListener('click', () => {
    toast.remove();
  });

  // Append toast
  stack.appendChild(toast);
  lucide.createIcons();

  // Self-destroy
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// Checkout simulation
function processCheckout() {
  const checkoutBtn = document.getElementById('checkout-btn');
  const originalHtml = checkoutBtn.innerHTML;

  checkoutBtn.setAttribute('disabled', 'true');
  checkoutBtn.innerHTML = '<span style="opacity: 0.8;">Processing...</span>';

  setTimeout(() => {
    // Clear cart
    cart = [];
    localStorage.setItem('aura_cart', JSON.stringify(cart));
    updateCartCounters();
    renderCart();

    // Close Cart Drawer
    document.getElementById('cart-drawer').classList.remove('open');

    // Success Toast
    showToast('Order placed successfully! Thank you for shopping with AURA.', 'success');

    // Re-enable and reset button
    checkoutBtn.removeAttribute('disabled');
    checkoutBtn.innerHTML = originalHtml;
  }, 1500);
}

// ==========================================================================
// Authentication Rendering & Helper Functions
// ==========================================================================
function renderAuthWidget() {
  const container = document.getElementById('user-auth-widget');
  const storefrontLayout = document.getElementById('storefront-layout');
  const loginPageLayout = document.getElementById('login-page-layout');
  
  if (!container) return;

  if (currentUser) {
    // Show storefront and hide login page
    if (storefrontLayout) storefrontLayout.style.display = 'block';
    if (loginPageLayout) loginPageLayout.style.display = 'none';

    container.innerHTML = `
      <button class="user-avatar-btn" id="avatar-btn" aria-label="User Account Menu" onclick="toggleUserDropdown(event)">
        ${currentUser.avatar}
      </button>
      <div class="user-dropdown-menu" id="user-dropdown">
        <div class="dropdown-user-info">
          <div class="dropdown-user-name">${currentUser.name}</div>
          <div class="dropdown-user-email">${currentUser.email}</div>
        </div>
        <button class="dropdown-item" onclick="handleMockAction('Profile')">
          <i data-lucide="user"></i> My Profile
        </button>
        <button class="dropdown-item" onclick="handleMockAction('Orders')">
          <i data-lucide="shopping-bag"></i> Order History
        </button>
        <div class="dropdown-divider"></div>
        <button class="dropdown-item logout-btn" onclick="handleLogout()">
          <i data-lucide="log-out"></i> Log Out
        </button>
      </div>
    `;
  } else {
    // Hide storefront and show login page
    if (storefrontLayout) storefrontLayout.style.display = 'none';
    if (loginPageLayout) loginPageLayout.style.display = 'flex';

    container.innerHTML = '';
  }
  lucide.createIcons();
}

function toggleUserDropdown(event) {
  event.stopPropagation();
  const dropdown = document.getElementById('user-dropdown');
  if (dropdown) {
    dropdown.classList.toggle('open');
  }
}

function handleLogout() {
  const oldName = currentUser.name;
  currentUser = null;
  localStorage.removeItem('aura_user');
  renderAuthWidget();
  showToast(`Logged out successfully. Goodbye, ${oldName}!`, 'info');
}

function handleMockAction(type) {
  showToast(`"${type}" page is a mock demo feature.`, 'info');
  const dropdown = document.getElementById('user-dropdown');
  if (dropdown) dropdown.classList.remove('open');
}

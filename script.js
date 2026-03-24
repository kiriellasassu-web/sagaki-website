// Product Database
const products = [
  // DIGITAL SCALES - Using actual product images from assets
  {
    id: 1,
    name: "Alpha ACS - C - 670",
    category: "Digital Scale",
    price: 35000,
    image: "assets/image/product/scale/digital scale/alpha-asc.jpg",
    images: ["assets/image/product/scale/digital scale/alpha-asc.jpg"],
    description: "Professional digital scale with high precision measurement. Ideal for retail and commercial use."
  },
  {
    id: 2,
    name: "Alpha Batti 15Kg",
    category: "Digital Scale",
    price: 28000,
    image: "assets/image/product/scale/digital scale/Alpha-Batti-1.jpg",
    images: ["assets/image/product/scale/digital scale/Alpha-Batti-1.jpg", "assets/image/product/scale/digital scale/alpha batti-2.jpg"],
    description: "Compact 15kg battery-powered scale perfect for small businesses and stalls."
  },
  {
    id: 3,
    name: "ALPHA T-1 15KG",
    category: "Digital Scale",
    price: 32000,
    image: "assets/image/product/scale/digital scale/Alpha-T-1.jpg",
    images: ["assets/image/product/scale/digital scale/Alpha-T-1.jpg", "assets/image/product/scale/digital scale/alpha-t-1-2.jpg"],
    description: "Advanced digital scale with LCD display and durable construction."
  },
  {
    id: 4,
    name: "ALPHA T-10 15KG",
    category: "Digital Scale",
    price: 34000,
    image: "assets/image/product/scale/digital scale/alpha-t10.jpg",
    images: ["assets/image/product/scale/digital scale/alpha-t10.jpg"],
    description: "Heavy-duty 15kg scale with automatic shutoff and multiple weighing modes."
  },
  {
    id: 5,
    name: "ALPHA T-30",
    category: "Digital Scale",
    price: 45000,
    image: "assets/image/product/scale/digital scale/alpha-t30.jpg",
    images: ["assets/image/product/scale/digital scale/alpha-t30.jpg", "assets/image/product/scale/digital scale/alpha-t30-1.jpg"],
    description: "Premium 30kg capacity scale with stainless steel platform."
  },
  {
    id: 6,
    name: "ALPHA T-9 15KG",
    category: "Digital Scale",
    price: 30000,
    image: "assets/image/product/scale/digital scale/Alpha-T9.jpg",
    images: ["assets/image/product/scale/digital scale/Alpha-T9.jpg", "assets/image/product/scale/digital scale/alpha-t9-2.jpg", "assets/image/product/scale/digital scale/alpha-t9-3.jpg"],
    description: "Cost-effective digital scale for general retail use."
  },
  {
    id: 7,
    name: "APEX ACS A RED 15KG",
    category: "Digital Scale",
    price: 33000,
    image: "assets/image/product/scale/digital scale/apex-acs-red.png",
    images: ["assets/image/product/scale/digital scale/apex-acs-red.png"],
    description: "Eye-catching red digital scale with professional features."
  },
  {
    id: 8,
    name: "Aqua – T15 15Kg",
    category: "Digital Scale",
    price: 31000,
    image: "assets/image/product/scale/digital scale/aqua-t15kg (1).png",
    images: ["assets/image/product/scale/digital scale/aqua-t15kg (1).png", "assets/image/product/scale/digital scale/aqua-t15kg (2).png"],
    description: "Water-resistant digital scale for wet environments."
  },
  {
    id: 9,
    name: "Canter-ST-918",
    category: "Digital Scale",
    price: 38000,
    image: "assets/image/product/scale/digital scale/Canter-ST-918.png",
    images: ["assets/image/product/scale/digital scale/Canter-ST-918.png"],
    description: "Industrial-grade digital scale with multiple weighing modes."
  },
  {
    id: 10,
    name: "CASHIOR 30Kg",
    category: "Digital Scale",
    price: 42000,
    image: "assets/image/product/scale/digital scale/Cashior30Kg.jpg",
    images: ["assets/image/product/scale/digital scale/Cashior30Kg.jpg", "assets/image/product/scale/digital scale/Cashior30Kg1.jpg", "assets/image/product/scale/digital scale/Cashior30Kg2.jpg"],
    description: "30kg capacity scale perfect for supermarkets and markets."
  },
  {
    id: 11,
    name: "NARITA 15KG",
    category: "Digital Scale",
    price: 29000,
    image: "assets/image/product/scale/digital scale/narita-15kg (1).png",
    images: ["assets/image/product/scale/digital scale/narita-15kg (1).png", "assets/image/product/scale/digital scale/narita-15kg (2).png", "assets/image/product/scale/digital scale/narita-15kg (3).png"],
    description: "Reliable 15kg scale with clear display and fast response time."
  },

  // BILL PRINTING SCALES
  {
    id: 12,
    name: "ALPHA 30KG ES RP - 31",
    category: "Bill Printing Scale",
    price: 65000,
    image: "assets/image/product/scale/bill printing/alpha 30kg es rp.png",
    images: ["assets/image/product/scale/bill printing/alpha 30kg es rp.png", "assets/image/product/scale/bill printing/alpha 30kg es rp1.jpg"],
    description: "Advanced 30kg scale with integrated bill printing. Ideal for supermarkets and retail shops."
  },
  {
    id: 13,
    name: "ALPHA 30KG RP - 30",
    category: "Bill Printing Scale",
    price: 60000,
    image: "assets/image/product/scale/bill printing/alpha 30kg rp.png",
    images: ["assets/image/product/scale/bill printing/alpha 30kg rp.png", "assets/image/product/scale/bill printing/alpha 30kg rp1.jpg"],
    description: "Professional bill printing scale with thermal printer for quick invoicing."
  },
  {
    id: 14,
    name: "BUDRY MFD-51 15Kg",
    category: "Bill Printing Scale",
    price: 55000,
    image: "assets/image/product/scale/bill printing/budry mfd 15kg (1).jpg",
    images: [
      "assets/image/product/scale/bill printing/budry mfd 15kg (1).jpg",
      "assets/image/product/scale/bill printing/budry mfd 15kg (2).jpg",
      "assets/image/product/scale/bill printing/budry mfd 15kg (3).jpeg",
      "assets/image/product/scale/bill printing/budry mfd 15kg (4).png"
    ],
    description: "Compact 15kg bill printing scale with reliable thermal printer."
  },
  {
    id: 15,
    name: "FASHION FBS 907 30Kg",
    category: "Bill Printing Scale",
    price: 62000,
    image: "assets/image/product/scale/bill printing/budry mfd 15kg (1).jpg",
    images: ["assets/image/product/scale/bill printing/budry mfd 15kg (1).jpg"],
    description: "Stylish 30kg scale with high-speed bill printing and LCD display."
  },

  // LABEL PRINTING SCALES
  {
    id: 16,
    name: "ALPHA 15KG LB - 15",
    category: "Label Printing Scale",
    price: 48000,
    image: "assets/image/product/scale/label printing/alpha1 (1).jpg",
    images: ["assets/image/product/scale/label printing/alpha1 (1).jpg", "assets/image/product/scale/label printing/alpha1 (2).jpg"],
    description: "15kg label printing scale perfect for supermarkets and food stores."
  },
  {
    id: 17,
    name: "BUDRY ABD 86 15KG",
    category: "Label Printing Scale",
    price: 50000,
    image: "assets/image/product/scale/label printing/budry ABD 15KG (1).jpg",
    images: [
      "assets/image/product/scale/label printing/budry ABD 15KG (1).jpg",
      "assets/image/product/scale/label printing/budry ABD 15KG (2).jpg",
      "assets/image/product/scale/label printing/budry ABD 15KG (3).jpg",
      "assets/image/product/scale/label printing/budry ABD 15KG (4).jpg"
    ],
    description: "Advanced 15kg label printing scale with multiple label templates."
  },
  {
    id: 18,
    name: "BUDRY ABD 90 30KG",
    category: "Label Printing Scale",
    price: 58000,
    image: "assets/image/product/scale/label printing/budry ABD 30kg (1).jpg",
    images: [
      "assets/image/product/scale/label printing/budry ABD 30kg (1).jpg",
      "assets/image/product/scale/label printing/budry ABD 30kg (2).jpg",
      "assets/image/product/scale/label printing/budry ABD 30kg (3).jpg"
    ],
    description: "Heavy-duty 30kg label printing scale for high-volume operations."
  },
  {
    id: 19,
    name: "SELECT LABEL PRINTING SCALE 30Kg",
    category: "Label Printing Scale",
    price: 55000,
    image: "assets/image/product/scale/label printing/30kg-Label-Printing-Scales-Digit.jpg",
    images: ["assets/image/product/scale/label printing/30kg-Label-Printing-Scales-Digit.jpg"],
    description: "Durable 30kg label printing scale with easy-to-use interface."
  },

  // ECR (CASH REGISTERS)
  {
    id: 20,
    name: "SAGAKI ECR",
    category: "Electronic Cash Register",
    price: 85000,
    image: "assets/image/product/ecr/sagaki1.jpg",
    images: ["assets/image/product/ecr/sagaki1.jpg", "assets/image/product/ecr/sagaki2.jpg"],
    description: "Professional electronic cash register from SAGAKI with modern features and reliable performance."
  },
  {
    id: 21,
    name: "Zamico ECR Black",
    category: "Electronic Cash Register",
    price: 75000,
    image: "assets/image/product/ecr/Zamico ECR Black Front.png",
    images: [
      "assets/image/product/ecr/Zamico ECR Black Front.png",
      "assets/image/product/ecr/Zamico ECR Black Open.png",
      "assets/image/product/ecr/Zamico ECR Black Side.png"
    ],
    description: "Sleek black ECR with advanced features, compact design and reliable drawer mechanism."
  },
  {
    id: 22,
    name: "Zamico ECR White",
    category: "Electronic Cash Register",
    price: 75000,
    image: "assets/image/product/ecr/zamico ecr white.png",
    images: ["assets/image/product/ecr/zamico ecr white.png", "assets/image/product/ecr/zamico white.jpg"],
    description: "Clean white ECR with same professional features as the black model."
  }
];

// State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentProduct = null;
let currentImageIndex = 0;

// Utility Functions
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
}

function saveFavorites() {
  localStorage.setItem('favorites', JSON.stringify(favorites));
  updateFavoritesUI();
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR' }).format(price);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  renderProducts();
  renderHotProducts();
  updateCartUI();
  updateFavoritesUI();
  setupEventListeners();
  setupPredictiveSearch();
  
  // Add Bootstrap Icons
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css';
  document.head.appendChild(link);
});

function setupEventListeners() {
  // Product modal
  document.getElementById('addToCartBtn').addEventListener('click', addCurrentProductToCart);
  document.getElementById('addToFavBtn').addEventListener('click', toggleCurrentProductFavorite);
  document.getElementById('prevImg').addEventListener('click', prevImage);
  document.getElementById('nextImg').addEventListener('click', nextImage);
  
  // Checkout
  document.getElementById('checkoutBtn').addEventListener('click', checkout);
}

// Render product cards
function renderProducts() {
  const container = document.querySelector('.products .row');
  if (!container) return;
  
  container.innerHTML = products.map(product => `
    <div class="col-md-6 col-lg-4 col-xl-3">
      <div class="card product-card h-100 shadow-sm">
        <div class="product-image-wrapper position-relative">
          <img src="${product.image}" class="card-img-top" alt="${product.name}" 
               onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'">
          <button class="btn btn-sm btn-light position-absolute top-2 end-2 favorite-btn" 
                  data-product-id="${product.id}"
                  title="Add to favorites">
            <i class="bi bi-heart"></i>
          </button>
        </div>
        <div class="card-body d-flex flex-column">
          <p class="card-title fw-bold mb-1">${product.name}</p>
          <p class="text-muted small mb-2">${product.category}</p>
          <p class="text-primary fw-bold mb-3">${formatPrice(product.price)}</p>
          <p class="card-text small text-muted flex-grow-1 mb-3">${product.description.substring(0, 80)}...</p>
          <div class="gap-2 d-flex">
            <button class="btn btn-sm btn-primary flex-grow-1" data-product-id="${product.id}" onclick="openProductModal(${product.id})">
              <i class="bi bi-eye"></i> View
            </button>
            <button class="btn btn-sm btn-outline-primary" data-product-id="${product.id}" onclick="quickAddToCart(${product.id})">
              <i class="bi bi-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add event listeners to favorite buttons
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const productId = parseInt(this.dataset.productId);
      toggleFavorite(productId);
      updateFavoriteBtnUI();
    });
  });
  
  updateFavoriteBtnUI();
}

function updateFavoriteBtnUI() {
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    const productId = parseInt(btn.dataset.productId);
    if (favorites.includes(productId)) {
      btn.classList.add('active');
      btn.innerHTML = '<i class="bi bi-heart-fill"></i>';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '<i class="bi bi-heart"></i>';
    }
  });
}

// Render hot products on homepage
function renderHotProducts() {
  const container = document.getElementById('hotProductsContainer');
  if (!container) return;
  
  // Select hot products (first 8 products)
  const hotProducts = products.slice(0, 8);
  
  container.innerHTML = hotProducts.map(product => `
    <div class="col-md-6 col-lg-4 col-xl-3">
      <div class="card product-card h-100 shadow-sm">
        <div class="product-image-wrapper position-relative">
          <img src="${product.image}" class="card-img-top" alt="${product.name}" 
               onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'">
          <div class="hot-badge">HOT</div>
          <button class="btn btn-sm btn-light position-absolute top-2 end-2 favorite-btn" 
                  data-product-id="${product.id}"
                  title="Add to favorites">
            <i class="bi bi-heart"></i>
          </button>
        </div>
        <div class="card-body d-flex flex-column">
          <p class="card-title fw-bold mb-1">${product.name}</p>
          <p class="text-muted small mb-2">${product.category}</p>
          <p class="text-primary fw-bold mb-3">${formatPrice(product.price)}</p>
          <p class="card-text small text-muted flex-grow-1 mb-3">${product.description.substring(0, 80)}...</p>
          <div class="gap-2 d-flex">
            <button class="btn btn-sm btn-primary flex-grow-1" data-product-id="${product.id}" onclick="openProductModal(${product.id})">
              <i class="bi bi-eye"></i> View
            </button>
            <button class="btn btn-sm btn-outline-primary" data-product-id="${product.id}" onclick="quickAddToCart(${product.id})">
              <i class="bi bi-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add event listeners to favorite buttons
  document.querySelectorAll('#hotProductsContainer .favorite-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const productId = parseInt(this.dataset.productId);
      toggleFavorite(productId);
      updateHotProductsFavoriteBtnUI();
    });
  });
  
  updateHotProductsFavoriteBtnUI();
}

function updateHotProductsFavoriteBtnUI() {
  document.querySelectorAll('#hotProductsContainer .favorite-btn').forEach(btn => {
    const productId = parseInt(btn.dataset.productId);
    if (favorites.includes(productId)) {
      btn.classList.add('active');
      btn.innerHTML = '<i class="bi bi-heart-fill"></i>';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '<i class="bi bi-heart"></i>';
    }
  });
}

// Open product modal
function openProductModal(productId) {
  currentProduct = products.find(p => p.id === productId);
  currentImageIndex = 0;
  
  if (currentProduct) {
    document.getElementById('productTitle').textContent = currentProduct.name;
    document.getElementById('productName').textContent = currentProduct.name;
    document.getElementById('productCategory').textContent = currentProduct.category;
    document.getElementById('productPrice').textContent = formatPrice(currentProduct.price);
    document.getElementById('productDescription').textContent = currentProduct.description;
    document.getElementById('quantity').value = 1;
    
    // Display first image
    displayProductImage();
    
    // Update favorite button
    const favBtn = document.getElementById('addToFavBtn');
    if (favorites.includes(currentProduct.id)) {
      favBtn.classList.add('active');
      favBtn.innerHTML = '<i class="bi bi-heart-fill"></i> Remove from Favorites';
    } else {
      favBtn.classList.remove('active');
      favBtn.innerHTML = '<i class="bi bi-heart"></i> Add to Favorites';
    }
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
  }
}

function displayProductImage() {
  if (currentProduct && currentProduct.images.length > 0) {
    const imgIndex = currentImageIndex % currentProduct.images.length;
    document.getElementById('productImage').src = currentProduct.images[imgIndex];
  }
}

function prevImage() {
  if (currentProduct && currentProduct.images.length > 0) {
    currentImageIndex = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length;
    displayProductImage();
  }
}

function nextImage() {
  if (currentProduct && currentProduct.images.length > 0) {
    currentImageIndex = (currentImageIndex + 1) % currentProduct.images.length;
    displayProductImage();
  }
}

// Add product to cart
function addCurrentProductToCart() {
  if (currentProduct) {
    const quantity = parseInt(document.getElementById('quantity').value);
    addToCart(currentProduct.id, quantity);
    
    // Show success message
    const btn = document.getElementById('addToCartBtn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="bi bi-check-circle"></i> Added to Cart!';
    setTimeout(() => {
      btn.innerHTML = originalText;
    }, 2000);
  }
}

function quickAddToCart(productId) {
  addToCart(productId, 1);
}

function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }
  
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function updateCartItemQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      saveCart();
    }
  }
}

function updateCartUI() {
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  if (totalItems > 0) {
    cartCount.style.display = 'inline-block';
    cartCount.textContent = totalItems;
  } else {
    cartCount.style.display = 'none';
  }
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="text-center text-muted">Your cart is empty</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="card mb-2">
        <div class="card-body">
          <div class="row align-items-center">
            <div class="col-md-2">
              <img src="${item.image}" alt="${item.name}" class="img-fluid rounded" 
                   onerror="this.src='https://via.placeholder.com/100x100?text=${encodeURIComponent(item.name)}'">
            </div>
            <div class="col-md-4">
              <h6 class="mb-1">${item.name}</h6>
              <p class="text-primary mb-0">${formatPrice(item.price)}</p>
            </div>
            <div class="col-md-3">
              <div class="input-group input-group-sm">
                <button class="btn btn-outline-secondary" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <input type="text" class="form-control text-center" value="${item.quantity}" readonly>
                <button class="btn btn-outline-secondary" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
              </div>
            </div>
            <div class="col-md-2">
              <p class="fw-bold text-end">${formatPrice(item.price * item.quantity)}</p>
            </div>
            <div class="col-md-1">
              <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  cartTotal.textContent = `Total: ${formatPrice(totalPrice)}`;
}

function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  alert(`Order Summary:\n\nItems: ${cart.length}\nTotal: ${formatPrice(totalPrice)}\n\nThank you for your purchase!\n\nYou will receive a confirmation email shortly.`);
  
  // Clear cart
  cart = [];
  saveCart();
  
  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
  if (modal) modal.hide();
}

// Favorites management
function toggleFavorite(productId) {
  if (favorites.includes(productId)) {
    favorites = favorites.filter(id => id !== productId);
  } else {
    favorites.push(productId);
  }
  saveFavorites();
}

function toggleCurrentProductFavorite() {
  if (currentProduct) {
    toggleFavorite(currentProduct.id);
    const favBtn = document.getElementById('addToFavBtn');
    if (favorites.includes(currentProduct.id)) {
      favBtn.classList.add('active');
      favBtn.innerHTML = '<i class="bi bi-heart-fill"></i> Remove from Favorites';
    } else {
      favBtn.classList.remove('active');
      favBtn.innerHTML = '<i class="bi bi-heart"></i> Add to Favorites';
    }
    updateFavoriteBtnUI();
  }
}

function updateFavoritesUI() {
  const favCount = document.getElementById('favCount');
  const favoriteItems = document.getElementById('favoriteItems');
  
  const favCount_num = favorites.length;
  if (favCount_num > 0) {
    favCount.style.display = 'inline-block';
    favCount.textContent = favCount_num;
  } else {
    favCount.style.display = 'none';
  }
  
  if (favorites.length === 0) {
    favoriteItems.innerHTML = '<p class="text-center text-muted">No favorites yet</p>';
  } else {
    const favoriteProducts = products.filter(p => favorites.includes(p.id));
    favoriteItems.innerHTML = favoriteProducts.map(product => `
      <div class="card mb-3">
        <div class="card-body">
          <div class="row align-items-center">
            <div class="col-md-2">
              <img src="${product.image}" alt="${product.name}" class="img-fluid rounded"
                   onerror="this.src='https://via.placeholder.com/100x100?text=${encodeURIComponent(product.name)}'">
            </div>
            <div class="col-md-5">
              <h6 class="mb-1">${product.name}</h6>
              <p class="text-muted small mb-0">${product.category}</p>
              <p class="text-primary fw-bold">${formatPrice(product.price)}</p>
            </div>
            <div class="col-md-5 text-end">
              <button class="btn btn-sm btn-primary" onclick="quickAddToCart(${product.id})">
                <i class="bi bi-cart-plus"></i> Add to Cart
              </button>
              <button class="btn btn-sm btn-outline-danger" onclick="toggleFavorite(${product.id}); updateFavoritesUI();">
                <i class="bi bi-trash"></i> Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  updateFavoriteBtnUI();
}

// Predictive Search Functionality
let currentSuggestionIndex = -1;

function setupPredictiveSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchSuggestions = document.getElementById('searchSuggestions');
  const searchBtn = document.getElementById('searchBtn');
  
  if (!searchInput) return;
  
  // Handle input event for showing suggestions
  searchInput.addEventListener('input', function(e) {
    const query = this.value.toLowerCase().trim();
    
    if (query.length === 0) {
      searchSuggestions.classList.remove('active');
      currentSuggestionIndex = -1;
      return;
    }
    
    // Filter products based on query
    const matches = products.filter(product => 
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    ).slice(0, 6); // Limit to 6 suggestions
    
    if (matches.length === 0) {
      searchSuggestions.innerHTML = '<div class="search-no-results">No products found</div>';
      searchSuggestions.classList.add('active');
      currentSuggestionIndex = -1;
      return;
    }
    
    // Display suggestions
    searchSuggestions.innerHTML = matches.map((product, index) => `
      <div class="suggestion-item" data-product-id="${product.id}" data-index="${index}">
        <i class="bi bi-box suggestion-icon"></i>
        <div class="suggestion-content">
          <div class="suggestion-name">${product.name}</div>
          <div class="suggestion-category">${product.category}</div>
        </div>
        <div class="suggestion-price">${formatPrice(product.price)}</div>
      </div>
    `).join('');
    
    searchSuggestions.classList.add('active');
    currentSuggestionIndex = -1;
    
    // Add click event listeners to suggestions
    document.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', function() {
        const productId = parseInt(this.dataset.productId);
        selectSuggestion(productId, searchInput, searchSuggestions);
      });
    });
  });
  
  // Handle keyboard navigation
  searchInput.addEventListener('keydown', function(e) {
    const suggestions = document.querySelectorAll('.suggestion-item');
    const suggestionsCount = suggestions.length;
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      currentSuggestionIndex = Math.min(currentSuggestionIndex + 1, suggestionsCount - 1);
      updateSuggestionHighlight(suggestions);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      currentSuggestionIndex = Math.max(currentSuggestionIndex - 1, -1);
      updateSuggestionHighlight(suggestions);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (currentSuggestionIndex >= 0 && suggestions[currentSuggestionIndex]) {
        const productId = parseInt(suggestions[currentSuggestionIndex].dataset.productId);
        selectSuggestion(productId, searchInput, searchSuggestions);
      } else if (this.value.trim().length > 0) {
        // Search all products without opening a specific product
        performSearch(this.value);
      }
    } else if (e.key === 'Escape') {
      searchSuggestions.classList.remove('active');
      currentSuggestionIndex = -1;
    }
  });
  
  // Close suggestions when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-input-container') && !e.target.closest('.search-suggestions')) {
      searchSuggestions.classList.remove('active');
      currentSuggestionIndex = -1;
    }
  });
  
  // Handle search button click
  searchBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query.length > 0) {
      performSearch(query);
    }
  });
}

function updateSuggestionHighlight(suggestions) {
  suggestions.forEach((item, index) => {
    item.classList.remove('highlighted');
    if (index === currentSuggestionIndex) {
      item.classList.add('highlighted');
      item.scrollIntoView({ block: 'nearest' });
    }
  });
}

function selectSuggestion(productId, searchInput, searchSuggestions) {
  // Open the product modal
  openProductModal(productId);
  
  // Clear search
  searchInput.value = '';
  searchSuggestions.classList.remove('active');
  currentSuggestionIndex = -1;
}

function performSearch(query) {
  // Navigate to products page if not already there
  if (window.location.pathname.includes('products.html')) {
    // Already on products page - filter products
    const container = document.querySelector('.products .row');
    if (container) {
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );
      
      container.innerHTML = filtered.map(product => `
        <div class="col-md-6 col-lg-4 col-xl-3">
          <div class="card product-card h-100 shadow-sm">
            <div class="product-image-wrapper position-relative">
              <img src="${product.image}" class="card-img-top" alt="${product.name}" 
                   onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'">
              <button class="btn btn-sm btn-light position-absolute top-2 end-2 favorite-btn" 
                      data-product-id="${product.id}"
                      title="Add to favorites">
                <i class="bi bi-heart"></i>
              </button>
            </div>
            <div class="card-body d-flex flex-column">
              <p class="card-title fw-bold mb-1">${product.name}</p>
              <p class="text-muted small mb-2">${product.category}</p>
              <p class="text-primary fw-bold mb-3">${formatPrice(product.price)}</p>
              <p class="card-text small text-muted flex-grow-1 mb-3">${product.description.substring(0, 80)}...</p>
              <div class="gap-2 d-flex">
                <button class="btn btn-sm btn-primary flex-grow-1" data-product-id="${product.id}" onclick="openProductModal(${product.id})">
                  <i class="bi bi-eye"></i> View
                </button>
                <button class="btn btn-sm btn-outline-primary" data-product-id="${product.id}" onclick="quickAddToCart(${product.id})">
                  <i class="bi bi-cart-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `).join('');
      
      // Re-add favorite button listeners
      document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          const productId = parseInt(this.dataset.productId);
          toggleFavorite(productId);
          updateFavoriteBtnUI();
        });
      });
      
      updateFavoriteBtnUI();
    }
  } else {
    // Not on products page - redirect with search query
    window.location.href = 'products.html?search=' + encodeURIComponent(query);
  }
}

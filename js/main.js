// ============================================
// PRODUCT DATA
// ============================================

const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "electronics",
    rating: 4.8,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "electronics",
    rating: 4.9,
    badge: "New",
  },
  {
    id: 3,
    name: "Premium Leather Jacket",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    category: "fashion",
    rating: 4.7,
    badge: "",
  },
  {
    id: 4,
    name: "Minimalist Desk Lamp",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop",
    category: "home",
    rating: 4.5,
    badge: "Sale",
  },
  {
    id: 5,
    name: "Canvas Sneakers",
    price: 64.99,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop",
    category: "fashion",
    rating: 4.6,
    badge: "",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    category: "electronics",
    rating: 4.4,
    badge: "Sale",
  },
  {
    id: 7,
    name: "Ceramic Plant Pot Set",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop",
    category: "home",
    rating: 4.3,
    badge: "",
  },
  {
    id: 8,
    name: "Aviator Sunglasses",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    category: "accessories",
    rating: 4.8,
    badge: "Trending",
  },
  {
    id: 9,
    name: "Mechanical Keyboard",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
    category: "electronics",
    rating: 4.7,
    badge: "",
  },
  {
    id: 10,
    name: "Leather Crossbody Bag",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
    category: "accessories",
    rating: 4.5,
    badge: "New",
  },
  {
    id: 11,
    name: "Scented Candle Collection",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop",
    category: "home",
    rating: 4.6,
    badge: "",
  },
  {
    id: 12,
    name: "Classic Wrist Watch",
    price: 189.99,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
    category: "accessories",
    rating: 4.9,
    badge: "Best Seller",
  },
];

//localStorage

const CART_KEY = "shopvibe_cart";

function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error reading cart from localStorage:", e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.error("Error saving cart to localStorage:", e);
  }
}

function addToCart(product) {
  const cart = getCart();
  const existingIndex = cart.findIndex((item) => item.id === product.id);

  if (existingIndex > -1) {
    // Product already in cart — increment quantity
    cart[existingIndex].quantity += 1;
  } else {
    // New product — add to cart with quantity 1
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  saveCart(cart);
  updateCartBadge();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
  updateCartBadge();
}

function updateQuantity(productId, newQuantity) {
  const cart = getCart();
  const index = cart.findIndex((item) => item.id === productId);

  if (index > -1) {
    if (newQuantity <= 0) {
      // Remove item if quantity is 0 or negative
      cart.splice(index, 1);
    } else {
      cart[index].quantity = newQuantity;
    }
  }

  saveCart(cart);
  updateCartBadge();
}

function clearCart() {
  saveCart([]);
  updateCartBadge();
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartSubtotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function updateCartBadge() {
  const badges = document.querySelectorAll("#cartBadge");
  const count = getCartCount();

  badges.forEach((badge) => {
    if (count > 0) {
      badge.textContent = count > 99 ? "99+" : count;
      badge.classList.remove("hidden");
      // Trigger pulse animation
      badge.classList.add("animate-badge-pulse");
      setTimeout(() => badge.classList.remove("animate-badge-pulse"), 300);
    } else {
      badge.classList.add("hidden");
    }
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMessage");

  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.remove("translate-x-full");
  toast.classList.add("toast-visible");

  // Auto-hide after 2.5 seconds
  clearTimeout(window._toastTimeout);
  window._toastTimeout = setTimeout(() => {
    toast.classList.add("translate-x-full");
    toast.classList.remove("toast-visible");
  }, 2500);
}

function setupMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");

  if (btn && menu) {
    btn.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.add("hidden");
      }
    });
  }
}

function getStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  let html = "";

  for (let i = 0; i < fullStars; i++) {
    html += '<span class="text-yellow-400">★</span>';
  }
  if (hasHalf) {
    html += '<span class="text-yellow-400">★</span>';
  }
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    html += '<span class="text-gray-200">★</span>';
  }

  return html;
}

function formatPrice(price) {
  return "$" + price.toFixed(2);
}

function createProductCard(product, index) {
  const badgeColors = {
    "Best Seller": "bg-amber-500",
    New: "bg-green-500",
    Sale: "bg-red-500",
    Trending: "bg-purple-500",
  };

  const badgeColor = badgeColors[product.badge] || "bg-gray-500";
  const staggerClass = `stagger-${(index % 12) + 1}`;

  return `
        <div class="product-card bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden opacity-0 animate-fade-in-up ${staggerClass}">
            <!-- Product Image -->
            <div class="relative product-image-container aspect-square bg-gray-50">
                <img src="${product.image}" alt="${product.name}"
                    class="product-image w-full h-full object-cover" loading="lazy"
                    onerror="this.src='https://via.placeholder.com/400x400/f1f5f9/94a3b8?text=${encodeURIComponent(product.name)}'">
                ${product.badge ? `<span class="absolute top-3 left-3 ${badgeColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">${product.badge}</span>` : ""}
                <!-- Quick Add Overlay -->
                <div class="absolute inset-0 bg-black/0 hover:bg-black/5 transition-colors duration-300 flex items-end justify-center pb-4">
                    <button onclick="addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")})"
                        class="add-to-cart-btn bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold py-2.5 px-6 rounded-xl shadow-lg transition-all duration-200 active:scale-95 flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                        </svg>
                        Add to Cart
                    </button>
                </div>
            </div>
            <!-- Product Info -->
            <div class="p-4">
                <p class="text-xs text-gray-400 uppercase tracking-wider mb-1">${product.category}</p>
                <h3 class="font-semibold text-gray-900 text-sm leading-snug mb-2 line-clamp-2">${product.name}</h3>
                <div class="flex items-center gap-1 mb-3">
                    ${getStarRating(product.rating)}
                    <span class="text-xs text-gray-400 ml-1">(${product.rating})</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-lg font-bold text-gray-900">${formatPrice(product.price)}</span>
                    <button onclick="addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")})"
                        class="md:hidden bg-brand-600 hover:bg-brand-700 text-white p-2 rounded-lg transition-colors active:scale-95">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// PAGE INITIALIZERS

// LOGIN PAGE ----

function initLoginPage() {
  setupMobileMenu();

  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const toggleBtn = document.getElementById("togglePassword");
  const eyeIcon = document.getElementById("eyeIcon");

  // Toggle password visibility
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const type = passwordInput.type === "password" ? "text" : "password";
      passwordInput.type = type;

      // Swap icon
      if (type === "text") {
        eyeIcon.innerHTML = `
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l18 18"/>
                `;
      } else {
        eyeIcon.innerHTML = `
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                `;
      }
    });
  }

  // Form validation
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailError.classList.remove("hidden");
        emailInput.classList.add("input-error");
        emailInput.parentElement.classList.add("animate-shake");
        setTimeout(
          () => emailInput.parentElement.classList.remove("animate-shake"),
          500,
        );
        isValid = false;
      } else {
        emailError.classList.add("hidden");
        emailInput.classList.remove("input-error");
      }

      // Validate password
      if (passwordInput.value.length < 6) {
        passwordError.classList.remove("hidden");
        passwordInput.classList.add("input-error");
        passwordInput.parentElement.classList.add("animate-shake");
        setTimeout(
          () => passwordInput.parentElement.classList.remove("animate-shake"),
          500,
        );
        isValid = false;
      } else {
        passwordError.classList.add("hidden");
        passwordInput.classList.remove("input-error");
      }

      // If valid, simulate login success
      if (isValid) {
        const btn = document.getElementById("loginBtn");
        btn.innerHTML = `
                    <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Signing in...
                `;
        btn.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
          showToast("Login successful! Redirecting...");
          setTimeout(() => {
            window.location.href = "index.html";
          }, 1500);
        }, 1200);
      }
    });

    // Clear errors on input
    emailInput.addEventListener("input", () => {
      emailError.classList.add("hidden");
      emailInput.classList.remove("input-error");
    });

    passwordInput.addEventListener("input", () => {
      passwordError.classList.add("hidden");
      passwordInput.classList.remove("input-error");
    });
  }
}

// HOME PAGE ----

function initHomePage() {
  setupMobileMenu();
  updateCartBadge();

  const container = document.getElementById("featuredProducts");
  if (container) {
    const featured = PRODUCTS.slice(0, 4);
    container.innerHTML = featured
      .map((p, i) => createProductCard(p, i))
      .join("");
  }
}

/**
 * ---- PRODUCTS PAGE ----
 */
function initProductsPage() {
  setupMobileMenu();
  updateCartBadge();

  const grid = document.getElementById("productGrid");
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const sortFilter = document.getElementById("sortFilter");
  const noResults = document.getElementById("noResults");
  const productCount = document.getElementById("productCount");

  /**
   * Filter, sort, and render products based on current input values.
   */
  function renderProducts() {
    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";
    const category = categoryFilter ? categoryFilter.value : "all";
    const sortBy = sortFilter ? sortFilter.value : "default";

    // Filter products
    let filtered = PRODUCTS.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm);
      const matchesCategory =
        category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    if (productCount) {
      productCount.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? "s" : ""}`;
    }

    // Render or show "no results"
    if (filtered.length === 0) {
      grid.innerHTML = "";
      noResults.classList.remove("hidden");
    } else {
      noResults.classList.add("hidden");
      grid.innerHTML = filtered.map((p, i) => createProductCard(p, i)).join("");
    }
  }

  if (searchInput) searchInput.addEventListener("input", renderProducts);
  if (categoryFilter) categoryFilter.addEventListener("change", renderProducts);
  if (sortFilter) sortFilter.addEventListener("change", renderProducts);

  // Initial render
  renderProducts();
}

/**
 * ---- CART PAGE ----
 */
function initCartPage() {
  setupMobileMenu();
  updateCartBadge();
  renderCart();

  // Clear cart button
  const clearBtn = document.getElementById("clearCartBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear your cart?")) {
        clearCart();
        renderCart();
        showToast("Cart cleared!");
      }
    });
  }

  // Checkout button
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const cart = getCart();
      if (cart.length > 0) {
        showToast("Checkout feature coming soon!");
      }
    });
  }
}

function renderCart() {
  const cart = getCart();
  const cartItemsContainer = document.getElementById("cartItems");
  const emptyCart = document.getElementById("emptyCart");
  const orderSummary = document.getElementById("orderSummary");
  const clearBtn = document.getElementById("clearCartBtn");
  const cartItemCount = document.getElementById("cartItemCount");

  // Update item count text
  const totalItems = getCartCount();
  if (cartItemCount) {
    cartItemCount.textContent = `${totalItems} item${totalItems !== 1 ? "s" : ""} in your cart`;
  }

  if (cart.length === 0) {
    // Show empty state, hide cart items and summary
    if (emptyCart) emptyCart.classList.remove("hidden");
    if (cartItemsContainer) cartItemsContainer.classList.add("hidden");
    if (orderSummary) orderSummary.classList.add("hidden");
    if (clearBtn) clearBtn.classList.add("hidden");
    return;
  }

  // Hide empty state, show cart
  if (emptyCart) emptyCart.classList.add("hidden");
  if (cartItemsContainer) cartItemsContainer.classList.remove("hidden");
  if (orderSummary) orderSummary.classList.remove("hidden");
  if (clearBtn) {
    clearBtn.classList.remove("hidden");
    clearBtn.classList.add("flex");
  }

  // Build cart items HTML
  cartItemsContainer.innerHTML = cart
    .map(
      (item, index) => `
        <div class="cart-item bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 opacity-0 animate-fade-in-up stagger-${index + 1}"
            data-id="${item.id}">
            <div class="flex gap-4 sm:gap-6">
                <!-- Product Image -->
                <div class="w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden">
                    <img src="${item.image}" alt="${item.name}"
                        class="w-full h-full object-cover"
                        onerror="this.src='https://via.placeholder.com/200x200/f1f5f9/94a3b8?text=Product'">
                </div>

                <!-- Product Details -->
                <div class="flex-1 min-w-0">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="font-semibold text-gray-900 text-sm sm:text-base leading-snug">${item.name}</h3>
                            <p class="text-sm text-gray-400 mt-0.5">Unit price: ${formatPrice(item.price)}</p>
                        </div>
                        <!-- Remove Button -->
                        <button onclick="handleRemoveItem(${item.id})"
                            class="text-gray-300 hover:text-red-500 transition-colors p-1 ml-2 flex-shrink-0"
                            title="Remove item" aria-label="Remove ${item.name} from cart">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                        </button>
                    </div>

                    <!-- Quantity & Subtotal -->
                    <div class="flex items-center justify-between mt-4">
                        <!-- Quantity Controls -->
                        <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                            <button onclick="handleQuantityChange(${item.id}, ${item.quantity - 1})"
                                class="qty-btn w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                                aria-label="Decrease quantity">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                                </svg>
                            </button>
                            <span class="w-12 h-9 flex items-center justify-center text-sm font-semibold text-gray-900 bg-gray-50 border-x border-gray-200">
                                ${item.quantity}
                            </span>
                            <button onclick="handleQuantityChange(${item.id}, ${item.quantity + 1})"
                                class="qty-btn w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                                aria-label="Increase quantity">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                                </svg>
                            </button>
                        </div>

                        <!-- Item Subtotal -->
                        <span class="text-base sm:text-lg font-bold text-gray-900">
                            ${formatPrice(item.price * item.quantity)}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `,
    )
    .join("");

  // Update order summary
  updateOrderSummary();
}

function handleQuantityChange(productId, newQuantity) {
  updateQuantity(productId, newQuantity);
  renderCart();
}

function handleRemoveItem(productId) {
  // Find the cart item element and animate it out
  const itemEl = document.querySelector(`.cart-item[data-id="${productId}"]`);
  if (itemEl) {
    itemEl.classList.add("removing");
    setTimeout(() => {
      removeFromCart(productId);
      renderCart();
      showToast("Item removed from cart");
    }, 300);
  } else {
    removeFromCart(productId);
    renderCart();
    showToast("Item removed from cart");
  }
}

function updateOrderSummary() {
  const subtotal = getCartSubtotal();
  const shipping = subtotal >= 50 ? 0 : 9.99; // Free shipping over $50
  const taxRate = 0.08; // 8% tax
  const tax = subtotal * taxRate;
  const total = subtotal + shipping + tax;

  const subtotalEl = document.getElementById("subtotal");
  const shippingEl = document.getElementById("shipping");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("total");

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) {
    shippingEl.textContent = shipping === 0 ? "Free" : formatPrice(shipping);
    shippingEl.className =
      shipping === 0
        ? "font-medium text-green-600"
        : "font-medium text-gray-900";
  }
  if (taxEl) taxEl.textContent = formatPrice(tax);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

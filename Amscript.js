// ============================================
// PRODUCT DATA
// ============================================
const products = [
    {
        id: 1,
        title: "Premium Noise-Cancelling Headphones",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        description: "Experience crystal-clear audio with industry-leading active noise cancellation. Features 40-hour battery life, premium leather ear cushions, and Bluetooth 5.0 connectivity for seamless pairing with all your devices."
    },
    {
        id: 2,
        title: "Advanced Fitness Smart Watch",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        description: "Stay connected and track your health 24/7 with our advanced smartwatch. Features heart rate monitoring, blood oxygen tracking, GPS, 5ATM water resistance, and 14-day battery life."
    },
    {
        id: 3,
        title: "Ultra-Fast USB-C Charging Cable",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1609034227505-5876f6aa4e90?w=400&h=400&fit=crop",
        description: "High-speed charging and data transfer cable with braided nylon durability. Supports up to 240W fast charging and 10Gbps data transfer. 6-foot length with guaranteed 5-year warranty."
    },
    {
        id: 4,
        title: "Waterproof Portable Bluetooth Speaker",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        description: "Take your music anywhere with this rugged, waterproof speaker. 360-degree surround sound, 20-hour battery life, and IPX7 waterproof rating. Perfect for outdoor adventures and travel."
    },
    {
        id: 5,
        title: "Military-Grade Protective Phone Case",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop",
        description: "Drop-tested up to 10 feet. Features reinforced corners, raised screen protection, and premium TPU material. Slim design with precise cutouts for all ports and buttons. Available for all major phone models."
    },
    {
        id: 6,
        title: "Premium Tempered Glass Screen Protector",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
        description: "9H hardness rating provides maximum scratch and drop protection. Oleophobic coating resists fingerprints and smudges. Easy bubble-free installation with alignment guide. Pack of 2."
    },
    {
        id: 7,
        title: "Premium Aluminum Laptop Stand",
        price: 54.99,
        image: "https://images.unsplash.com/photo-1587829191301-4ee94d872cfe?w=400&h=400&fit=crop",
        description: "Ergonomic aluminum stand with 7-level height adjustment. Compatible with all laptops from 10\" to 17\". Promotes better posture and reduces neck strain. Non-slip pads protect your devices."
    },
    {
        id: 8,
        title: "Professional 1080p HD Webcam",
        price: 119.99,
        image: "https://images.unsplash.com/photo-1598080150512-47a4e6eb0b1a?w=400&h=400&fit=crop",
        description: "Full 1080p HD recording at 30fps with wide 90-degree field of view. Built-in dual microphones with noise cancellation. Perfect for streaming, video calls, and content creation. USB plug-and-play."
    }
];

// ============================================
// CART DATA
// ============================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentProduct = null;

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    updateCartCount();
    setupEventListeners();
});

// ============================================
// RENDER PRODUCTS TO GRID
// ============================================
function renderProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-rating">⭐ 4.5/5 (120 reviews)</p>
                <button class="btn-primary" onclick="openModal(${product.id})">View Details</button>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

// ============================================
// MODAL FUNCTIONS
// ============================================
function openModal(productId) {
    // Find the product with this ID
    currentProduct = products.find(p => p.id === productId);
    
    if (currentProduct) {
        // Update modal content
        document.getElementById('modalImage').src = currentProduct.image;
        document.getElementById('modalTitle').textContent = currentProduct.title;
        document.getElementById('modalDescription').textContent = currentProduct.description;
        document.getElementById('modalPrice').textContent = `$${currentProduct.price.toFixed(2)}`;
        document.getElementById('quantityInput').value = 1;
        
        // Show modal
        document.getElementById('productModal').classList.remove('hidden');
    }
}

function closeModal() {
    document.getElementById('productModal').classList.add('hidden');
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
}

// ============================================
// CART FUNCTIONS
// ============================================
function addToCart() {
    if (!currentProduct) return;

    const quantity = parseInt(document.getElementById('quantityInput').value);
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        // If already in cart, increase quantity
        existingItem.quantity += quantity;
    } else {
        // Add new item to cart
        cart.push({
            id: currentProduct.id,
            title: currentProduct.title,
            price: currentProduct.price,
            image: currentProduct.image,
            quantity: quantity
        });
    }
    
    // Save cart to localStorage
    saveCart();
    
    // Show confirmation
    alert(`${currentProduct.title} added to cart!`);
    
    // Close modal
    closeModal();
    
    // Update cart count
    updateCartCount();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartCount();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// ============================================
// CART PAGE FUNCTIONS
// ============================================
function renderCart() {
    const cartContent = document.getElementById('cartContent');
    const emptyCart = document.getElementById('emptyCart');
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartContent.classList.add('hidden');
        emptyCart.classList.remove('hidden');
        return;
    }
    
    emptyCart.classList.add('hidden');
    cartContent.classList.remove('hidden');
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
                <p class="cart-item-title">${item.title}</p>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                <p class="cart-item-quantity">Quantity: ${item.quantity}</p>
                <p style="color: #ff9900; font-weight: bold;">Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItemDiv);
    });
    
    // Calculate totals
    calculateTotal();
}

function calculateTotal() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// ============================================
// NAVIGATION
// ============================================
function setupEventListeners() {
    document.getElementById('homeBtn').addEventListener('click', goHome);
    document.getElementById('cartBtn').addEventListener('click', goCart);
}

function goHome() {
    document.getElementById('homePage').classList.remove('hidden');
    document.getElementById('cartPage').classList.add('hidden');
    document.getElementById('homeBtn').classList.add('active');
    document.getElementById('cartBtn').classList.remove('active');
}

function goCart() {
    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('cartPage').classList.remove('hidden');
    document.getElementById('homeBtn').classList.remove('active');
    document.getElementById('cartBtn').classList.add('active');
    renderCart();
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
document.getElementById('searchInput')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = products.filter(product => 
        product.title.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
});
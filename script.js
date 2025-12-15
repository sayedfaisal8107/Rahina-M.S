// --- 1. Data Definitions ---

// Product Data (15 items) with INR Prices, Image URLs, and Ratings
const products = [
    { id: 1, name: "The Velvet Evening Abaya", price: 15199, image: "abaya2.jpg", rating: 4.5, reviews: 45 },
    { id: 2, name: "Classic Black Modesty Abaya", price: 9999, image: "abaya.jpg", rating: 4.8, reviews: 120 },
    { id: 3, name: "Desert Rose Embroidery Abaya", price: 16840, image: "abaya7.jpg", rating: 4.2, reviews: 22 },
    { id: 4, name: "Pearl Trimmed Open Abaya", price: 12479, image: "abaya3.jpg", rating: 4.6, reviews: 88 },
    { id: 5, name: "Navy Blue Everyday Abaya", price: 7600, image: "abaya6.jpg", rating: 3.9, reviews: 150 },
    { id: 6, name: "Silk Crepe Butterfly Abaya", price: 19999, image: "abaya4.jpg", rating: 5.0, reviews: 12 },
    { id: 7, name: "Two-Tone Geometric Abaya", price: 13260, image: "abaya8.jpg", rating: 4.4, reviews: 60 },
    { id: 8, name: "Emerald Green Formal Abaya", price: 15920, image: "14.jpg", rating: 4.7, reviews: 35 },
    { id: 9, name: "Floral Lace Detail Abaya", price: 14040, image: "10.jpg", rating: 4.3, reviews: 75 },
    { id: 10, name: "Simple Pleated Grey Abaya", price: 8800, image: "48.jpg", rating: 4.1, reviews: 95 },
    { id: 11, name: "Cuff Button Detail Abaya", price: 10879, image: "51.jpg", rating: 4.9, reviews: 15 },
    { id: 12, name: "Linen Lightweight Abaya", price: 7120, image: "55.jpg", rating: 3.8, reviews: 200 },
    { id: 13, name: "Hooded Casual Abaya", price: 11200, image: "22.jpg", rating: 4.0, reviews: 55 },
    { id: 14, name: "Beige Shawl Collar Abaya", price: 17640, image: "21.jpg", rating: 4.7, reviews: 30 },
    { id: 15, name: "Modest Maternity Abaya", price: 12800, image: "66.jpg", rating: 4.5, reviews: 40 },
];

// Review data for the bottom review section
const productReviews = {
    generalReviews: [
        { name: "Sana K.", rating: 5, text: "The delivery was fast and the quality exceeded my expectations. Elegant and modest." },
        { name: "Amina R.", rating: 4, text: "I bought the Navy Blue Abaya. Good fabric, but I wish they had more color options." },
        { name: "Laila H.", rating: 5, text: "Fantastic service! The Desert Rose Abaya is a showstopper." },
    ]
};

// --- 2. Cart and Global State ---

let cart = []; 
const TAX_RATE = 0.18; 


// --- 3. Helper Functions ---

/**
 * Generates star icons HTML based on a rating value.
 * @param {number} rating - The numerical rating (e.g., 4.5).
 * @returns {string} HTML string of star icons.
 */
function getStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.25 && rating % 1 <= 0.75;
    const emptyStars = 5 - Math.ceil(rating);

    let starsHtml = '';

    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star"></i>';
    }
    return starsHtml;
}

/**
 * Helper for formatting price in INR.
 */
const formatINR = (amount) => `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;


/**
 * Updates the Cart Count in the header and triggers billing update.
 */
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
    
    updateBilling();
}

/**
 * Calculates and updates the billing details (Subtotal, Tax, Total).
 */
function updateBilling() {
    const subtotal = cart.reduce((sum, cartItem) => {
        const product = products.find(p => p.id === cartItem.id);
        return sum + (product ? product.price * cartItem.quantity : 0);
    }, 0);

    const taxAmount = subtotal * TAX_RATE;
    const totalPayable = subtotal + taxAmount;

    // Update summary totals
    document.getElementById('subtotal').textContent = formatINR(subtotal);
    document.getElementById('tax-amount').textContent = formatINR(taxAmount);
    document.getElementById('total-payable').textContent = formatINR(totalPayable);

    // Update the detailed list of items
    const cartList = document.getElementById('cart-items-list');
    cartList.innerHTML = ''; 

    if (cart.length === 0) {
        cartList.innerHTML = '<li style="justify-content: center; font-style: italic;">Your cart is empty. Start shopping!</li>';
    } else {
        cart.forEach(cartItem => {
            const product = products.find(p => p.id === cartItem.id);
            if (product) {
                const itemTotal = product.price * cartItem.quantity;
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <span>${product.name} (x${cartItem.quantity})</span>
                    <span>
                        <button class="remove-btn" onclick="removeItemFromCart(${product.id})" title="Remove/Decrease Quantity"><i class="fas fa-minus-circle"></i></button>
                        ${formatINR(itemTotal)}
                    </span>
                `;
                cartList.appendChild(listItem);
            }
        });
    }
}


// --- 4. Product/Review Rendering Functions ---

/**
 * Renders all product cards onto the grid. (Image Path Fix is here)
 */
function renderProducts() {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="./${product.image}" alt="${product.name}" class="product-image">
            
            <h3>${product.name}</h3>
            
            <div class="reviews">
                <span class="stars">${getStars(product.rating)}</span>
                <span class="review-count">(${product.reviews} Reviews)</span>
            </div>
            
            <p class="price">${formatINR(product.price)}</p>
            <div class="product-actions">
                <button class="detail-btn" onclick="viewDetail(${product.id})">View Detail</button>
                <button class="add-to-cart" data-id="${product.id}" onclick="addToCart(this)">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="add-to-wishlist" data-id="${product.id}" onclick="addToWishlist(this)">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `).join('');
}


/**
 * Renders the customer reviews for the dedicated section.
 */
function renderReviews() {
    const reviewsContainer = document.getElementById('reviews-container');
    reviewsContainer.innerHTML = (productReviews.generalReviews || []).map(review => {
        const stars = getStars(review.rating);
        
        return `
            <div class="review-card">
                <div class="review-header">
                    <span class="review-name">${review.name}</span>
                    <span class="review-rating">${stars}</span>
                </div>
                <p class="review-text">"${review.text}"</p>
            </div>
        `;
    }).join('');
}


// --- 5. Interaction Logic (Cart, Wishlist, Checkout) ---

/**
 * Adds a product to the cart array.
 * @param {HTMLElement} buttonElement - The button clicked.
 */
function addToCart(buttonElement) {
    const productId = parseInt(buttonElement.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    alert(`Added 1 x "${product.name}" to your cart!`);
    updateCartCount();
}

/**
 * Removes an item from the cart or reduces its quantity.
 * @param {number} productId - The ID of the product to remove.
 */
function removeItemFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
        } else {
            cart.splice(itemIndex, 1); 
        }
    }
    updateCartCount(); 
}

/**
 * Toggles the visibility of the checkout section.
 */
function toggleCheckout() {
    const checkoutSection = document.getElementById('checkout-section');
    const isVisible = checkoutSection.style.display === 'block';

    if (isVisible) {
        checkoutSection.style.display = 'none';
    } else {
        updateBilling();
        checkoutSection.style.display = 'block';
        checkoutSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Handles the payment process.
 */
function handlePayment() {
    const totalElement = document.getElementById('total-payable');
    const totalText = totalElement.textContent.replace('₹', '').replace(/,/g, '');
    const total = parseFloat(totalText);
    
    if (cart.length > 0 && total > 0) {
        const totalFormatted = total.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        alert(`Payment successful! Total amount paid: ₹${totalFormatted}. Thank you for shopping with Modesty Abayas!`);
        
        cart = [];
        updateCartCount();
        
        document.getElementById('checkout-section').style.display = 'none';
    } else {
        alert("Your cart is empty. Please add items before proceeding to payment.");
    }
}

/**
 * Handles the wishlist interaction.
 * @param {HTMLElement} buttonElement - The button clicked.
 */
function addToWishlist(buttonElement) {
    const productId = buttonElement.getAttribute('data-id');
    const product = products.find(p => p.id == productId);

    const icon = buttonElement.querySelector('i');
    const isWished = icon.classList.contains('fas'); 

    if (isWished) {
        icon.classList.remove('fas');
        icon.classList.add('far'); 
        alert(`Removed "${product.name}" from Wishlist.`);
    } else {
        icon.classList.remove('far');
        icon.classList.add('fas'); 
        alert(`Added "${product.name}" to Wishlist!`);
    }
}

/**
 * Displays detailed product information.
 */
function viewDetail(productId) {
    const product = products.find(p => p.id === productId);
    const formattedPrice = formatINR(product.price);
    
    const reviews = productReviews[product.id] ? productReviews[product.id].map(r => 
        `\n- ${r.author} (${getStars(r.rating)}): "${r.text}"`
    ).join('') : "No detailed product reviews yet.";


    alert(`
Product Details: ${product.name}
---
Price: ${formattedPrice}
Overall Rating: ${product.rating} stars (${product.reviews} total ratings)
---
Customer Reviews: ${reviews}
    `);
}


// --- 6. Initialization ---

// Run when the script loads
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(); 
    renderReviews();  
    updateCartCount(); 
});
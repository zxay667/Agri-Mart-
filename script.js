


const products = [
    { id: 1, name: "Organic Fertilizer", description: "A blend of natural ingredients to enrich soil and promote healthy plant growth.", price: 50.00, imageUrl: "https://placehold.co/400x300/4CAF50/FFFFFF?text=Fertilizer", longDescription: "Our premium organic fertilizer is carefully crafted from composted plant and animal matter. It provides a slow release of essential nutrients, improves soil structure, and boosts microbial activity for robust, sustainable plant health." },
    { id: 2, name: "High-Yield Seeds", description: "Genetically selected seeds for maximum crop production. Suitable for various climates.", price: 15.50, imageUrl: "https://placehold.co/400x300/8BC34A/FFFFFF?text=Seeds", longDescription: "These high-yield seeds are developed through advanced agricultural research to ensure a greater harvest. They are resistant to common diseases and are proven to thrive in a wide range of soil and climate conditions, making them a reliable choice for any farmer." },
    { id: 3, name: "Irrigation System", description: "Efficient drip irrigation kit for small farms and gardens. Conserves water.", price: 250.00, imageUrl: "https://placehold.co/400x300/66BB6A/FFFFFF?text=Irrigation", longDescription: "The smart drip irrigation kit is an essential tool for water conservation. It delivers water directly to the plant roots, minimizing waste and ensuring your plants get the hydration they need without over-watering. Easy to install and customize for your specific needs." },
    { id: 4, name: "Pesticide Spray", description: "Safe and effective solution to protect your crops from common pests. Eco-friendly formula.", price: 75.25, imageUrl: "https://placehold.co/400x300/9CCC65/FFFFFF?text=Pesticide", longDescription: "Our eco-friendly pesticide spray offers a powerful defense against harmful insects while being safe for pollinators and the environment. Its biodegradable formula breaks down quickly, leaving no harmful residue on your crops." },
    { id: 5, name: "Gardening Tools Set", description: "A complete set of durable tools for planting, weeding, and harvesting.", price: 99.99, imageUrl: "https://placehold.co/400x300/7CB342/FFFFFF?text=Tools", longDescription: "This comprehensive set of gardening tools includes everything you need for year-round garden maintenance. Made from high-grade stainless steel with ergonomic handles, these tools are built to last and designed for comfort and efficiency." },
    { id: 6, name: "Solar Powered Lamp", description: "Illuminate your barn or fields with this powerful, energy-saving solar lamp.", price: 120.00, imageUrl: "https://placehold.co/400x300/558B2F/FFFFFF?text=Solar+Lamp", longDescription: "The solar-powered lamp is a sustainable lighting solution for your farm. It charges during the day and provides bright, consistent light at night. It's waterproof, durable, and requires no external power source, saving you money on electricity." }
];

let cart = [];
const productContainer = document.getElementById('product-container');
const productListView = document.getElementById('product-list-view');
const productDetailView = document.getElementById('product-detail-view');
const productDetailCard = document.getElementById('product-detail-card');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartItemCount = document.getElementById('cart-item-count');
const cartTotalSpan = document.getElementById('cart-total');
const searchInput = document.getElementById('search-input');


function showMessage(message) {
    const messageBox = document.getElementById('message-box');
    messageBox.textContent = message;
    messageBox.classList.add('show');
    setTimeout(() => {
        messageBox.classList.remove('show');
    }, 3000);
}


function renderProducts(productsToRender) {
    
    productContainer.innerHTML = '';
    
    
    productsToRender.forEach(product => {
    const productCard = document.createElement('article');
    productCard.className = "bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden cursor-pointer";
        productCard.innerHTML = `
            <div class="w-full h-48 bg-gray-200">
                <img src="${product.imageUrl}" alt="${product.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-6 flex flex-col items-center text-center">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">${product.name}</h3>
                <p class="text-gray-600 text-sm flex-grow mb-4">${product.description}</p>
                <p class="text-green-600 font-bold text-lg mb-4">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn w-full bg-green-500 text-white font-bold py-2 px-4 rounded-full hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        `;
        
       
        productCard.querySelector('h3').parentElement.parentElement.addEventListener('click', () => {
             renderProductDetail(product);
        });
        
        productCard.querySelector('.add-to-cart-btn').addEventListener('click', (event) => {
            event.stopPropagation();
            addToCart(product);
        });

        productContainer.appendChild(productCard);
    });
}


function renderProductDetail(product) {
    productDetailCard.innerHTML = `
        <div class="flex-grow">
            <img src="${product.imageUrl}" alt="${product.name}" class="w-full rounded-xl shadow-md mb-4">
        </div>
        <div class="flex flex-col">
            <h2 class="text-3xl font-bold text-gray-900 mb-2">${product.name}</h2>
            <p class="text-green-600 font-bold text-2xl mb-4">$${product.price.toFixed(2)}</p>
            <p class="text-gray-700 mb-6">${product.longDescription}</p>
            <button class="add-to-cart-btn w-full md:w-auto bg-green-500 text-white font-bold py-3 px-6 rounded-full hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50" data-id="${product.id}">
                    Add to Cart
            </button>
        </div>
    `;
    
    productDetailCard.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        addToCart(product);
    });
    

    productListView.classList.add('hidden');
    productDetailView.classList.remove('hidden');
}


function showProductList() {
    productListView.classList.remove('hidden');
    productDetailView.classList.add('hidden');
}


function addToCart(product) {

    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        
        existingItem.quantity++;
    } else {
        
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
    showMessage(`${product.name} added to cart!`);
}


function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-gray-500">Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            totalItems += item.quantity;
            const cartItemEl = document.createElement('div');
            cartItemEl.className = "flex justify-between items-center bg-gray-50 p-3 rounded-lg";
            cartItemEl.innerHTML = `
                <div>
                    <p class="font-semibold">${item.name} (${item.quantity})</p>
                    <p class="text-sm text-gray-600">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <button class="remove-from-cart-btn text-red-500 hover:text-red-700 transition-colors" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });
    }
    
    
    cartTotalSpan.textContent = `$${total.toFixed(2)}`;
    cartItemCount.textContent = totalItems;
    
    
    document.querySelectorAll('.remove-from-cart-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const idToRemove = parseInt(event.currentTarget.dataset.id);
            removeFromCart(idToRemove);
        });
    });
}


function removeFromCart(id) {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
        
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
        } else {
            cart.splice(index, 1);
        }
    }
    updateCartUI();
}




document.getElementById('cart-button').addEventListener('click', () => {
    cartModal.classList.remove('hidden');
});
document.getElementById('close-cart-button').addEventListener('click', () => {
    cartModal.classList.add('hidden');
});

// Checkout functionality (for demonstration)
document.getElementById('checkout-button').addEventListener('click', () => {
    showMessage('Checking out... Thank you for your purchase!');
    cart = []; // Empty the cart
    updateCartUI();
    cartModal.classList.add('hidden');
});

// Back button from product detail view
document.getElementById('back-button').addEventListener('click', () => {
    showProductList();
});

// Search bar functionality
searchInput.addEventListener('keyup', (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    renderProducts(filteredProducts);
});

searchInput.addEventListener('click', () => {
    renderProducts(products);
});

// Initial rendering of products when the page loads
window.onload = () => {
    renderProducts(products);
    updateCartUI(); // Initialize the cart UI
};

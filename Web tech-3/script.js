// ==========================================
// ONCART SHOPPING WEBSITE
// JavaScript Functionality
// ==========================================


// 1. PRODUCT INFORMATION

const PRODUCTS = [
    {
        id: 1,
        name: "Studio Wireless Headphones",
        category: "Electronics",
        price: 2499,
        description: "Your everyday soundtrack, wrapped in soft comfort.",
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 2,
        name: "Pocket Bluetooth Speaker",
        category: "Electronics",
        price: 1599,
        description: "Small speaker, big weekend energy.",
        tag: "Good Pick",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 3,
        name: "Everyday Smart Watch",
        category: "Electronics",
        price: 3299,
        description: "A little help keeping your day in rhythm.",
        tag: "New In",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 4,
        name: "Canvas Weekend Tote",
        category: "Accessories",
        price: 799,
        description: "Room for the essentials and the unexpected.",
        tag: "Everyday Favourite",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 5,
        name: "Minimal Gold-Tone Watch",
        category: "Accessories",
        price: 1199,
        description: "A timeless detail for your daily rotation.",
        tag: "Little Luxury",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 6,
        name: "Classic Cotton Overshirt",
        category: "Clothing",
        price: 1499,
        description: "An easy layer for slow mornings and late plans.",
        tag: "Easy Layer",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 7,
        name: "Soft Everyday Sneakers",
        category: "Clothing",
        price: 1899,
        description: "Comfort-first steps with a clean, classic look.",
        tag: "Comfy Pick",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 8,
        name: "Sculptural Mini Earrings",
        category: "Accessories",
        price: 499,
        description: "A tiny finishing touch with a little character.",
        tag: "Under ₹500",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"
    }
];


// ==========================================
// 2. GLOBAL VARIABLES
// ==========================================

let activeCategory = "All";
let searchText = "";

let cart = loadCart();

let modalProductId = null;


// Format prices in Indian Rupees
function money(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}


// ==========================================
// 3. LOAD CART FROM LOCAL STORAGE
// ==========================================

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("oncart-cart")
        );

        return Array.isArray(savedCart) ? savedCart : [];

    } catch (error) {
        return [];
    }
}


// Save cart information
function saveCart() {

    localStorage.setItem(
        "oncart-cart",
        JSON.stringify(cart)
    );

    updateCartCount();
}


// ==========================================
// 4. UPDATE SHOPPING BAG COUNT
// ==========================================

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.querySelectorAll("#cart-count").forEach(
        element => {
            element.textContent = count;
        }
    );
}


// ==========================================
// 5. CREATE PRODUCT CARDS
// ==========================================

function productCard(product) {

    return `
        <article class="product-card">

            <div class="product-image-wrap">

                <span class="product-tag">
                    ${product.tag}
                </span>

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <div class="product-info-top">

                    <h3>${product.name}</h3>

                    <span class="product-price">
                        ${money(product.price)}
                    </span>

                </div>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-actions">

                    <button
                        class="small-button"
                        type="button"
                        data-details="${product.id}"
                    >
                        View Details ↗
                    </button>

                    <button
                        class="small-button add-button"
                        type="button"
                        data-add="${product.id}"
                    >
                        Add to Bag +
                    </button>

                </div>

            </div>

        </article>
    `;
}


// ==========================================
// 6. DISPLAY FEATURED PRODUCTS
// ==========================================

function renderFeatured() {

    const featuredContainer = document.querySelector(
        "#featured-products"
    );

    if (!featuredContainer) {
        return;
    }

    featuredContainer.innerHTML = PRODUCTS
        .slice(0, 4)
        .map(productCard)
        .join("");
}


// ==========================================
// 7. PRODUCT SEARCH AND CATEGORY FILTERING
// ==========================================

function renderProducts() {

    const productContainer = document.querySelector(
        "#all-products"
    );

    if (!productContainer) {
        return;
    }

    // Filter by category and search text
    const filteredProducts = PRODUCTS.filter(product => {

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const searchableText = (
            product.name + " " +
            product.description + " " +
            product.category
        ).toLowerCase();

        const matchesSearch =
            searchableText.includes(searchText.toLowerCase());

        return matchesCategory && matchesSearch;
    });


    // Display matching products
    productContainer.innerHTML = filteredProducts
        .map(productCard)
        .join("");


    // Update product count
    const countElement = document.querySelector(
        "#product-count"
    );

    if (countElement) {
        countElement.textContent = filteredProducts.length;
    }


    // Display message if there are no results
    const noResults = document.querySelector("#no-results");

    if (noResults) {
        noResults.hidden = filteredProducts.length !== 0;
    }


    // Highlight the selected category
    document.querySelectorAll(".filter-button").forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.category === activeCategory
            );

        }
    );
}


// ==========================================
// 8. ADD PRODUCTS TO SHOPPING CART
// ==========================================

function addToCart(id) {

    const product = PRODUCTS.find(
        item => item.id === id
    );

    if (!product) {
        return;
    }


    // Check whether product is already in the cart
    const existingItem = cart.find(
        item => item.id === id
    );


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }


    saveCart();

    renderCart();

    showToast(product.name + " added to your bag!");
}


// ==========================================
// 9. CHANGE PRODUCT QUANTITY
// ==========================================

function changeQuantity(id, change) {

    const item = cart.find(
        product => product.id === id
    );

    if (!item) {
        return;
    }

    item.quantity += change;


    // Remove the item if quantity becomes zero
    if (item.quantity <= 0) {

        cart = cart.filter(
            product => product.id !== id
        );

    }

    saveCart();

    renderCart();
}


// ==========================================
// 10. DISPLAY SHOPPING CART
// ==========================================

function renderCart() {

    const cartContainer = document.querySelector(
        "#cart-items"
    );

    if (!cartContainer) {
        return;
    }


    // Display an empty-cart message
    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <p class="muted">
                Your bag is waiting for its first find.
            </p>
        `;

        document.querySelector("#cart-total").textContent =
            money(0);

        return;
    }


    // Generate cart items
    cartContainer.innerHTML = cart.map(item => {

        const product = PRODUCTS.find(
            product => product.id === item.id
        );

        if (!product) {
            return "";
        }

        return `
            <div class="cart-row">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>

                    <h4>${product.name}</h4>

                    <p>${money(product.price)} each</p>

                </div>

                <div class="quantity-control">

                    <button
                        type="button"
                        data-quantity="${product.id}"
                        data-change="-1"
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        data-quantity="${product.id}"
                        data-change="1"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>

                </div>

                <button
                    class="remove-item"
                    type="button"
                    data-remove="${product.id}"
                    aria-label="Remove ${product.name}"
                >
                    ×
                </button>

            </div>
        `;

    }).join("");


    // Calculate total price
    const total = cart.reduce((sum, item) => {

        const product = PRODUCTS.find(
            product => product.id === item.id
        );

        return sum + (
            product
                ? product.price * item.quantity
                : 0
        );

    }, 0);


    document.querySelector("#cart-total").textContent =
        money(total);
}


// ==========================================
// 11. PRODUCT DETAILS POPUP
// ==========================================

function openDetails(id) {

    const product = PRODUCTS.find(
        item => item.id === id
    );

    if (!product) {
        return;
    }

    const modal = document.querySelector("#product-modal");

    if (!modal) {
        return;
    }

    modalProductId = id;

    document.querySelector("#modal-image").src =
        product.image;

    document.querySelector("#modal-image").alt =
        product.name;

    document.querySelector("#modal-category").textContent =
        product.category.toUpperCase();

    document.querySelector("#modal-title").textContent =
        product.name;

    document.querySelector("#modal-price").textContent =
        money(product.price);

    document.querySelector("#modal-description").textContent =
        product.description;


    modal.hidden = false;

    document.body.style.overflow = "hidden";
}


// Close the product details popup
function closeDetails() {

    const modal = document.querySelector("#product-modal");

    if (modal) {
        modal.hidden = true;
    }

    document.body.style.overflow = "";

    modalProductId = null;
}


// ==========================================
// 12. SUCCESS NOTIFICATION
// ==========================================

function showToast(message) {

    let toast = document.querySelector(".toast-message");


    if (!toast) {

        toast = document.createElement("div");

        toast.className = "toast-message";

        toast.setAttribute("role", "status");

        document.body.appendChild(toast);

    }


    toast.textContent = message;

    toast.classList.add("show");


    clearTimeout(window.oncartToastTimer);


    window.oncartToastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2300);
}


// ==========================================
// 13. DARK MODE TOGGLE
// ==========================================

function setupTheme() {

    const themeButton = document.querySelector(
        "#theme-toggle"
    );

    if (!themeButton) {
        return;
    }


    // Restore the previously selected theme
    const savedTheme = localStorage.getItem(
        "oncart-theme"
    );

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }


    themeButton.textContent =
        document.body.classList.contains("dark-mode")
            ? "☀"
            : "☾";


    // Switch themes when clicked
    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains(
            "dark-mode"
        );


        localStorage.setItem(
            "oncart-theme",
            isDark ? "dark" : "light"
        );


        themeButton.textContent = isDark ? "☀" : "☾";

    });
}


// ==========================================
// 14. MOBILE NAVIGATION
// ==========================================

function setupMenu() {

    const toggle = document.querySelector(".menu-toggle");

    const navigation = document.querySelector(".main-nav");


    if (!toggle || !navigation) {
        return;
    }


    toggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        toggle.textContent = isOpen ? "×" : "☰";

    });
}


// ==========================================
// 15. CONTACT FORM VALIDATION
// ==========================================

function setupContactForm() {

    const form = document.querySelector("#contact-form");

    if (!form) {
        return;
    }


    form.addEventListener("submit", event => {

        event.preventDefault();


        const messageElement = document.querySelector(
            "#contact-message"
        );

        const name = document.querySelector(
            "#full-name"
        ).value.trim();

        const email = document.querySelector(
            "#email"
        ).value.trim();

        const subject = document.querySelector(
            "#subject"
        ).value;

        const message = document.querySelector(
            "#message"
        ).value.trim();


        // Check required fields
        if (!name || !email || !subject || !message) {

            messageElement.textContent =
                "Please fill in all required fields marked with *.";

            messageElement.style.color = "var(--accent)";

            return;
        }


        // Validate email format
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            messageElement.textContent =
                "Please enter a valid email address.";

            messageElement.style.color = "var(--accent)";

            return;
        }


        // Show success message
        messageElement.textContent =
            "Thank you, " + name +
            "! Your form has been validated successfully.";

        messageElement.style.color = "#52734d";


        // Reset the form
        form.reset();

    });
}


// ==========================================
// 16. NEWSLETTER FORM VALIDATION
// ==========================================

function setupNewsletter() {

    const form = document.querySelector(
        "#newsletter-form"
    );

    if (!form) {
        return;
    }


    form.addEventListener("submit", event => {

        event.preventDefault();


        const emailInput = document.querySelector(
            "#newsletter-email"
        );

        const message = document.querySelector(
            "#newsletter-message"
        );

        const email = emailInput.value.trim();


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            message.textContent =
                "Please enter a valid email address.";

            return;
        }


        message.textContent =
            "You're on the sample list. Thanks for stopping by!";

        form.reset();

    });
}


// ==========================================
// 17. HANDLE BUTTON CLICKS
// ==========================================

document.addEventListener("click", event => {


    // Add product to cart
    const addButton = event.target.closest("[data-add]");

    if (addButton) {

        addToCart(Number(addButton.dataset.add));

        return;
    }


    // Open product details
    const detailsButton = event.target.closest(
        "[data-details]"
    );

    if (detailsButton) {

        openDetails(Number(detailsButton.dataset.details));

        return;
    }


    // Increase or decrease quantity
    const quantityButton = event.target.closest(
        "[data-quantity]"
    );

    if (quantityButton) {

        changeQuantity(
            Number(quantityButton.dataset.quantity),
            Number(quantityButton.dataset.change)
        );

        return;
    }


    // Remove product from cart
    const removeButton = event.target.closest(
        "[data-remove]"
    );

    if (removeButton) {

        cart = cart.filter(
            item => item.id !== Number(removeButton.dataset.remove)
        );

        saveCart();

        renderCart();

        return;
    }


    // Close product popup
    if (
        event.target.id === "modal-close" ||
        event.target.id === "product-modal"
    ) {

        closeDetails();

    }

});


// Close popup using Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeDetails();
    }

});


// ==========================================
// 18. INITIALIZE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Load products
    renderFeatured();

    renderProducts();


    // Load cart
    renderCart();

    updateCartCount();


    // Initialize interactive features
    setupTheme();

    setupMenu();

    setupContactForm();

    setupNewsletter();


    // Search products
    const searchInput = document.querySelector(
        "#product-search"
    );

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            searchText = searchInput.value;

            renderProducts();

        });

    }


    // Category filter buttons
    document.querySelectorAll(".filter-button").forEach(
        button => {

            button.addEventListener("click", () => {

                activeCategory = button.dataset.category;

                renderProducts();

            });

        }
    );


    // Open the requested category from a URL
    const parameters = new URLSearchParams(location.search);

    if (parameters.has("category")) {

        const category = parameters.get("category");

        if (
            ["Electronics", "Clothing", "Accessories"]
                .includes(category)
        ) {

            activeCategory = category;

            renderProducts();

        }

    }


    // Clear the entire shopping cart
    const clearCartButton = document.querySelector(
        "#clear-cart"
    );

    if (clearCartButton) {

        clearCartButton.addEventListener("click", () => {

            cart = [];

            saveCart();

            renderCart();

        });

    }


    // Add a product from the details popup
    const modalAddButton = document.querySelector(
        "#modal-add"
    );

    if (modalAddButton) {

        modalAddButton.addEventListener("click", () => {

            if (modalProductId !== null) {

                addToCart(modalProductId);

            }

            closeDetails();

        });

    }

});
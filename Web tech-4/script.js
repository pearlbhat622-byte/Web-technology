/* ==================================
   VELOURA ONLINE STORE
   Sample products and transactions
================================== */


/* ==================================
   1. PRODUCT DATABASE
================================== */

const PRODUCTS = [

    {
        id: 1,
        name: "Studio Wireless Headphones",
        category: "Electronics",
        price: 3499,
        description: "Soft-cushion wireless headphones for your everyday listening rituals.",
        symbol: "♫",
        bg: "#dfcbb4",
        tag: "BESTSELLER",
        image: "images/headphones.jpg"
    },

    {
        id: 2,
        name: "Linen Desk Lamp",
        category: "Electronics",
        price: 2199,
        description: "A warm, sculptural lamp that brings a softer glow to your desk.",
        symbol: "◉",
        bg: "#d7c2a8",
        image: "images/lamp.jpg"
    },

    {
        id: 3,
        name: "Everyday Smart Watch",
        category: "Electronics",
        price: 4299,
        description: "A clean, versatile smartwatch for keeping your day in rhythm.",
        symbol: "◷",
        bg: "#cbb59c",
        tag: "NEW",
        image: "images/watch.jpg"
    },

    {
        id: 4,
        name: "Canvas Weekend Tote",
        category: "Accessories",
        price: 899,
        description: "A roomy canvas carryall for errands, books, and little adventures.",
        symbol: "▱",
        bg: "#e5d5bf",
        image: "images/tote.jpg"
    },

    {
        id: 5,
        name: "The Minimal Pendant",
        category: "Accessories",
        price: 1299,
        description: "A delicate finishing touch with a quietly polished feel.",
        symbol: "◇",
        bg: "#d6c2a9",
        image: "images/pendant.jpg"
    },

    {
        id: 6,
        name: "Classic Leather Wallet",
        category: "Accessories",
        price: 1599,
        description: "A compact everyday wallet with a timeless, simple silhouette.",
        symbol: "▰",
        bg: "#b99a7d",
        image: "images/wallet.jpg"
    },

    {
        id: 7,
        name: "Relaxed Cotton Shirt",
        category: "Clothing",
        price: 1799,
        description: "An easy-fit cotton shirt made for slow mornings and busy days.",
        symbol: "♧",
        bg: "#e6d9c8",
        tag: "POPULAR",
        image: "images/shirt.jpg"
    },

    {
        id: 8,
        name: "Soft Knit Cardigan",
        category: "Clothing",
        price: 2499,
        description: "A cosy layer in a neutral tone that goes with almost everything.",
        symbol: "⌁",
        bg: "#cdbba7",
        image: "images/cardigan.jpg"
    },

    {
        id: 9,
        name: "Everyday Sneakers",
        category: "Clothing",
        price: 2899,
        description: "Simple, comfortable sneakers for wherever the day takes you.",
        symbol: "⌑",
        bg: "#ddcbb5",
        image: "images/sneakers.jpg"
    },

    {
        id: 10,
        name: "Ceramic Coffee Set",
        category: "Accessories",
        price: 999,
        description: "A pair of softly textured ceramic cups for your daily coffee pause.",
        symbol: "☕",
        bg: "#d9c7b2",
        image: "images/coffee.jpg"
    }

];


/* ==================================
   2. GLOBAL VARIABLES
================================== */

function money(n) {
    return "₹" + Number(n).toLocaleString("en-IN");
}


const getStore = key => {

    try {

        return JSON.parse(localStorage.getItem(key)) || [];

    }

    catch (error) {

        return [];

    }

};


const saveStore = (key, value) => {

    localStorage.setItem(key, JSON.stringify(value));

};


let activeCategory = "All";

let searchTerm = "";


/* ==================================
   3. HEADER AND NAVIGATION
================================== */

function headerMarkup() {

    const current =
        location.pathname.split("/").pop() || "index.html";


    return `

    <header class="site-header">

        <a class="brand" href="index.html">

            <span class="brand-mark">V</span>

            <span>VELOURA</span>

        </a>


        <nav class="nav-links" id="main-nav">

            <a href="index.html">Home</a>

            <a href="products.html">Products</a>

            <a href="products.html?category=Electronics">
                Categories
            </a>

            <a href="about.html">About us</a>

            <a href="contact.html">Contact</a>

        </nav>


        <div class="nav-actions">

            <a class="icon-link" href="wishlist.html">

                ♡

                <span id="wishlist-count" class="cart-count">
                    0
                </span>

            </a>


            <a class="icon-link" href="cart.html">

                Bag

                <span id="cart-count" class="cart-count">
                    0
                </span>

            </a>


            <button class="theme-toggle" id="theme-toggle">

                ☾

            </button>


            <button class="mobile-menu" id="mobile-menu">

                ☰

            </button>

        </div>

    </header>

    `;

}


/* ==================================
   4. FOOTER
================================== */

function footerMarkup() {

    return `

    <footer class="site-footer">

        <div class="footer-top">

            <div>

                <div class="footer-brand">
                    Veloura.
                </div>

                <p>
                    Thoughtful finds for everyday living.
                    A sample storefront made with a little warmth.
                </p>

            </div>


            <div class="footer-links">

                <a href="products.html">Shop</a>

                <a href="about.html">Our story</a>

                <a href="contact.html">Contact</a>

                <a href="wishlist.html">Wishlist</a>

            </div>

        </div>


        <div class="footer-bottom">

            <span>
                © 2026 Veloura. Educational mini project.
            </span>

            <span>
                Instagram · Pinterest · Facebook
            </span>

        </div>

    </footer>

    `;

}


/* ==================================
   5. UPDATE CART AND WISHLIST COUNTS
================================== */

function refreshHeaderCounts() {

    const cart = getStore("veloura-cart");

    const wish = getStore("veloura-wishlist");


    const cc = document.getElementById("cart-count");

    const wc = document.getElementById("wishlist-count");


    if (cc) {

        cc.textContent =
            cart.reduce((sum, item) => sum + item.qty, 0);

    }


    if (wc) {

        wc.textContent = wish.length;

    }

}


/* ==================================
   6. HEADER SETUP
================================== */

function setupHeader() {

    const header = document.getElementById("site-header");

    if (header) {

        header.innerHTML = headerMarkup();

    }


    const footer = document.getElementById("site-footer");

    if (footer) {

        footer.innerHTML = footerMarkup();

    }


    refreshHeaderCounts();


    /* DARK MODE */

    const toggle = document.getElementById("theme-toggle");


    const setTheme = dark => {

        document.body.classList.toggle("dark", dark);

        localStorage.setItem(
            "veloura-theme",
            dark ? "dark" : "light"
        );


        if (toggle) {

            toggle.textContent = dark ? "☀" : "☾";

        }

    };


    setTheme(
        localStorage.getItem("veloura-theme") === "dark"
    );


    toggle?.addEventListener("click", () => {

        setTheme(
            !document.body.classList.contains("dark")
        );

    });


    /* MOBILE MENU */

    document.getElementById("mobile-menu")
        ?.addEventListener("click", () => {

            document.getElementById("main-nav")
                .classList.toggle("open");

        });


    /* BACK TO TOP */

    const top = document.getElementById("back-to-top");


    if (top) {

        window.addEventListener("scroll", () => {

            top.classList.toggle("show", window.scrollY > 350);

        });


        top.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

}


/* ==================================
   7. PRODUCT CARD
================================== */

function productCard(product) {

    const wished =
        getStore("veloura-wishlist").includes(product.id);

    return `

    <article class="product-card">

        <button
            class="heart-btn ${wished ? "selected" : ""}"
            data-wish="${product.id}">

            ${wished ? "♥" : "♡"}

        </button>

        <div class="product-visual">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.style.display='none'">

        </div>

        <div class="product-info">

            <span class="product-category">
                ${product.category}
            </span>

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="product-bottom">

                <span class="price">
                    ${money(product.price)}
                </span>

                <div class="card-actions">

                    <button
                        class="mini-btn"
                        data-details="${product.id}">
                        Details
                    </button>

                    <button
                        class="mini-btn"
                        data-add="${product.id}">
                        Add +
                    </button>

                </div>

            </div>

        </div>

    </article>

    `;
}


/* ==================================
   8. DISPLAY PRODUCTS
================================== */

function renderProducts(target, items) {

    const element = document.getElementById(target);


    if (element) {

        element.innerHTML =

            items.map(productCard).join("") ||

            `

            <div class="empty-state">

                <span>⌕</span>

                <h2>No finds matched.</h2>

                <p>Try another search or category.</p>

            </div>

            `;

    }

}


/* ==================================
   9. ADD TO CART
================================== */

function addToCart(id) {

    const cart = getStore("veloura-cart");


    const item = cart.find(x => x.id === id);


    if (item) {

        item.qty++;

    }

    else {

        cart.push({
            id: id,
            qty: 1
        });

    }


    saveStore("veloura-cart", cart);


    refreshHeaderCounts();


    showToast("Added to your bag.");

}


/* ==================================
   10. WISHLIST
================================== */

function toggleWishlist(id) {

    let wish = getStore("veloura-wishlist");


    if (wish.includes(id)) {

        wish = wish.filter(x => x !== id);

        showToast("Removed from wishlist.");

    }

    else {

        wish.push(id);

        showToast("Saved to your wishlist.");

    }


    saveStore("veloura-wishlist", wish);


    refreshHeaderCounts();

    renderCurrentWishlist();


    document.querySelectorAll(`[data-wish="${id}"]`)
        .forEach(button => {

            button.classList.toggle(
                "selected",
                wish.includes(id)
            );


            button.textContent =
                wish.includes(id) ? "♥" : "♡";

        });

}


/* ==================================
   11. NOTIFICATION MESSAGE
================================== */

function showToast(message) {

    let toast = document.getElementById("veloura-toast");


    if (!toast) {

        toast = document.createElement("div");

        toast.id = "veloura-toast";


        toast.style.cssText = `

            position:fixed;

            bottom:24px;

            left:50%;

            transform:translateX(-50%);

            background:var(--deep);

            color:white;

            padding:12px 20px;

            font-size:12px;

            z-index:200;

            box-shadow:var(--shadow);

        `;


        document.body.appendChild(toast);

    }


    toast.textContent = message;

    toast.style.display = "block";


    clearTimeout(window.toastTimer);


    window.toastTimer = setTimeout(() => {

        toast.style.display = "none";

    }, 2200);

}


/* ==================================
   12. PRODUCT DETAILS POPUP
================================== */

function showDetails(id) {

    const product = PRODUCTS.find(x => x.id === id);

    if (!product) return;


    const root = document.getElementById("modal-root");


    root.innerHTML = `

    <div class="modal-backdrop" role="dialog" aria-modal="true">

        <div class="product-modal">

            <button class="modal-close">
                ×
            </button>


            <div
                class="modal-visual"
                style="background:${product.bg}">

                ${product.symbol}

            </div>


            <div class="modal-visual">

            <img
            src="${product.image}"
            alt="${product.name}">

            </div>


                <h2>${product.name}</h2>


                <strong class="price">
                    ${money(product.price)}
                </strong>


                <p>
                    ${product.description}
                </p>


                <button
                    class="btn btn-dark"
                    data-add="${product.id}">

                    Add to bag ↗

                </button>

            </div>

        </div>

    </div>

    `;


    root.querySelector(".modal-close")
        .onclick = () => root.innerHTML = "";


    root.querySelector(".modal-backdrop")
        .onclick = event => {

            if (event.target.classList.contains("modal-backdrop")) {

                root.innerHTML = "";

            }

        };

}


/* ==================================
   13. PRODUCT BUTTON EVENTS
================================== */

document.addEventListener("click", event => {

    const add = event.target.closest("[data-add]");

    const wish = event.target.closest("[data-wish]");

    const details = event.target.closest("[data-details]");


    if (add) {

        addToCart(Number(add.dataset.add));


        const modal = document.getElementById("modal-root");

        if (modal) {

            modal.innerHTML = "";

        }

    }


    if (wish) {

        toggleWishlist(Number(wish.dataset.wish));

    }


    if (details) {

        showDetails(Number(details.dataset.details));

    }

});


/* ==================================
   14. HOMEPAGE SLIDER
================================== */

function setupHome() {

    renderProducts(
        "featured-products",
        PRODUCTS.slice(0, 4)
    );


    const slides =
        [...document.querySelectorAll(".slide")];

    const dots = document.querySelector(".slider-dots");


    if (!slides.length) return;


    let index = 0;


    if (dots) {

        dots.innerHTML = slides.map((slide, i) => `

            <button
                aria-label="Go to slide ${i + 1}"
                class="${i === 0 ? "active" : ""}">

            </button>

        `).join("");

    }


    const show = number => {

        index = (number + slides.length) % slides.length;


        slides.forEach((slide, i) => {

            slide.classList.toggle("active", i === index);

        });


        dots?.querySelectorAll("button")
            .forEach((button, i) => {

                button.classList.toggle(
                    "active",
                    i === index
                );

            });

    };


    document.querySelector(".slider-prev")
        ?.addEventListener("click", () => show(index - 1));


    document.querySelector(".slider-next")
        ?.addEventListener("click", () => show(index + 1));


    dots?.addEventListener("click", event => {

        if (event.target.tagName === "BUTTON") {

            show([...dots.children].indexOf(event.target));

        }

    });


    /* AUTOMATIC SLIDER */

    setInterval(() => {

        show(index + 1);

    }, 5500);

}


/* ==================================
   15. PRODUCT SEARCH AND FILTER
================================== */

function setupShop() {

    const params = new URLSearchParams(location.search);


    activeCategory =
        params.get("category") || "All";


    const search =
        document.getElementById("product-search");


    const filters =
        document.getElementById("category-filters");


    const render = () => {

        const items = PRODUCTS.filter(product =>

            (

                activeCategory === "All" ||

                product.category === activeCategory

            ) &&

            product.name.toLowerCase().includes(searchTerm)

        );


        renderProducts("all-products", items);


        document.getElementById("result-count").textContent =

            `Showing ${items.length} of ${PRODUCTS.length} products`;


        filters.querySelectorAll("button")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.category === activeCategory
                );

            });

    };


    /* SEARCH EVENT */

    search?.addEventListener("input", () => {

        searchTerm = search.value.trim().toLowerCase();

        render();

    });


    /* CATEGORY FILTER EVENT */

    filters?.addEventListener("click", event => {

        const button =
            event.target.closest("button[data-category]");


        if (button) {

            activeCategory = button.dataset.category;

            render();

        }

    });


    render();

}


/* ==================================
   16. WISHLIST PAGE
================================== */

function renderCurrentWishlist() {

    const element =
        document.getElementById("wishlist-products");


    if (!element) return;


    const ids = getStore("veloura-wishlist");


    renderProducts(

        "wishlist-products",

        PRODUCTS.filter(product => ids.includes(product.id))

    );


    const empty =
        document.getElementById("wishlist-empty");


    if (empty) {

        empty.hidden = ids.length !== 0;

    }

}


/* ==================================
   17. SHOPPING CART
================================== */

function setupCart() {

    const element =
        document.getElementById("cart-items");


    if (!element) return;


    const cart = getStore("veloura-cart");


    const empty =
        document.getElementById("cart-empty");


    const layout =
        document.querySelector(".cart-layout");


    if (empty) {

        empty.hidden = cart.length !== 0;

    }


    if (layout) {

        layout.style.display =
            cart.length ? "grid" : "none";

    }


    element.innerHTML = cart.map(item => {

        const product =
            PRODUCTS.find(x => x.id === item.id);


        if (!product) return "";


        return `

        <article class="cart-item">

            <div
                class="cart-thumb"
                style="background:${product.bg}">

                ${product.symbol}

            </div>


            <div>

                <h3>${product.name}</h3>

                <p>${money(product.price)} each</p>


                <div class="quantity-control">

                    <button
                        data-qty="${product.id}"
                        data-change="-1">

                        −

                    </button>


                    <span>${item.qty}</span>


                    <button
                        data-qty="${product.id}"
                        data-change="1">

                        +

                    </button>


                    <button
                        class="remove-btn"
                        data-remove="${product.id}">

                        Remove

                    </button>

                </div>

            </div>


            <strong class="price">

                ${money(product.price * item.qty)}

            </strong>

        </article>

        `;

    }).join("");


    /* CALCULATE TOTAL */

    const total = cart.reduce((sum, item) => {

        const product =
            PRODUCTS.find(p => p.id === item.id);


        return sum +
            (product ? product.price * item.qty : 0);

    }, 0);


    document.getElementById("cart-subtotal").textContent =
        money(total);


    document.getElementById("cart-total").textContent =
        money(total);


    const checkout =
        document.getElementById("checkout-link");


    checkout.style.opacity = cart.length ? 1 : .5;

    checkout.style.pointerEvents =
        cart.length ? "auto" : "none";

}


/* ==================================
   18. CART QUANTITY AND REMOVE
================================== */

document.addEventListener("click", event => {

    const quantityButton =
        event.target.closest("[data-qty]");


    const removeButton =
        event.target.closest("[data-remove]");


    if (quantityButton) {

        let cart = getStore("veloura-cart");


        const id = Number(quantityButton.dataset.qty);


        const item = cart.find(x => x.id === id);


        if (item) {

            item.qty += Number(quantityButton.dataset.change);


            if (item.qty < 1) {

                cart = cart.filter(x => x.id !== id);

            }

        }


        saveStore("veloura-cart", cart);


        setupCart();

        refreshHeaderCounts();

    }


    if (removeButton) {

        const id = Number(removeButton.dataset.remove);


        const cart = getStore("veloura-cart")
            .filter(x => x.id !== id);


        saveStore("veloura-cart", cart);


        setupCart();

        refreshHeaderCounts();

    }

});


/* ==================================
   19. CONTACT FORM VALIDATION
================================== */

function setupContact() {

    const form =
        document.getElementById("contact-form");


    form?.addEventListener("submit", event => {

        event.preventDefault();


        const feedback =
            document.getElementById("form-feedback");


        const name =
            document.getElementById("full-name").value.trim();


        const email =
            document.getElementById("email").value.trim();


        const subject =
            document.getElementById("subject").value.trim();


        const message =
            document.getElementById("message").value.trim();


        if (!name || !email || !subject || !message) {

            feedback.textContent =
                "Please complete all required fields.";

            return;

        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            feedback.textContent =
                "Please enter a valid email address.";

            return;

        }


        feedback.textContent =
            `Thanks, ${name}! Your sample message has been validated successfully.`;


        form.reset();

    });


    form?.addEventListener("reset", () => {

        const feedback =
            document.getElementById("form-feedback");


        if (feedback) {

            feedback.textContent = "";

        }

    });

}


/* ==================================
   20. CHECKOUT PAGE
================================== */

function setupCheckout() {

    const items = getStore("veloura-cart");


    const box =
        document.getElementById("checkout-items");


    if (!box) return;


    /* CALCULATE CHECKOUT TOTAL */

    const total = items.reduce((sum, item) => {

        const product =
            PRODUCTS.find(p => p.id === item.id);


        return sum +
            (product ? product.price * item.qty : 0);

    }, 0);


    /* DISPLAY CHECKOUT ITEMS */

    box.innerHTML = items.map(item => {

        const product =
            PRODUCTS.find(p => p.id === item.id);


        return product ? `

            <div class="checkout-line">

                <span>
                    ${product.name} × ${item.qty}
                </span>

                <strong>
                    ${money(product.price * item.qty)}
                </strong>

            </div>

        ` : "";

    }).join("") || `

        <p class="small-note">
            Your bag is empty. Add products before checkout.
        </p>

    `;


    document.getElementById("checkout-total").textContent =
        money(total);


    /* CHECKOUT FORM */

    const form =
        document.getElementById("checkout-form");


    form?.addEventListener("submit", event => {

        event.preventDefault();


        const feedback =
            document.getElementById("checkout-feedback");


        if (!items.length) {

            feedback.textContent =
                "Your bag is empty. Please add a product first.";

            return;

        }


        if (!form.reportValidity()) return;


        const order =
            "VL-" + Math.floor(100000 + Math.random() * 900000);


        feedback.textContent =

            `Thank you! Demo order ${order} has been placed. No payment was taken.`;


        const orderNumber =
             "VL-" + Date.now().toString().slice(-6); 

         localStorage.setItem("veloura-order-number", orderNumber);

         localStorage.removeItem("veloura-cart");

        window.location.href = "order-success.html";    


        /* CLEAR CART */

        saveStore("veloura-cart", []);


        refreshHeaderCounts();


        form.reset();


        box.innerHTML = `

            <p class="small-note">
                Demo order completed.
            </p>

        `;


        document.getElementById("checkout-total").textContent =
            money(0);

    });

}


/* ==================================
   21. INITIALIZE WEBSITE
================================== */

document.addEventListener("DOMContentLoaded", () => {

    setupHeader();


    /* HOMEPAGE */

    if (document.getElementById("featured-products")) {

        setupHome();

    }


    /* PRODUCTS PAGE */

    if (document.getElementById("all-products")) {

        setupShop();

    }


    /* WISHLIST PAGE */

    if (document.getElementById("wishlist-products")) {

        renderCurrentWishlist();

    }


    /* CART PAGE */

    if (document.getElementById("cart-items")) {

        setupCart();

    }


    /* CONTACT PAGE */

    setupContact();


    /* CHECKOUT PAGE */

    setupCheckout();

});
/* =====================================================
   KRUSHILINK
   GLOBAL JAVASCRIPT
===================================================== */


/* =====================================================
   CART
===================================================== */

// Get existing cart from browser storage
let cart = JSON.parse(
    localStorage.getItem("krushilinkCart")
) || [];


/* Update cart counter everywhere */

function updateCartCount() {

    const cartCount =
        document.getElementById("cartCount");

    if (!cartCount) return;

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

}


/* Add product to cart */

function addToCart(product) {

    const existingProduct = cart.find(
        item => item.id === product.id
    );


    if (existingProduct) {

        existingProduct.quantity +=
            product.quantity || 1;

    } else {

        cart.push({

            ...product,

            quantity:
                product.quantity || 1

        });

    }


    localStorage.setItem(
        "krushilinkCart",
        JSON.stringify(cart)
    );


    updateCartCount();


    showNotification(
        `${product.name} added to cart 🌱`
    );

}


/* Remove product from cart */

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );


    localStorage.setItem(
        "krushilinkCart",
        JSON.stringify(cart)
    );


    updateCartCount();


    if (
        typeof renderCart === "function"
    ) {

        renderCart();

    }

}


/* Clear entire cart */

function clearCart() {

    cart = [];


    localStorage.setItem(
        "krushilinkCart",
        JSON.stringify(cart)
    );


    updateCartCount();

}


/* =====================================================
   MOBILE MENU
===================================================== */

function toggleMenu() {

    const nav =
        document.querySelector(".nav-links");


    if (!nav) return;


    nav.classList.toggle("show");

}


/* Close mobile menu when a link is clicked */

document.addEventListener(
    "click",
    function (event) {

        const nav =
            document.querySelector(".nav-links");

        const toggle =
            document.querySelector(".menu-toggle");


        if (!nav || !toggle) return;


        if (
            nav.contains(event.target) &&
            event.target.tagName === "A"
        ) {

            nav.classList.remove("show");

        }

    }
);


/* =====================================================
   NOTIFICATION
===================================================== */

function showNotification(message) {

    let notification =
        document.getElementById(
            "krushiNotification"
        );


    if (!notification) {

        notification =
            document.createElement("div");

        notification.id =
            "krushiNotification";


        notification.style.position =
            "fixed";

        notification.style.bottom =
            "25px";

        notification.style.right =
            "25px";

        notification.style.zIndex =
            "9999";

        notification.style.padding =
            "14px 20px";

        notification.style.background =
            "#2e7d32";

        notification.style.color =
            "#ffffff";

        notification.style.borderRadius =
            "10px";

        notification.style.boxShadow =
            "0 8px 25px rgba(0,0,0,0.15)";

        notification.style.fontWeight =
            "600";

        notification.style.maxWidth =
            "320px";


        document.body.appendChild(
            notification
        );

    }


    notification.textContent =
        message;


    notification.style.display =
        "block";


    clearTimeout(
        notification.hideTimer
    );


    notification.hideTimer =
        setTimeout(
            function () {

                notification.style.display =
                    "none";

            },
            2500
        );

}


/* =====================================================
   FAQ SUPPORT
===================================================== */

function toggleFAQ(button) {

    const answer =
        button.nextElementSibling;


    if (!answer) return;


    const isOpen =
        answer.classList.contains(
            "open"
        );


    answer.classList.toggle(
        "open"
    );


    const symbol =
        button.querySelector("span");


    if (symbol) {

        symbol.textContent =
            isOpen ? "+" : "−";

    }

}


/* =====================================================
   QUANTITY CONTROL
===================================================== */

function increaseQuantity(inputId) {

    const input =
        document.getElementById(inputId);


    if (!input) return;


    let value =
        parseInt(input.value) || 1;


    value++;


    input.value =
        value;


    input.dispatchEvent(
        new Event("change")
    );

}


function decreaseQuantity(inputId) {

    const input =
        document.getElementById(inputId);


    if (!input) return;


    let value =
        parseInt(input.value) || 1;


    if (value > 1) {

        value--;

    }


    input.value =
        value;


    input.dispatchEvent(
        new Event("change")
    );

}


/* =====================================================
   PRODUCT SEARCH
===================================================== */

function searchProducts() {

    const searchInput =
        document.getElementById(
            "productSearch"
        );


    if (!searchInput) return;


    const searchValue =
        searchInput.value
            .trim()
            .toLowerCase();


    const products =
        document.querySelectorAll(
            ".product-card"
        );


    products.forEach(
        function (product) {

            const text =
                product.textContent
                    .toLowerCase();


            if (
                searchValue === "" ||
                text.includes(searchValue)
            ) {

                product.style.display =
                    "";

            } else {

                product.style.display =
                    "none";

            }

        }
    );

}


/* =====================================================
   PRODUCT FILTER
===================================================== */

function filterProducts(category) {

    const products =
        document.querySelectorAll(
            ".product-card"
        );


    products.forEach(
        function (product) {

            const productCategory =
                product.dataset.category;


            if (
                category === "all" ||
                !category ||
                productCategory === category
            ) {

                product.style.display =
                    "";

            } else {

                product.style.display =
                    "none";

            }

        }
    );

}


/* =====================================================
   RAW / READY-TO-COOK SELECTOR
===================================================== */

function selectProductType(type) {

    const buttons =
        document.querySelectorAll(
            "[data-product-type]"
        );


    buttons.forEach(
        function (button) {

            button.classList.remove(
                "selected"
            );

        }
    );


    const selected =
        document.querySelector(
            `[data-product-type="${type}"]`
        );


    if (selected) {

        selected.classList.add(
            "selected"
        );

    }


    const selectedInput =
        document.getElementById(
            "selectedProductType"
        );


    if (selectedInput) {

        selectedInput.value =
            type;

    }

}


/* =====================================================
   PRE-BOOK
===================================================== */

function preBookProduct(
    productName,
    farmerName
) {

    const productInput =
        document.getElementById(
            "prebookProduct"
        );


    const farmerInput =
        document.getElementById(
            "prebookFarmer"
        );


    if (productInput) {

        productInput.value =
            productName;

    }


    if (farmerInput) {

        farmerInput.value =
            farmerName;

    }


    showNotification(
        `${productName} selected for pre-booking 📅`
    );

}


/* =====================================================
   CONTACT FARMER
===================================================== */

function contactFarmer(
    farmerName
) {

    localStorage.setItem(
        "selectedFarmer",
        farmerName
    );


    window.location.href =
        "chat.html";

}


/* =====================================================
   BUY / CHECKOUT
===================================================== */

function buyNow(product) {

    clearCart();


    addToCart({

        ...product,

        quantity: 1

    });


    window.location.href =
        "cart.html";

}


/* =====================================================
   CHECKOUT FORM
===================================================== */

function submitCheckout(event) {

    event.preventDefault();


    const form =
        event.target;


    if (!form.checkValidity()) {

        form.reportValidity();

        return;

    }


    const orderId =
        "KL" +
        Date.now()
            .toString()
            .slice(-8);


    localStorage.setItem(
        "lastOrderId",
        orderId
    );


    clearCart();


    showNotification(
        `Order ${orderId} placed successfully 🌱`
    );


    setTimeout(
        function () {

            window.location.href =
                "index.html";

        },
        1500
    );

}


/* =====================================================
   FARMER REGISTRATION
===================================================== */

function registerFarmer(event) {

    event.preventDefault();


    const form =
        event.target;


    if (!form.checkValidity()) {

        form.reportValidity();

        return;

    }


    localStorage.setItem(
        "farmerRegistered",
        "true"
    );


    showNotification(
        "Your organic farm has been registered 🌱"
    );


    setTimeout(
        function () {

            window.location.href =
                "farmers.html";

        },
        1500
    );

}


/* =====================================================
   BULK ORDER FORM
===================================================== */

function submitBulkRequirement(
    event
) {

    event.preventDefault();


    const form =
        event.target;


    if (!form.checkValidity()) {

        form.reportValidity();

        return;

    }


    showNotification(
        "Your bulk requirement has been submitted 📦"
    );


    form.reset();

}


/* =====================================================
   CHAT
===================================================== */

function sendMessage() {

    const input =
        document.getElementById(
            "chatInput"
        );


    const messages =
        document.getElementById(
            "chatMessages"
        );


    if (
        !input ||
        !messages
    ) {

        return;

    }


    const message =
        input.value.trim();


    if (!message) {

        return;

    }


    const messageElement =
        document.createElement(
            "div"
        );


    messageElement.className =
        "chat-message sent";


    messageElement.textContent =
        message;


    messages.appendChild(
        messageElement
    );


    input.value = "";


    messages.scrollTop =
        messages.scrollHeight;


    setTimeout(
        function () {

            const reply =
                document.createElement(
                    "div"
                );


            reply.className =
                "chat-message received";


            reply.textContent =
                "Thanks for your message. The farmer will get back to you soon. 🌱";


            messages.appendChild(
                reply
            );


            messages.scrollTop =
                messages.scrollHeight;

        },
        1000
    );

}


/* Allow Enter key to send chat */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter" &&
            document.activeElement?.id ===
                "chatInput"
        ) {

            event.preventDefault();

            sendMessage();

        }

    }
);


/* =====================================================
   PAGE INITIALIZATION
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateCartCount();


        /*
         * Automatically close mobile menu
         * when screen becomes large.
         */

        window.addEventListener(
            "resize",
            function () {

                if (
                    window.innerWidth > 800
                ) {

                    const nav =
                        document.querySelector(
                            ".nav-links"
                        );


                    if (nav) {

                        nav.classList.remove(
                            "show"
                        );

                    }

                }

            }
        );


        /*
         * Product search
         */

        const searchInput =
            document.getElementById(
                "productSearch"
            );


        if (searchInput) {

            searchInput.addEventListener(
                "input",
                searchProducts
            );

        }


        /*
         * Checkout
         */

        const checkoutForm =
            document.getElementById(
                "checkoutForm"
            );


        if (checkoutForm) {

            checkoutForm.addEventListener(
                "submit",
                submitCheckout
            );

        }


        /*
         * Farmer registration
         */

        const farmerForm =
            document.getElementById(
                "farmerRegisterForm"
            );


        if (farmerForm) {

            farmerForm.addEventListener(
                "submit",
                registerFarmer
            );

        }


        /*
         * Bulk requirement
         */

        const bulkForm =
            document.getElementById(
                "bulkOrderForm"
            );


        if (bulkForm) {

            bulkForm.addEventListener(
                "submit",
                submitBulkRequirement
            );

        }

    }
);
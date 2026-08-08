/* =========================================
   VAREN — JAVASCRIPT V2
========================================= */


/* =========================================
   PRODUITS
========================================= */

const products = [
    {
        id: 1,
        name: "Linen Blazer",
        price: 79,
        category: "homme",
        sizes: ["S", "M", "L", "XL"],
        image: "images/blazer-front.jpg",
        hoverImage: "images/blazer-back.jpg"
    },

    {
        id: 2,
        name: "Essential Shirt",
        price: 49,
        category: "homme",
        sizes: ["S", "M", "L", "XL"],
        image: "images/shirt-front.jpg",
        hoverImage: "images/shirt-back.jpg"
    },

    {
        id: 3,
        name: "Minimal Dress",
        price: 89,
        category: "femme",
        sizes: ["S", "M", "L"],
        image: "images/dress-front.jpg",
        hoverImage: "images/dress-back.jpg"
    },

    {
        id: 4,
        name: "Premium Coat",
        price: 129,
        category: "femme",
        sizes: ["S", "M", "L", "XL"],
        image: "images/coat-front.jpg",
        hoverImage: "images/coat-back.jpg"
    }
];


/* =========================================
   PANIER
========================================= */

let cart = [];


/* =========================================
   RÉCUPÉRATION DES ÉLÉMENTS
========================================= */

const cartDrawer =
    document.getElementById("cartDrawer");

const backdrop =
    document.getElementById("drawerBackdrop");

const cartBtn =
    document.getElementById("cartBtn");

const closeCart =
    document.getElementById("closeCart");

const cartCount =
    document.querySelector(".cart-count");

const cartContent =
    document.querySelector(".cart-content");

const cartTotal =
    document.querySelector(".cart-total strong");

const menuBtn =
    document.getElementById("menuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");

const searchBtn =
    document.getElementById("searchBtn");


/* =========================================
   PANIER — OUVRIR
========================================= */

function openCart() {

    cartDrawer.classList.add("open");

    backdrop.classList.add("open");

    document.body.style.overflow = "hidden";
}


/* =========================================
   PANIER — FERMER
========================================= */

function closeCartDrawer() {

    cartDrawer.classList.remove("open");

    backdrop.classList.remove("open");

    document.body.style.overflow = "";
}


/* =========================================
   BOUTON PANIER
========================================= */

if (cartBtn) {

    cartBtn.addEventListener(
        "click",
        openCart
    );

}


/* =========================================
   FERMER PANIER
========================================= */

if (closeCart) {

    closeCart.addEventListener(
        "click",
        closeCartDrawer
    );

}


if (backdrop) {

    backdrop.addEventListener(
        "click",
        closeCartDrawer
    );

}


/* =========================================
   TOUCHE ESC
========================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeCartDrawer();

            mobileMenu?.classList.remove(
                "open"
            );

        }

    }
);


/* =========================================
   MENU MOBILE
========================================= */

if (menuBtn) {

    menuBtn.addEventListener(
        "click",
        function () {

            mobileMenu.classList.toggle(
                "open"
            );

        }
    );

}


document.querySelectorAll(
    ".mobile-menu a"
).forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                mobileMenu.classList.remove(
                    "open"
                );

            }
        );

    }
);


/* =========================================
   BARRE LIVRAISON
========================================= */

const shippingClose =
    document.querySelector(
        ".shipping-close"
    );


if (shippingClose) {

    shippingClose.addEventListener(
        "click",
        function () {

            const bar =
                document.querySelector(
                    ".shipping-bar"
                );

            if (bar) {

                bar.remove();

            }

        }
    );

}


/* =========================================
   AJOUTER AU PANIER
========================================= */

function addToCart(
    productId,
    size = "M"
) {

    const product =
        products.find(
            function (item) {

                return item.id === productId;

            }
        );


    if (!product) {

        console.error(
            "Produit introuvable."
        );

        return;

    }


    const existing =
        cart.find(
            function (item) {

                return (
                    item.id === productId &&
                    item.size === size
                );

            }
        );


    if (existing) {

        existing.quantity++;

    }

    else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            size: size,

            image: product.image,

            quantity: 1

        });

    }


    updateCart();

    openCart();

}


/* =========================================
   SUPPRIMER DU PANIER
========================================= */

function removeFromCart(
    productId,
    size
) {

    cart = cart.filter(
        function (item) {

            return !(
                item.id === productId &&
                item.size === size
            );

        }
    );


    updateCart();

}


/* =========================================
   CHANGER QUANTITÉ
========================================= */

function changeQuantity(
    productId,
    size,
    amount
) {

    const item =
        cart.find(
            function (product) {

                return (
                    product.id === productId &&
                    product.size === size
                );

            }
        );


    if (!item) {

        return;

    }


    item.quantity += amount;


    if (item.quantity <= 0) {

        removeFromCart(
            productId,
            size
        );

        return;

    }


    updateCart();

}


/* =========================================
   TOTAL PANIER
========================================= */

function calculateTotal() {

    return cart.reduce(
        function (total, item) {

            return (
                total +
                item.price *
                item.quantity
            );

        },
        0
    );

}


/* =========================================
   NOMBRE D'ARTICLES
========================================= */

function calculateItemCount() {

    return cart.reduce(
        function (total, item) {

            return (
                total +
                item.quantity
            );

        },
        0
    );

}


/* =========================================
   AFFICHAGE DU PANIER
========================================= */

function renderCart() {

    if (!cartContent) {

        return;

    }


    if (cart.length === 0) {

        cartContent.innerHTML = `
            <p class="empty-cart">
                Votre panier est vide.
            </p>
        `;

        return;

    }


    cartContent.innerHTML =
        cart.map(
            function (item) {

                return `

                    <div class="cart-product">

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                            onerror="
                                this.style.display='none'
                            "
                        >

                        <div class="cart-product-info">

                            <strong>
                                ${item.name}
                            </strong>

                            <span>
                                Taille : ${item.size}
                            </span>

                            <strong>
                                ${item.price.toFixed(2)} €
                            </strong>

                            <div class="quantity">

                                <button
                                    onclick="
                                        changeQuantity(
                                            ${item.id},
                                            '${item.size}',
                                            -1
                                        )
                                    "
                                >
                                    −
                                </button>

                                <span>
                                    ${item.quantity}
                                </span>

                                <button
                                    onclick="
                                        changeQuantity(
                                            ${item.id},
                                            '${item.size}',
                                            1
                                        )
                                    "
                                >
                                    +
                                </button>

                            </div>

                            <button
                                class="remove-product"
                                onclick="
                                    removeFromCart(
                                        ${item.id},
                                        '${item.size}'
                                    )
                                "
                            >
                                Supprimer
                            </button>

                        </div>

                    </div>

                `;

            }
        ).join("");

}


/* =========================================
   ACTUALISER LE PANIER
========================================= */

function updateCart() {

    const itemCount =
        calculateItemCount();

    const total =
        calculateTotal();


    if (cartCount) {

        cartCount.textContent =
            itemCount;

    }


    if (cartTotal) {

        cartTotal.textContent =
            total.toFixed(2) + " €";

    }


    renderCart();

}


/* =========================================
   RECHERCHE VAREN
========================================= */

const searchOverlay =
    document.getElementById("searchOverlay");

const closeSearch =
    document.getElementById("closeSearch");

const searchInput =
    document.getElementById("searchInput");

const searchResults =
    document.getElementById("searchResults");


/* OUVRIR */

if (searchBtn) {

    searchBtn.addEventListener(
        "click",
        function () {

            searchOverlay.classList.add("open");

            searchInput.focus();

            document.body.style.overflow =
                "hidden";

        }
    );

}


/* FERMER */

if (closeSearch) {

    closeSearch.addEventListener(
        "click",
        function () {

            searchOverlay.classList.remove(
                "open"
            );

            document.body.style.overflow =
                "";

        }
    );

}


/* ESC */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            searchOverlay.classList.contains("open")
        ) {

            searchOverlay.classList.remove(
                "open"
            );

            document.body.style.overflow =
                "";

        }

    }
);


/* RECHERCHE EN DIRECT */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            const query =
                searchInput.value
                    .toLowerCase()
                    .trim();


            if (!query) {

                searchResults.innerHTML =
                    "";

                return;

            }


            const results =
                products.filter(
                    function (product) {

                        return (
                            product.name
                                .toLowerCase()
                                .includes(query) ||

                            product.category
                                .toLowerCase()
                                .includes(query)
                        );

                    }
                );


            if (results.length === 0) {

                searchResults.innerHTML = `
                    <p>
                        Aucun produit trouvé.
                    </p>
                `;

                return;

            }


            searchResults.innerHTML =
                results.map(
                    function (product) {

                        return `

                            <div
                                class="search-result"
                                onclick="
                                    addToCart(
                                        ${product.id},
                                        'M'
                                    )
                                "
                            >

                                <img
                                    src="${product.image}"
                                    alt="${product.name}"
                                >

                                <h3>
                                    ${product.name}
                                </h3>

                                <p>
                                    ${product.price.toFixed(2)} €
                                </p>

                            </div>

                        `;

                    }
                ).join("");

        }
    );

}


/* =========================================
   SUGGESTIONS
========================================= */

document
    .querySelectorAll(
        ".suggestion-list button"
    )
    .forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    searchInput.value =
                        button.textContent.trim();

                    searchInput.dispatchEvent(
                        new Event("input")
                    );

                }
            );

        }
    );

/* =========================================
   NEWSLETTER
========================================= */

const newsletterForm =
    document.getElementById(
        "newsletterForm"
    );


if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const input =
                newsletterForm.querySelector(
                    "input"
                );


            const email =
                input.value.trim();


            if (!email) {

                alert(
                    "Veuillez entrer votre adresse e-mail."
                );

                return;

            }


            alert(
                "Merci ! Bienvenue dans l'univers VAREN."
            );


            input.value = "";

        }
    );

}


/* =========================================
   ANIMATION AU SCROLL
========================================= */

const animatedElements =
    document.querySelectorAll(
        ".category-card, " +
        ".vision-copy, " +
        ".vision-image, " +
        ".benefits > div"
    );


const observer =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.15
        }
    );


animatedElements.forEach(
    function (element) {

        observer.observe(element);

    }
);


/* =========================================
   INITIALISATION
========================================= */

updateCart();


console.log(
    "VAREN — Boutique initialisée."
);
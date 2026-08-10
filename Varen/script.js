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

/* =========================================
   CATALOGUE AUTOMATIQUE VAREN
========================================= */

const productsGrid =
    document.getElementById("productsGrid");

const categoryTitle =
    document.getElementById("categoryTitle");


/*
    INFORMATIONS GITHUB

    Remplace "TON-PSEUDO" par ton pseudo GitHub
*/

const GITHUB_USER = "Nekrat0";

const GITHUB_REPO = "VAREN.";

const IMAGE_BASE =
    `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/contents/images`;


/* =========================================
   CATÉGORIES
========================================= */

const categories = {

    homme: "Homme",

    femme: "Femme",

    enfants: "Enfants",

    nouveautes: "Nouveautés"

};


/* =========================================
   RÉCUPÉRER LES IMAGES
========================================= */

async function loadCategory(category) {

    if (!productsGrid) return;


    productsGrid.innerHTML = `
        <p class="loading-products">
            Chargement de la collection...
        </p>
    `;


    try {

        const response =
            await fetch(
                `${IMAGE_BASE}/${category}`
            );


        if (!response.ok) {

            throw new Error(
                "Impossible de récupérer les images."
            );

        }


        const files =
            await response.json();


        /*
            On garde uniquement
            les fichiers image
        */

        const images =
            files.filter(
                file =>
                    file.type === "file" &&
                    /\.(jpg|jpeg|png|webp|gif)$/i
                        .test(file.name)
            );


        if (images.length === 0) {

            productsGrid.innerHTML = `
                <p class="no-products">
                    Aucun article disponible
                    dans cette collection.
                </p>
            `;

            return;

        }


        /* =================================
           CRÉATION DES CARTES
        ================================= */

        productsGrid.innerHTML =
            images.map(
                function(image, index) {

                    /*
                        Transforme le nom du fichier
                        en nom lisible.

                        exemple :

                        linen-blazer.jpg

                        devient :

                        Linen Blazer
                    */

                    const productName =
                        image.name
                            .replace(
                                /\.[^/.]+$/,
                                ""
                            )
                            .replace(
                                /[-_]/g,
                                " "
                            )
                            .replace(
                                /\b\w/g,
                                letter =>
                                    letter.toUpperCase()
                            );


                    return `

                        <article
                            class="product-card"
                        >

                            <a
                                href="#"
                                class="product-link"
                            >

                                <div
                                    class="product-image"
                                >

                                    <img
                                        src="${image.download_url}"
                                        alt="${productName}"
                                        loading="lazy"
                                    >

                                </div>


                                <div
                                    class="product-info"
                                >

                                    <h2>
                                        ${productName}
                                    </h2>

                                    <p>
                                        Prix à définir
                                    </p>

                                </div>

                            </a>

                        </article>

                    `;

                }
            ).join("");


    }

    catch (error) {

        console.error(error);


        productsGrid.innerHTML = `
            <p class="no-products">
                Impossible de charger
                les articles.
            </p>
        `;

    }

}


/* =========================================
   DÉTECTER LA CATÉGORIE
========================================= */

if (productsGrid) {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const category =
        params.get("categorie") || "homme";


    if (categoryTitle) {

        categoryTitle.textContent =
            categories[category] ||
            "Collection";

    }


    if (categories[category]) {

        loadCategory(category);

    }

}

/* =========================================
   NOUVEAUTÉS AUTOMATIQUES
========================================= */

const newProducts =
    document.getElementById("newProducts");

const newPrev =
    document.getElementById("newPrev");

const newNext =
    document.getElementById("newNext");


/* =========================================
   DOSSIERS À SCANNER
========================================= */

const newCategories = [
    "homme",
    "femme",
    "enfants"
];


/* =========================================
   RÉCUPÉRER LES NOUVEAUTÉS
========================================= */

async function loadNewArrivals() {

    if (!newProducts) return;


    newProducts.innerHTML = `
        <p class="loading-products">
            Chargement des nouveautés...
        </p>
    `;


    try {

        let allNewProducts = [];


        /*
            On parcourt :

            images/homme/
            images/femme/
            images/enfants/
        */

        for (
            const category
            of newCategories
        ) {

            const response =
                await fetch(
                    `${IMAGE_BASE}/${category}`
                );


            if (!response.ok) {

                continue;

            }


            const files =
                await response.json();


            /*
                On garde uniquement
                les images commençant par NEW_
            */

            const newFiles =
                files.filter(
                    file =>

                        file.type === "file" &&

                        /^NEW_/i.test(
                            file.name
                        ) &&

                        /\.(jpg|jpeg|png|webp|gif)$/i
                            .test(file.name)
                );


            newFiles.forEach(
                function(file) {

                    const cleanName =
                        file.name
                            .replace(
                                /^NEW_/i,
                                ""
                            )
                            .replace(
                                /\.[^/.]+$/,
                                ""
                            )
                            .replace(
                                /[-_]/g,
                                " "
                            )
                            .replace(
                                /\b\w/g,
                                letter =>
                                    letter.toUpperCase()
                            );


                    allNewProducts.push({

                        name: cleanName,

                        category: category,

                        image:
                            file.download_url

                    });

                }
            );

        }


        /* =================================
           AUCUNE NOUVEAUTÉ
        ================================= */

        if (
            allNewProducts.length === 0
        ) {

            newProducts.innerHTML = `
                <p class="no-products">
                    Aucune nouveauté pour le moment.
                </p>
            `;

            return;

        }


        /* =================================
           AFFICHAGE
        ================================= */

        newProducts.innerHTML =
            allNewProducts.map(
                function(product) {

                    const categoryName =
                        categories[
                            product.category
                        ] ||
                        product.category;


                    return `

                        <article
                            class="new-product-card"
                        >

                            <div
                                class="new-product-image"
                            >

                                <img
                                    src="${product.image}"
                                    alt="${product.name}"
                                    loading="lazy"
                                >

                            </div>


                            <div
                                class="new-product-info"
                            >

                                <h3>
                                    ${product.name}
                                </h3>

                                <span
                                    class="new-product-category"
                                >
                                    ${categoryName}
                                </span>

                                <p>
                                    Prix à définir
                                </p>

                            </div>

                        </article>

                    `;

                }
            ).join("");


    }

    catch (error) {

        console.error(
            "Erreur nouveautés :",
            error
        );


        newProducts.innerHTML = `
            <p class="no-products">
                Impossible de charger
                les nouveautés.
            </p>
        `;

    }

}


/* =========================================
   BOUTON ←
========================================= */

if (newPrev) {

    newPrev.addEventListener(
        "click",
        function() {

            newProducts.scrollBy({

                left: -500,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================
   BOUTON →
========================================= */

if (newNext) {

    newNext.addEventListener(
        "click",
        function() {

            newProducts.scrollBy({

                left: 500,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================
   LANCER
========================================= */

loadNewArrivals();

/* =========================================
   DÉFILEMENT AUTOMATIQUE DES NOUVEAUTÉS
========================================= */

let autoScrollInterval;

function startNewProductsAutoScroll() {

    if (!newProducts) return;

    autoScrollInterval = setInterval(() => {

        const maxScroll =
            newProducts.scrollWidth -
            newProducts.clientWidth;

        /*
            Si on arrive à la fin,
            on revient doucement au début.
        */

        if (
            newProducts.scrollLeft >=
            maxScroll - 5
        ) {

            newProducts.scrollTo({

                left: 0,

                behavior: "smooth"

            });

        } else {

            newProducts.scrollBy({

                left: 280,

                behavior: "smooth"

            });

        }

    }, 3000); // toutes les 3 secondes

}


/* =========================================
   PAUSE AU SURVOL
========================================= */

if (newProducts) {

    newProducts.addEventListener(
        "mouseenter",
        () => clearInterval(autoScrollInterval)
    );

    newProducts.addEventListener(
        "mouseleave",
        () => startNewProductsAutoScroll()
    );

}


/* =========================================
   LANCER LE DÉFILEMENT
========================================= */

startNewProductsAutoScroll();
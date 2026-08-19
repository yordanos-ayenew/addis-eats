const DELIVERY_FEE = 30;
const CART_STORAGE_KEY = "addisEatsCart";
const state = {
    dishes: [],
    cart: [],
    search: "",
    category: "all"

};
const menu = document.querySelector("#menu");
const categoryFilters = document.querySelector(".category-filters");
const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");
const cartButton = document.querySelector("#cartButton");
const cartBadge = document.querySelector("#cartBadge");
const cartList = document.querySelector("#cart-list");
const cartCount = document.querySelector("#cart-count");
const subtotalElement = document.querySelector("#subtotal");
const deliveryElement = document.querySelector("#delivery-fee");
const totalElement = document.querySelector("#total");
const clearCartButton = document.querySelector("#clear-cart");
const checkoutButton = document.querySelector("#checkout");
const userButton = document.querySelector("#userButton");
const userDropdown = document.querySelector("#userDropdown");

async function loadMenu() {
    menu.textContent = "Loading menu...";
    try {
        const res = await fetch("data/menu.json");
        if (!res.ok) {
            throw new Error("Failed to load menu data.");
        }
        state.dishes =
            await response.json();
        render();
    } catch (error) {
        console.error(error);
        menu.innerHTML = `<p class="error-message">
                Sorry, we could not load the menu.
            </p>`;
    }
}

function render() {
    renderMenu();
    renderCart();
}

function renderMenu() {
    const searchTerm =
        state.search.toLowerCase().trim();
    const filteredDishes =
        state.dishes.filter(dish => {
            const matchesCategory =
                state.category === "all" ||
                dish.category === state.category;
            const matchesSearch =
                dish.name
                    .toLowerCase()
                    .includes(searchTerm);
            return (
                matchesCategory &&
                matchesSearch
            );
        });
    if (filteredDishes.length === 0) {
        menu.innerHTML = `<p class="no-results">
                No dishes found.
            </p>`;
        return;
    }

    menu.innerHTML = filteredDishes
            .map(dish => `
                <article
                    class="dish-card"
                    data-id="${dish.id}"
                    data-category="${dish.category}">

                    <img src="${dish.image}" alt="${dish.alt}" class="dish-img">

                    <div class="dish-info">
                        <h3 class="dish-title">${dish.name}</h3>
                        <p class="dish-description">${dish.description}</p>
                        <div class="dish-footer">
                            <span class="price">
                                ETB ${dish.price}
                            </span>
                            <button
                                class="add-to-cart-btn"
                                data-id="${dish.id}">
                                Add to Cart
                                <span class="plus-icon">+</span>
                            </button>
                        </div>
                    </div>
                </article>
            `).join("");
}

categoryFilters.addEventListener("click", function (event) {
        const button =
            event.target.closest(".filter-btn");
        if (!button) {
            return;
        }
        document
            .querySelectorAll(".filter-btn")
            .forEach(btn => {
                btn.classList.remove("active");
            });
        button.classList.add("active");
        state.category =
            button.dataset.filter;
        render();
    });

function performSearch() {
    state.search = searchInput.value.trim();
    render();
}

searchButton.addEventListener(
    "click",
    performSearch
);

searchInput.addEventListener(
    "keydown",
    function (event) {
        if (event.key === "Enter") {
            performSearch();
        }
    });

function loadCart() {
    const savedCart =
        localStorage.getItem(
            CART_STORAGE_KEY
        );
    if (!savedCart) {
        state.cart = [];
        return;
    }
    try {
        state.cart =
            JSON.parse(savedCart);
    } catch (error) {
        console.error(
            "Could not load saved cart.", error);
        state.cart = [];
    }
}

function saveCart() {
    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(state.cart)
    );
}

function addToCart(id) {
    const dish = state.dishes.find(
            dish => dish.id === id
        );
    if (!dish) {
        return;
    }
    const existingItem = state.cart.find(
            item => item.id === id
        );
    if (existingItem) {
        existingItem.qty++;
    } else {
        state.cart.push({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            image: dish.image,
            qty: 1
        });
    }
    saveCart();
    render();
}

function changeQuantity(id, change) {
    const item = state.cart.find(
            item => item.id === id
        );
    if (!item) {
        return;
    }
    item.qty += change;
    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    saveCart();
    render();
}

function removeFromCart(id) {
    state.cart = state.cart.filter(
            item => item.id !== id
        );
    saveCart();
    render();

}

function calculateSubtotal() {
    return state.cart.reduce(
        (total, item) => {
            return total + item.price * item.qty;}, 0);
}

function calculateItemCount() {
    return state.cart.reduce(
        (total, item) => {
            return total + item.qty;}, 0);
}

function renderCart() {
    cartList.innerHTML = "";
    if (state.cart.length === 0) {
        cartList.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty.</p>
            </div>
        `;
    }
    else {
        state.cart.forEach(item => {
            const cartItem =
                document.createElement("div");
            cartItem.className =
                "cart-item";
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>
                        ${item.name}
                    </h3>
                    <div class="cart-price">
                        ETB ${item.price}
                    </div>

                    <div class="quantity">
                        <button
                            data-action="decrease"
                            data-id="${item.id}">−
                        </button>
                        <span>
                            ${item.qty}
                        </span>
                        <button
                            data-action="increase"
                            data-id="${item.id}">+
                        </button>
                    </div>
                </div>
                <button
                    class="remove-item"
                    data-action="remove"
                    data-id="${item.id}">Remove
                </button>
            `;
            cartList.append(cartItem);
        });
    }

    const subtotal =
        calculateSubtotal();
    const delivery =
        state.cart.length > 0
            ? DELIVERY_FEE
            : 0;
    const total =
        subtotal + delivery;
    const itemCount =
        calculateItemCount();
    subtotalElement.textContent =
        `ETB ${subtotal}`;
    deliveryElement.textContent =
        `ETB ${delivery}`;
    totalElement.textContent =
        `ETB ${total}`;
    cartCount.textContent =
        `(${itemCount})`;
    cartBadge.textContent =
        itemCount;
}

menu.addEventListener("click", function (event) {
        const button =
            event.target.closest(".add-to-cart-btn");
        if (!button) {
            return;
        }
        const id =
            Number(button.dataset.id);
        addToCart(id);
    }
);

cartList.addEventListener("click", function (event) {
        const button =
            event.target.closest("button");
        if (!button) {
            return;
        }
        const id =
            Number(button.dataset.id);
        const action =
            button.dataset.action;
        if (action === "increase") {
            changeQuantity(id, 1);
        }
        if (action === "decrease") {
            changeQuantity(id, -1);
        }
        if (action === "remove") {
            removeFromCart(id);
        }
    }
);

clearCartButton.addEventListener("click", function () {
        state.cart = [];
        saveCart();
        render();
    }
);

cartButton.addEventListener("click", function () {
        document.querySelector(".cart-section")
            .scrollIntoView({behavior: "smooth"});
    }
);

checkoutButton.addEventListener("click", function () {
        if (state.cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }
        alert("Proceeding to checkout!");
    }
);

userButton.addEventListener("click", function (event) {
        event.stopPropagation();
        userDropdown.classList.toggle("show");
    }
);

document.addEventListener("click",
    function () {
        userDropdown.classList.remove("show");
    }
);

async function init() {
    loadCart();
    await loadMenu();
}
init();
const DELIVERY_FEE = 30;
const CART_STORAGE_KEY = "addisEatsCart";
const PHONE = /^(?:\+251|0)9\d{8}$/;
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
const userButton = document.querySelector("#userButton");

const checkoutForm = document.querySelector("#checkout");
const customerName = document.querySelector("#name");
const customerPhone = document.querySelector("#phone");
const deliveryArea = document.querySelector("#area");
const checkoutMessage = document.querySelector("#checkout-message");

async function loadMenu() {
    menu.textContent = "Loading menu...";
    try {
        const res = await fetch("data/menu.json");
        if (!res.ok) {
            throw new Error("Failed to load menu data.");
        }
        state.dishes =
            await res.json();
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
        const parsedCart = JSON.parse(savedCart);
        if (!Array.isArray(parsedCart)) {
            state.cart = [];
            return;
        }
        state.cart = parsedCart;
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
            const price = item?.price ?? 0;
            const qty = item?.qty ?? 0;
            return total + price * qty;}, 0);
}

function calculateItemCount() {
    return state.cart.reduce(
        (total, item) => {
            const qty = item?.qty ?? 0;
            return total + qty;}, 0);
}

function calculateCartTotal() {
    const subtotal = calculateSubtotal();
    const delivery =
        state.cart.length > 0 ? DELIVERY_FEE : 0;
    return {
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}

function createCartItem(item) {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
            <h3>${item.name}</h3>
            <div class="cart-price">
                ETB ${item.price}
            </div>
            <div class="quantity">
                <button
                    data-action="decrease"
                    data-id="${item.id}">-
                </button>
                <span>${item.qty}</span>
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
    return cartItem;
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
            const cartItem = createCartItem(item);
            cartList.append(cartItem);
        });
    }

    const {
        subtotal,
        delivery,
        total
    } = calculateCartTotal();
    const itemCount = calculateItemCount();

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

function validate({ name, phone, cart }) {
    if (!name) {
        return "Please enter your name.";
    }
    if (!PHONE.test(phone)) {
        return "Enter a valid Ethiopian phone.";
    }
    if (cart.length === 0) {
        return "Your cart is empty.";
    }
    return "";
}

function placeOrder(data) {
    const {total} = calculateCartTotal();
    const order = {
        name: data.name,
        phone: data.phone,
        area: data.area,
        items: [...state.cart],
        total: total,
        placedAt: new Date().toISOString()
    };
    console.log("Order placed:", order);
    state.cart = [];
    saveCart();
    render();
    checkoutMessage.textContent =
        `Order placed — ${total} ETB, delivering to ${data.area}.`;
    checkoutMessage.className = "success";
    checkoutForm.reset();
}

checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const data = {
        name: customerName.value.trim(),
        phone: customerPhone.value.trim(),
        area: deliveryArea.value,
        cart: state.cart
    };
    const error = validate(data);
    checkoutMessage.textContent = error;
    if (error) {
        checkoutMessage.className = "error";
        return;
    }
    checkoutMessage.textContent = "";
    placeOrder(data);
});

async function init() {
    loadCart();
    await loadMenu();
}
init();
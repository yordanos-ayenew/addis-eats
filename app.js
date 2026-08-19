document.querySelector('.category-filters').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  const category = e.target.dataset.filter;
  document.querySelectorAll('.dish-card').forEach(card => {
    const isMatch = category === 'all' || card.dataset.category === category;
    card.style.display = isMatch ? 'flex' : 'none';
  });
});
const DELIVERY_FEE = 30;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartList = document.querySelector("#cart-list");
const cartCount = document.querySelector("#cart-count");
const subtotalElement = document.querySelector("#subtotal");
const deliveryElement = document.querySelector("#delivery-fee");
const totalElement = document.querySelector("#total");
const clearCartButton = document.querySelector("#clear-cart");
const checkoutButton = document.querySelector("#checkout");

const menu = document.querySelector("#menu");

function addToCart(id) {
    const card = document.querySelector(`.dish-card[data-id="${id}"]`);

    const name = card.querySelector(".dish-title").textContent;
    const price = Number(
        card.querySelector(".price").textContent.replace("ETB", "").trim()
    );
    const image = card.querySelector(".dish-img").getAttribute("src");

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }

    saveCart();
    renderCart();
}

function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }

    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}

function calculateSubtotal() {
    return cart.reduce((total, item) => {
        return total + item.price * item.qty;
    }, 0);
}

function renderCart() {
    cartList.innerHTML = "";

    if (cart.length === 0) {
        cartList.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty.</p>
            </div>
        `;
    } else {
        cart.forEach(item => {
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
                            data-id="${item.id}">
                            −
                        </button>

                        <span>${item.qty}</span>

                        <button
                            data-action="increase"
                            data-id="${item.id}">
                            +
                        </button>
                    </div>
                </div>

                <button
                    class="remove-item"
                    data-action="remove"
                    data-id="${item.id}">
                    Remove
                </button>
            `;

            cartList.append(cartItem);
        });
    }

    const subtotal = calculateSubtotal();
    const delivery = cart.length > 0 ? DELIVERY_FEE : 0;
    const total = subtotal + delivery;

    subtotalElement.textContent = `ETB ${subtotal}`;
    deliveryElement.textContent = `ETB ${delivery}`;
    totalElement.textContent = `ETB ${total}`;

    const itemCount = cart.reduce((sum, item) => {
        return sum + item.qty;
    }, 0);

    cartCount.textContent = `(${itemCount})`;
}

menu.addEventListener("click", function(e) {
    const button = e.target.closest(".add-to-cart-btn");

    if (!button) return;

    const card = button.closest(".dish-card");
    const id = Number(card.dataset.id);

    addToCart(id);
});

cartList.addEventListener("click", function(e) {
    const button = e.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") {
        changeQuantity(id, 1);
    }

    if (action === "decrease") {
        changeQuantity(id, -1);
    }

    if (action === "remove") {
        removeFromCart(id);
    }
});

clearCartButton.addEventListener("click", function() {
    cart = [];

    saveCart();
    renderCart();
});

checkoutButton.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("Proceeding to checkout!");
});

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

renderCart();
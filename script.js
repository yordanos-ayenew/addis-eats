const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");


searchButton.addEventListener("click", function () {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {

        alert("Please enter a dish to search.");

        return;
    }

    alert("Searching for: " + searchValue);

});
searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchButton.click();

    }

});
let cartCount = 3;

const cartBadge = document.getElementById("cartBadge");
const cartButton = document.getElementById("cartButton");


function updateCart() {

    cartBadge.textContent = cartCount;

}


cartButton.addEventListener("click", function () {

    alert("You have " + cartCount + " items in your cart.");

});
const userButton = document.getElementById("userButton");
const userDropdown = document.getElementById("userDropdown");


userButton.addEventListener("click", function (event) {

    event.stopPropagation();

    userDropdown.classList.toggle("show");

});
document.addEventListener("click", function () {

    userDropdown.classList.remove("show");

});
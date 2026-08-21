# Addis Eats — Day 24 Test Plan

## 1. Add Items to Cart

### Test
1. Open the application.
2. Click "Add to Cart" on a dish.
3. Check the cart.

### Expected Result
- The dish appears in the cart.
- The quantity is 1.
- The cart badge increases.
- The subtotal, delivery fee, and total are updated.

---

## 2. Increase and Decrease Quantity

### Test
1. Add a dish to the cart.
2. Click the `+` button.
3. Click the `-` button.

### Expected Result
- `+` increases the quantity by 1.
- `-` decreases the quantity by 1.
- The subtotal and total update correctly.
- When the quantity reaches 0, the item is removed.

---

## 3. Remove an Item

### Test
1. Add a dish to the cart.
2. Click "Remove".

### Expected Result
- The item disappears from the cart.
- The cart count updates.
- The subtotal and total update.

---

## 4. Clear Cart

### Test
1. Add multiple dishes.
2. Click "Clear all".

### Expected Result
- All items are removed.
- The cart displays "Your cart is empty."
- The cart badge becomes 0.
- Subtotal becomes ETB 0.
- Delivery fee becomes ETB 0.
- Total becomes ETB 0.

---

## 5. Search

### Test
1. Enter an existing dish name such as `Doro Wot`.
2. Click Search.
3. Search for a dish that does not exist.

### Expected Result
- Matching dishes are displayed.
- Searching for a missing dish displays "No dishes found."

---

## 6. Category Filtering

### Test
1. Click each category filter:
   - All
   - Wot Dishes
   - Kitfo
   - Vegetarian
   - Drinks

### Expected Result
- Only dishes belonging to the selected category are displayed.
- The selected filter becomes active.

---

## 7. Checkout — Empty Fields

### Test
1. Make sure the cart contains an item.
2. Leave the name empty.
3. Submit the checkout form.

### Expected Result
The form displays:

`Please enter your name.`

No order is placed.

---

## 8. Checkout — Invalid Phone

### Test
1. Add an item to the cart.
2. Enter a valid name.
3. Enter an invalid phone number such as `12345`.
4. Submit the form.

### Expected Result
The form displays:

`Enter a valid Ethiopian phone.`

No order is placed.

---

## 9. Checkout — Empty Cart

### Test
1. Make sure the cart is empty.
2. Enter a name and valid phone number.
3. Submit the checkout form.

### Expected Result
The form displays:

`Your cart is empty.`

No order is placed.

---

## 10. Successful Checkout

### Test
1. Add a dish to the cart.
2. Enter a valid name.
3. Enter a valid Ethiopian phone number.
4. Select a delivery area.
5. Submit the form.

### Expected Result
- An order is created.
- The order is logged in the console.
- A success message is displayed.
- The cart is cleared.
- The form is reset.
- The total is shown in the confirmation message.

---

## 11. Cart Persistence

### Test
1. Add one or more dishes to the cart.
2. Reload the page.

### Expected Result
- The cart items remain after reloading.
- Quantities remain correct.
- The cart badge, subtotal, delivery fee, and total are restored.

---

## 12. Broken Menu Data

### Test
1. Temporarily change the menu data URL in `app.js` so that it points to a nonexistent file.
2. Reload the page.

### Expected Result
- The application does not crash.
- An error message is displayed:
  "Sorry, we could not load the menu."

---

## 13. Responsive Layout

### Test
1. Open the application on a desktop-sized screen.
2. Resize the browser to tablet and mobile sizes.

### Expected Result
- The menu changes from 3 columns to 2 columns and then to 1 column.
- The header adapts to smaller screens.
- The cart remains usable.
- Checkout remains usable on mobile.
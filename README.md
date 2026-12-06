# Project 05 — Mini E-Commerce App with Interactive Cart

A responsive mini shop built with semantic HTML5, CSS3, and vanilla JavaScript. Product data is stored in a JavaScript array of objects and the cart is persisted in LocalStorage.

## Features
- 8 sample products across Desk, Home, Carry, and Lifestyle categories
- Dynamic product catalogue rendering from JavaScript objects
- Category filter
- Add products to cart
- Increase and decrease quantities
- Remove individual products
- Live item count, subtotal, delivery fee, and grand total
- Totals calculated with `reduce()` and product lookup with `find()`
- INR formatting with `toLocaleString("en-IN", { style: "currency", currency: "INR" })`
- Delivery fee: ₹40 when subtotal is above ₹0 and below ₹500; free delivery at ₹500 or more
- Friendly empty-cart message
- Checkout preview in an HTML `<dialog>` element
- Clearly labelled demo checkout; no payment is taken and no card details are requested
- Cart saved in LocalStorage and restored after refresh
- Responsive desktop and mobile layout
- Safe text rendering with `textContent`

## Project structure
```text
mini-ecommerce-interactive-cart/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Run locally
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Open `index.html` with the Live Server extension.
4. Add products, change quantities, remove items, and open the checkout preview.
5. Refresh the page to verify the cart persists.

## Delivery calculation
- Subtotal is calculated from each product's numeric price multiplied by its quantity.
- If the subtotal is greater than ₹0 and less than ₹500, delivery is ₹40.
- If the subtotal is ₹500 or more, delivery is free.
- Grand total = subtotal + delivery.

## Test before submission
- [ ] Products are rendered from the JavaScript data array
- [ ] Add to cart updates the item count
- [ ] Quantity plus/minus buttons work
- [ ] Removing an item works, including the final item
- [ ] Empty-cart message appears when no products remain
- [ ] Subtotal, delivery, and grand total are correct
- [ ] ₹40 delivery applies below ₹500; delivery is free at ₹500+
- [ ] Cart remains after refreshing
- [ ] Checkout preview lists items and totals
- [ ] Checkout clearly states that it is a demo with no payment
- [ ] Layout works on mobile

## What to submit
As stated on page 3 of the InternCircle Project 05 guide:
1. Link to the live app
2. Link to the source code
3. A short note saying which option you chose and how totals are calculated

The selected option is the shop / mini e-commerce app. This is a demonstration project only and does not process payments.

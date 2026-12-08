
// Product Array of Objects
const products = [
    { name: "Premium Rice", price: 80 },
    { name: "Mineral Water", price: 20 },
    { name: "Potato Chips", price: 30 },
    { name: "Fresh Milk", price: 90 },
    { name: "Bananas", price: 40 },
    { name: "Dish Soap", price: 60 }
];

// Customer Array of Objects
let customers = [
    { id: 101, name: "Rahim", membership: "Gold", points: 1200 },
    { id: 102, name: "Karim", membership: "Silver", points: 800 },
    { id: 103, name: "Sumaiya", membership: "Platinum", points: 2500 },
    { id: 104, name: "Nusrat", membership: "Gold", points: 1500 },
    { id: 105, name: "Hasan", membership: "Silver", points: 600 }
];


// Cart and Wishlist Arrays
let cart = [];
let wishlist = [];

// Login Status
let loggedIn = false;


// 1. Customer Registration Validation
function validateForm() {

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const password = document.getElementById("customerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = document.getElementById("customerAge").value;

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmError = document.getElementById("confirmError");

    nameError.innerHTML = "";
    emailError.innerHTML = "";
    passwordError.innerHTML = "";
    confirmError.innerHTML = "";

    if (name === "") {
        nameError.innerHTML = "Name is required.";
        return false;
    }
    else if (email === "") {
        emailError.innerHTML = "Email is required.";
        return false;
    }
    else if (password.length < 8) {
        passwordError.innerHTML = "Password must be at least 8 characters.";
        return false;
    }
    else if (password !== confirmPassword) {
        confirmError.innerHTML = "Passwords do not match.";
        return false;
    }
    else if (age !== "" && (Number(age) < 13 || Number(age) > 100)) {
        alert("Please enter a valid age.");
        return false;
    }
    else {

        let emailExists = false;

        for (const user of users) {
            if (user.email === email) {
                emailExists = true;
            }
        }

        if (emailExists === true) {
            emailError.innerHTML = "This email is already registered.";
            return false;
        }

        const membershipOptions = document.getElementsByName("membership");
        let selectedMembership = "Regular";

        for (const option of membershipOptions) {
            if (option.checked === true) {
                selectedMembership = option.value;
            }
        }

        const newCustomer = {
            id: customers.length + 101,
            name: name,
            email: email,
            membership: selectedMembership,
            points: 0
        };

        customers.push(newCustomer);

        users.push({
            email: email,
            password: password
        });

        console.log(customers);
        console.log(users);

        alert("Registration successful. You can now login.");

        document.getElementById("customerForm").reset();
        document.getElementById("registerButton").disabled = true;

        return false;
    }
}


// 2. Register Button Enable / Disable
function checkTerms() {

    const terms = document.getElementById("terms");
    const registerButton = document.getElementById("registerButton");

    if (terms.checked === true) {
        registerButton.disabled = false;
    }
    else {
        registerButton.disabled = true;
    }
}


// 3. Customer Login
function loginCustomer() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");
    const logoutButton = document.getElementById("logoutButton");

    let userFound = false;

    for (const user of users) {
        if (user.email === email && user.password === password) {
            userFound = true;
            break;
        }
    }

    if (userFound === true) {
        loggedIn = true;
        message.innerHTML = "Login successful. Welcome to SuperShop!";
        message.style.color = "green";
        logoutButton.style.display = "block";
    }
    else {
        message.innerHTML = "Invalid email or password.";
        message.style.color = "red";
    }

    return false;
}


// 4. Customer Logout
function logoutCustomer() {

    loggedIn = false;

    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";
    document.getElementById("loginMessage").innerHTML = "You have logged out.";
    document.getElementById("logoutButton").style.display = "none";
}


// 5. Membership Plan using switch
function membershipReward(plan) {

    let reward;

    switch (plan) {

        case "Silver":
            reward = 5;
            break;

        case "Gold":
            reward = 10;
            break;

        case "Platinum":
            reward = 15;
            break;

        default:
            reward = 0;
    }

    return reward;
}


// 6. Add Product to Wishlist
function toggleWishlist(button, productName) {

    const position = wishlist.indexOf(productName);

    if (position === -1) {
        wishlist.push(productName);
        button.innerHTML = "Added to Wishlist";
        button.style.backgroundColor = "green";
    }
    else {
        wishlist = wishlist.slice(0, position).concat(wishlist.slice(position + 1));
        button.innerHTML = "Add to Wishlist";
        button.style.backgroundColor = "#1e40af";
    }

    console.log(wishlist);
}


// 7. Add Product to Cart
function addToCart(productName, productPrice) {

    let found = false;

    for (const item of cart) {

        if (item.name === productName) {
            item.quantity++;
            found = true;
            break;
        }
    }

    if (found === false) {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }

    renderCart();
    console.log(cart);
}


// 8. Display Cart using createElement and appendChild
function renderCart() {

    const cartLines = document.getElementById("cartLines");
    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");

    if (cartLines === null) {
        return;
    }

    cartLines.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.innerHTML = "Your cart is empty.";
        cartLines.appendChild(emptyMessage);
    }

    for (const item of cart) {

        const line = document.createElement("div");
        line.className = "cart-line";

        line.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>Price: ৳${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <button onclick="changeQuantity('${item.name}', 1)">+</button>
                <button onclick="changeQuantity('${item.name}', -1)">-</button>
                <button onclick="removeCartItem('${item.name}')">Remove</button>
            </div>
            <strong>৳${item.price * item.quantity}</strong>
        `;

        cartLines.appendChild(line);
        subtotal += item.price * item.quantity;
    }

    subtotalElement.innerHTML = "৳" + subtotal;
    totalElement.innerHTML = "৳" + subtotal;
}


// 9. Increase and Decrease Quantity
function changeQuantity(productName, amount) {

    for (const item of cart) {

        if (item.name === productName) {
            item.quantity += amount;

            if (item.quantity <= 0) {
                removeCartItem(productName);
                return;
            }
        }
    }

    renderCart();
}


// 10. Remove Product from Cart
function removeCartItem(productName) {

    let position = -1;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].name === productName) {
            position = i;
            break;
        }
    }

    if (position !== -1) {
        cart = cart.slice(0, position).concat(cart.slice(position + 1));
    }

    renderCart();
}


// 11. Payment Method using switch
function changePayment() {

    const payment = document.getElementById("paymentMethod").value;
    const message = document.getElementById("paymentMessage");

    switch (payment) {

        case "Cash":
            message.innerHTML = "Selected Payment: Cash";
            break;

        case "Card":
            message.innerHTML = "Selected Payment: Card (Demo)";
            break;

        case "Mobile Banking":
            message.innerHTML = "Selected Payment: Mobile Banking (Demo)";
            break;

        default:
            message.innerHTML = "Select a payment method.";
    }
}


// 12. Complete Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add a product.");
        return;
    }

    let receipt = [];
    let total = 0;

    for (const item of cart) {

        const line = item.name + " x " + item.quantity
            + " = ৳" + (item.price * item.quantity);

        receipt.push(line);
        total += item.price * item.quantity;
    }

    const receiptText = receipt.join("\n");

    alert("SUPER SHOP RECEIPT\n\n" + receiptText
        + "\n\nTotal: ৳" + total
        + "\n\nDemo checkout completed.");

    while (cart.length > 0) {
        cart.pop();
    }

    renderCart();
}


// 13. addEventListener
document.addEventListener("DOMContentLoaded", function () {

    renderCart();

    const checkoutButton = document.getElementById("checkoutButton");

    if (checkoutButton !== null) {
        checkoutButton.addEventListener("click", function () {
            console.log("Checkout button clicked.");
        });
    }

    const customerForm = document.getElementById("customerForm");

    if (customerForm !== null) {
        customerForm.addEventListener("reset", function () {
            document.getElementById("registerButton").disabled = true;
        });
    }
});

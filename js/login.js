/* =====================================================================
   login.js - One login form for all Super Shop user roles
   ---------------------------------------------------------------------
   The username (or email) and password are checked against the users array.
   Each active role opens its own dashboard in the combined project folder.
   ===================================================================== */

function validateLogin() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;
    let isValid = true;

    clearLoginErrors();

    if (isEmpty(username)) {
        showError("username", "Please enter your username or email.");
        isValid = false;
    }
    let isPosDemoCredential =
        (username.toLowerCase() === "pos" || username.toLowerCase() === "pos@supershop.com") &&
        password === "pos1234";

    if (isEmpty(password)) {
        showError("password", "Please enter your password.");
        isValid = false;
    } else if (password.length < 8 && !isPosDemoCredential) {
        showError("password", "Password must be at least 8 characters.");
        isValid = false;
    }
    if (isValid === false) {
        return false;
    }

    let foundUser = null;
    for (const user of users) {
        let sameName = user.username.toLowerCase() === username.toLowerCase();
        let sameEmail = user.email.toLowerCase() === username.toLowerCase();
        if (sameName || sameEmail) {
            foundUser = user;
            break;
        }
    }

    if (foundUser === null || foundUser.password !== password) {
        showMessage("loginMessage", "Wrong username or password. Please try again.", "error");
        return false;
    }
    if (foundUser.status === "Pending") {
        showMessage("loginMessage", "Hello " + foundUser.name + ", your account is waiting for admin approval.", "info");
        return false;
    }
    if (foundUser.status === "Blocked") {
        showMessage("loginMessage", "This account is blocked. Please contact the administrator.", "error");
        return false;
    }

    let form = document.getElementById("loginForm");
    switch (foundUser.role) {
        case "Admin":
            form.action = "overview.html";
            return true;
        case "Manager":
            form.action = "manager.html";
            return true;
        case "Store Manager":
        case "Inventory":
            form.action = "Index-Inventory.html";
            return true;
        case "POS-Customer":
            form.action = "index-pos-customer.html";
            return true;
        default:
            showMessage("loginMessage", "This account role is not recognized.", "error");
            return false;
    }
}

function clearLoginErrors() {
    clearErrors(["username", "password"]);
    hideMessage("loginMessage");
}

function togglePassword() {
    let passwordInput = document.getElementById("password");
    if (document.getElementById("showPassword").checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
}

function fillDemo(username, password) {
    document.getElementById("username").value = username;
    document.getElementById("password").value = password;
    clearLoginErrors();
}

// Shows the Create Account form without leaving index.html.
function showRegister() {
    document.getElementById("loginView").style.display = "none";
    document.getElementById("registerView").style.display = "block";
    hideMessage("registerMessage");
    clearErrors(["newName", "newUsername", "newEmail", "newPassword", "confirmPassword", "newRole"]);
}

function showLogin() {
    document.getElementById("registerView").style.display = "none";
    document.getElementById("loginView").style.display = "block";
    hideMessage("registerMessage");
    clearLoginErrors();
}

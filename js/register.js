/* =====================================================================
   register.js - Create a new Super Shop account
   ---------------------------------------------------------------------
   A new account is pushed into the users array. It stays in browser
   memory only and is lost when the page is reloaded or left.
   ===================================================================== */

function validateRegister() {
    let name = document.getElementById("newName").value.trim();
    let username = document.getElementById("newUsername").value.trim();
    let email = document.getElementById("newEmail").value.trim();
    let password = document.getElementById("newPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let role = document.getElementById("newRole").value;
    let isValid = true;

    clearErrors(["newName", "newUsername", "newEmail", "newPassword", "confirmPassword", "newRole"]);
    hideMessage("registerMessage");

    if (name.length < 3) {
        showError("newName", "Name must be at least 3 characters.");
        isValid = false;
    }
    if (username.length < 4) {
        showError("newUsername", "Username must be at least 4 characters.");
        isValid = false;
    } else if (username.indexOf(" ") !== -1) {
        showError("newUsername", "Username cannot contain spaces.");
        isValid = false;
    } else if (isTaken("username", username)) {
        showError("newUsername", "This username is already taken.");
        isValid = false;
    }
    if (isEmpty(email)) {
        showError("newEmail", "Email is required.");
        isValid = false;
    } else if (isValidEmail(email) === false) {
        showError("newEmail", "Please enter a valid email address.");
        isValid = false;
    } else if (isTaken("email", email)) {
        showError("newEmail", "This email is already registered.");
        isValid = false;
    }
    if (password.length < 8) {
        showError("newPassword", "Password must be at least 8 characters.");
        isValid = false;
    }
    if (confirmPassword === "" || confirmPassword !== password) {
        showError("confirmPassword", "Password and Confirm Password must match.");
        isValid = false;
    }
    if (role === "") {
        showError("newRole", "Please choose an account type.");
        isValid = false;
    }

    if (isValid === false) {
        showMessage("registerMessage", "Please fix the fields marked in red.", "error");
        return false;
    }

    let newUser = {
        id: nextId("U", users),
        name: name,
        username: username,
        password: password,
        email: email,
        role: role,
        status: "Active"
    };
    users.push(newUser);
    activityLog.push({ time: nowString(), user: username, type: "User", message: "Created a " + role + " account" });

    showMessage("registerMessage", "Account created successfully. You can now sign in with your new username and password.", "success");
    document.getElementById("username").value = username;
    document.getElementById("password").value = "";
    document.getElementById("registerForm").reset();
    return false;
}

function isTaken(property, value) {
    for (const user of users) {
        if (user[property] !== undefined && String(user[property]).toLowerCase() === value.toLowerCase()) {
            return true;
        }
    }
    return false;
}

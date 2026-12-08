/* =====================================================================
   access-control.js - Create, Read, Update and Delete Users
   ===================================================================== */

let editUserIndex = -1;

function addLog(type, message) {
    activityLog.push({ time: nowString(), user: "admin", type: type, message: message });
}

function renderUsers() {
    let roleFilter = document.getElementById("userRoleFilter").value;
    let statusFilter = document.getElementById("userStatusFilter").value;
    let rows = "";
    let shown = 0;

    for (let i = 0; i < users.length; i++) {
        let user = users[i];
        let matchesRole = (roleFilter === "All" || user.role === roleFilter);
        let matchesStatus = (statusFilter === "All" || user.status === statusFilter);

        if (matchesRole && matchesStatus) {
            let roleClass = "role-customer";
            switch (user.role) {
                case "Admin": roleClass = "role-admin"; break;
                case "Manager": roleClass = "role-manager"; break;
                case "Store Manager": roleClass = "role-store"; break;
                case "POS-Customer": roleClass = "role-customer"; break;
            }

            let statusClass = "status-active";
            if (user.status === "Pending") {
                statusClass = "status-pending";
            } else if (user.status === "Blocked") {
                statusClass = "status-blocked";
            }

            let statusAction = "";
            if (user.status === "Blocked") {
                statusAction = "<button type='button' class='table-action action-enable' onclick='changeUserStatus(" + i + ", \"Active\")'>Enable</button>";
            } else {
                statusAction = "<button type='button' class='table-action action-block' onclick='changeUserStatus(" + i + ", \"Blocked\")'>Block</button>";
            }

            rows += "<tr>" +
                        "<td><div class='user-cell'><span class='user-avatar'>" + user.name[0].toUpperCase() + "</span><span><strong>" + user.name + "</strong><small>" + user.username + " · " + user.email + "</small></span></div></td>" +
                        "<td><span class='role-badge " + roleClass + "'>" + user.role + "</span></td>" +
                        "<td><span class='status-badge " + statusClass + "'>" + user.status + "</span></td>" +
                        "<td><div class='action-group'><button type='button' class='table-action action-edit' onclick='editUser(" + i + ")'>Edit</button>" + statusAction +
                        "<button type='button' class='table-action action-delete' onclick='deleteUser(" + i + ")'>Delete</button></div></td>" +
                    "</tr>";
            shown++;
        }
    }

    if (shown === 0) {
        rows = "<tr><td colspan='4' class='empty-row'>No users match the selected filters.</td></tr>";
    }
    document.getElementById("userTableBody").innerHTML = rows;
    document.getElementById("userCount").innerHTML = shown + " of " + users.length + " users";
}

function saveUser() {
    let name = document.getElementById("userName").value.trim();
    let username = document.getElementById("userUsername").value.trim();
    let email = document.getElementById("userEmail").value.trim();
    let password = document.getElementById("userPassword").value;
    let role = document.getElementById("userRole").value;
    let status = document.getElementById("userStatus").value;
    let isValid = true;

    clearErrors(["userName", "userUsername", "userEmail", "userPassword", "userRole"]);
    hideMessage("userMessage");

    if (name.length < 3) {
        showError("userName", "Name must be at least 3 characters.");
        isValid = false;
    }
    if (username.length < 4) {
        showError("userUsername", "Username must be at least 4 characters.");
        isValid = false;
    } else if (usernameUsedByOther(username)) {
        showError("userUsername", "This username is already used by another account.");
        isValid = false;
    }
    if (isValidEmail(email) === false) {
        showError("userEmail", "Please enter a valid email address.");
        isValid = false;
    } else if (emailUsedByOther(email)) {
        showError("userEmail", "This email is already used by another account.");
        isValid = false;
    }
    if (password.length < 8) {
        showError("userPassword", "Password must be at least 8 characters.");
        isValid = false;
    }
    if (role === "") {
        showError("userRole", "Please choose a user role.");
        isValid = false;
    }
    if (isValid === false) {
        showMessage("userMessage", "Please fix the fields marked in red.", "error");
        return false;
    }

    if (editUserIndex === -1) {
        let newUser = {
            id: nextId("U", users), name: name, username: username,
            password: password, email: email, role: role, status: status
        };
        users.push(newUser);
        addLog("User", "Created " + role + " account for " + name);
        showMessage("userMessage", "User " + name + " was added successfully.", "success");
    } else {
        let user = users[editUserIndex];
        user.name = name;
        user.username = username;
        user.email = email;
        user.password = password;
        user.role = role;
        user.status = status;
        addLog("User", "Updated account for " + name);
        showMessage("userMessage", "User " + name + " was updated successfully.", "success");
    }

    resetUserForm();
    renderUsers();
    return false;
}

function usernameUsedByOther(username) {
    for (let i = 0; i < users.length; i++) {
        if (i !== editUserIndex && users[i].username.toLowerCase() === username.toLowerCase()) {
            return true;
        }
    }
    return false;
}

function emailUsedByOther(email) {
    for (let i = 0; i < users.length; i++) {
        if (i !== editUserIndex && users[i].email.toLowerCase() === email.toLowerCase()) {
            return true;
        }
    }
    return false;
}

function editUser(index) {
    let user = users[index];
    editUserIndex = index;
    document.getElementById("userName").value = user.name;
    document.getElementById("userUsername").value = user.username;
    document.getElementById("userEmail").value = user.email;
    document.getElementById("userPassword").value = user.password;
    document.getElementById("userRole").value = user.role;
    document.getElementById("userStatus").value = user.status;
    document.getElementById("userFormTitle").innerHTML = "Edit user " + user.id;
    document.getElementById("userSaveButton").innerHTML = "Update user";
    hideMessage("userMessage");
    clearErrors(["userName", "userUsername", "userEmail", "userPassword", "userRole"]);
}

function changeUserStatus(index, status) {
    let user = users[index];
    if (user.id === "U-001" && status === "Blocked") {
        showMessage("userMessage", "The main admin account cannot be blocked from this demo.", "error");
        return;
    }
    user.status = status;
    addLog("Security", status + " account for " + user.name);
    renderUsers();
}

function deleteUser(index) {
    let user = users[index];
    if (user.id === "U-001") {
        showMessage("userMessage", "The main admin account cannot be deleted.", "error");
        return;
    }
    users = removeAt(users, index);
    addLog("User", "Deleted account for " + user.name);
    showMessage("userMessage", "User " + user.name + " was deleted.", "info");
    resetUserForm();
    renderUsers();
}

function resetUserForm() {
    editUserIndex = -1;
    document.getElementById("userForm").reset();
    clearErrors(["userName", "userUsername", "userEmail", "userPassword", "userRole"]);
    document.getElementById("userFormTitle").innerHTML = "Add new user";
    document.getElementById("userSaveButton").innerHTML = "Add user";
}

renderUsers();

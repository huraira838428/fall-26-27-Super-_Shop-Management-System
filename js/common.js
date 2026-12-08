/* =====================================================================
   common.js - Helper functions shared by the project pages
   ===================================================================== */

function showError(fieldId, message) {
    document.getElementById(fieldId + "Error").innerHTML = message;
    let field = document.getElementById(fieldId);
    if (field !== null) {
        field.className = "input-error";
    }
}

function clearError(fieldId) {
    let error = document.getElementById(fieldId + "Error");
    if (error !== null) {
        error.innerHTML = "";
    }
    let field = document.getElementById(fieldId);
    if (field !== null) {
        field.className = "";
    }
}

function clearErrors(fieldIds) {
    for (let i = 0; i < fieldIds.length; i++) {
        clearError(fieldIds[i]);
    }
}

function showMessage(boxId, message, type) {
    let box = document.getElementById(boxId);
    box.innerHTML = message;
    box.className = "message " + type;
    box.style.display = "block";
}

function hideMessage(boxId) {
    let box = document.getElementById(boxId);
    if (box !== null) {
        box.style.display = "none";
    }
}

function isEmpty(value) {
    return value.trim() === "";
}

function isValidEmail(email) {
    let atPosition = email.indexOf("@");
    let dotPosition = email.indexOf(".", atPosition);
    if (atPosition < 1) { return false; }
    if (dotPosition < atPosition + 2) { return false; }
    if (dotPosition === email.length - 1) { return false; }
    return true;
}

function nextId(prefix, list) {
    let biggest = 0;
    let digits = 3;
    for (let i = 0; i < list.length; i++) {
        let numberText = list[i].id.slice(prefix.length + 1);
        digits = numberText.length;
        if (Number(numberText) > biggest) {
            biggest = Number(numberText);
        }
    }
    let newNumber = String(biggest + 1);
    while (newNumber.length < digits) {
        newNumber = "0" + newNumber;
    }
    return prefix + "-" + newNumber;
}

function containsText(text, keyword) {
    return String(text).toLowerCase().indexOf(keyword.toLowerCase()) !== -1;
}

function nowString() {
    let now = new Date();
    let month = now.getMonth() + 1;
    let day = now.getDate();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    if (month < 10) { month = "0" + month; }
    if (day < 10) { day = "0" + day; }
    if (hours < 10) { hours = "0" + hours; }
    if (minutes < 10) { minutes = "0" + minutes; }
    return now.getFullYear() + "-" + month + "-" + day + " " + hours + ":" + minutes;
}

function todayString() {
    return nowString().slice(0, 10);
}

function removeAt(list, index) {
    return list.slice(0, index).concat(list.slice(index + 1));
}

function logout() {
    window.location.href = "index.html";
}

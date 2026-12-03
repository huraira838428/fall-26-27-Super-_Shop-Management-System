
// Employee Array
let employees = [];

// Enable Register Button
function checkTerms() {
    let terms = document.getElementById("termsCheckbox");
    let button = document.getElementById("registerBtn");

    button.disabled = !terms.checked;
}

// Add Employee
function addEmployee() {

    let id = document.getElementById("employeeId").value;
    let name = document.getElementById("managerEmployeeName").value;
    let email = document.getElementById("employeeEmail").value;
    let phone = document.getElementById("employeePhone").value;
    let date = document.getElementById("joiningDate").value;
    let department = document.getElementById("employeeDepartment").value;

    let password = document.getElementById("employeePassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let error = document.getElementById("employeeFormError");

    // Password Validation
    if (password !== confirmPassword) {
        error.innerHTML = "Passwords do not match!";
        error.style.display = "block";
        return false;
    }

    let employment = document.querySelector(
        'input[name="employmentType"]:checked'
    );

    if (!employment) {
        error.innerHTML = "Select employment type!";
        return false;
    }

    // Employee Object
    let employee = {
        id: id,
        name: name,
        email: email,
        phone: phone,
        date: date,
        department: department,
        type: employment.value
    };

    employees.push(employee);

    console.log(employees);

    error.innerHTML = "";
    alert("Employee added successfully!");

    displayEmployees();

    document.getElementById("employeeForm").reset();

    document.getElementById("registerBtn").disabled = true;

    return false;
}

// Display Employee Table
function displayEmployees() {

    let table = document.getElementById("employeeTableBody");

    table.innerHTML = "";

    for (let employee of employees) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.department}</td>
        `;

        table.appendChild(row);
    }

    document.getElementById("totalEmployees").innerHTML =
        employees.length;
}

// Search Employee
function searchEmployees() {

    let search = document.getElementById("searchEmployee")
        .value.toLowerCase();

    let table = document.getElementById("employeeTableBody");

    table.innerHTML = "";

    for (let employee of employees) {

        if (
            employee.name.toLowerCase().includes(search) ||
            employee.id.toLowerCase().includes(search)
        ) {

            let row = document.createElement("tr");

            row.innerHTML = `
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
            `;

            table.appendChild(row);
        }
    }
}

// Performance Calculation
function calculatePerformance() {

    let target = Number(document.getElementById("target").value);
    let achieved = Number(document.getElementById("achieved").value);

    let result = document.getElementById("performanceResult");

    if (target <= 0 || achieved < 0) {
        result.innerHTML = "Enter valid numbers!";
        return false;
    }

    let percentage = (achieved / target) * 100;

    let status = percentage >= 100 ? "Excellent" : "Needs Improvement";

    result.innerHTML =
        "Performance: " + percentage.toFixed(2) + "% - " + status;

    return false;
}

/* =====================================================================
   overview.js - Business Snapshot and Sales Performance
   ---------------------------------------------------------------------
   Uses arrays, loops, functions, switch, DOM and innerHTML.
   ===================================================================== */

function formatNumber(number) {
    let text = String(Number(number));
    let result = "";
    let digitsAdded = 0;
    for (let i = text.length - 1; i >= 0; i--) {
        result = text[i] + result;
        digitsAdded++;
        if (digitsAdded % 3 === 0 && i > 0) {
            result = "," + result;
        }
    }
    return result;
}

function taka(amount) {
    return "৳" + formatNumber(amount);
}

function generateOverview() {
    let totalSales = 0;
    let totalOrders = 0;
    let activeUsers = 0;
    let lowStock = 0;

    for (const sale of salesData) {
        totalSales += sale.amount;
        totalOrders += sale.orders;
    }
    for (const user of users) {
        if (user.status === "Active") { activeUsers++; }
    }
    for (const product of products) {
        if (product.stock < 10) { lowStock++; }
    }

    let todaySales = salesData[salesData.length - 1];
    let averageOrder = 0;
    if (totalOrders > 0) {
        averageOrder = Math.round(totalSales / totalOrders);
    }

    document.getElementById("statSales").innerHTML = taka(totalSales);
    document.getElementById("statOrders").innerHTML = formatNumber(totalOrders);
    document.getElementById("statProducts").innerHTML = products.length;
    document.getElementById("statActiveUsers").innerHTML = activeUsers;
    document.getElementById("weeklySales").innerHTML = taka(totalSales);
    document.getElementById("averageOrder").innerHTML = taka(averageOrder);
    document.getElementById("todayOrders").innerHTML = todaySales.orders;
    document.getElementById("lowStockCount").innerHTML = lowStock;
    document.getElementById("teamCount").innerHTML = users.length;
    document.getElementById("todayLabel").innerHTML = todayString();

    drawSalesChart();
    renderRecentActivity();
}

function drawSalesChart() {
    let html = "";
    let highest = 0;
    for (let i = 0; i < salesData.length; i++) {
        if (salesData[i].amount > highest) { highest = salesData[i].amount; }
    }
    for (let i = 0; i < salesData.length; i++) {
        let percent = 0;
        if (highest > 0) {
            percent = Math.round(salesData[i].amount / highest * 100);
        }
        html += "<div class='chart-column'>" +
                    "<span class='chart-value'>" + Math.round(salesData[i].amount / 1000) + "k</span>" +
                    "<div class='chart-bar-track'><div class='chart-bar-fill' style='height:" + percent + "%'></div></div>" +
                    "<span class='chart-day'>" + salesData[i].day + "</span>" +
                "</div>";
    }
    document.getElementById("salesChart").innerHTML = html;
}

function renderRecentActivity() {
    let rows = "";
    let start = activityLog.length - 1;
    let end = start - 3;
    let shown = 0;
    for (let i = start; i >= 0 && i > end; i--) {
        let entry = activityLog[i];
        rows += "<tr>" +
                    "<td><strong>" + entry.message + "</strong></td>" +
                    "<td><span class='table-user'>" + entry.user + "</span></td>" +
                    "<td>" + getTypeBadge(entry.type) + "</td>" +
                    "<td class='muted-cell'>" + entry.time + "</td>" +
                "</tr>";
        shown++;
    }
    if (shown === 0) {
        rows = "<tr><td colspan='4' class='empty-row'>No activity to show.</td></tr>";
    }
    document.getElementById("recentActivityBody").innerHTML = rows;
}

function getTypeBadge(type) {
    let badgeClass;
    switch (type) {
        case "User": badgeClass = "badge-blue"; break;
        case "Security": badgeClass = "badge-red"; break;
        case "Sales": badgeClass = "badge-green"; break;
        case "System": badgeClass = "badge-purple"; break;
        default: badgeClass = "badge-grey";
    }
    return "<span class='badge " + badgeClass + "'>" + type + "</span>";
}

generateOverview();

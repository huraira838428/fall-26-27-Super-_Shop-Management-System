/* =====================================================================
   activity-log.js - Activity Log Monitor
   ===================================================================== */

function renderLog() {
    let typeFilter = document.getElementById("logTypeFilter").value;
    let board = document.getElementById("logBoard");
    let html = "";
    let shown = 0;
    let userEvents = 0;
    let systemEvents = 0;

    for (let i = activityLog.length - 1; i >= 0; i--) {
        let entry = activityLog[i];
        if (entry.type === "User" || entry.type === "Security") {
            userEvents++;
        } else {
            systemEvents++;
        }
        let matchesType = (typeFilter === "All" || entry.type === typeFilter);
        if (matchesType) {
            html += "<div class='log-item'>" +
                        "<span class='log-symbol'>" + getLogSymbol(entry.type) + "</span>" +
                        "<div class='log-copy'><div class='log-meta'><strong>" + entry.user + "</strong><span>" + entry.time + "</span></div>" +
                        "<p>" + entry.message + "</p><div class='log-tags'>" + getTypeBadge(entry.type) + "</div></div>" +
                    "</div>";
            shown++;
        }
    }
    if (shown === 0) {
        html = "<p class='empty-row'>No activity matches the selected type.</p>";
    }
    board.innerHTML = html;
    document.getElementById("logCount").innerHTML = shown + " entries";
    document.getElementById("logTotal").innerHTML = activityLog.length;
    document.getElementById("logUserEvents").innerHTML = userEvents;
    document.getElementById("logSystemEvents").innerHTML = systemEvents;
}

function getLogSymbol(type) {
    switch (type) {
        case "User": return "♙";
        case "Security": return "⌑";
        case "Sales": return "৳";
        case "System": return "⚙";
        default: return "•";
    }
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

function clearLog() {
    activityLog = [];
    activityLog.push({ time: nowString(), user: "admin", type: "Security", message: "Activity log was cleared by admin" });
    renderLog();
}

renderLog();

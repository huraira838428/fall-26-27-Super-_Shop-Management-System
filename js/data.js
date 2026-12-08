/* =====================================================================
   data.js - Sample data for the Super Shop Management System
   ---------------------------------------------------------------------
   All data is stored in JavaScript arrays and objects in browser memory.
   No localStorage or database is used in this learning prototype.
   ===================================================================== */

// System users: Admin, Manager, Store Manager and POS-Customer
let users = [
    { id: "U-001", name: "Arif Hossain", username: "admin", password: "admin1234", email: "admin@supershop.com", role: "Admin", status: "Active" },
    { id: "U-002", name: "Nusrat Jahan", username: "manager", password: "manager1234", email: "manager@supershop.com", role: "Manager", status: "Active" },
    { id: "U-003", name: "Sabbir Ahmed", username: "store", password: "store1234", email: "store@supershop.com", role: "Store Manager", status: "Active" },
    { id: "U-004", name: "Mim Akter", username: "pos", password: "pos1234", email: "pos@supershop.com", role: "POS-Customer", status: "Active" },
    { id: "U-005", name: "Rashed Karim", username: "cashier01", password: "cashier1234", email: "rashed@supershop.com", role: "POS-Customer", status: "Pending" },
    { id: "U-006", name: "Farzana Islam", username: "farzana", password: "farzana1234", email: "farzana@supershop.com", role: "Store Manager", status: "Blocked" }
];

// Product catalogue: used for the Business Snapshot
let products = [
    { id: "P-101", name: "Fresh Milk 1L", category: "Dairy", stock: 42, price: 95 },
    { id: "P-102", name: "Premium Rice 5kg", category: "Grocery", stock: 18, price: 420 },
    { id: "P-103", name: "Sunflower Oil 2L", category: "Grocery", stock: 8, price: 365 },
    { id: "P-104", name: "Brown Bread", category: "Bakery", stock: 24, price: 80 },
    { id: "P-105", name: "Eggs (12 pcs)", category: "Dairy", stock: 5, price: 150 },
    { id: "P-106", name: "Orange Juice 1L", category: "Beverage", stock: 31, price: 190 },
    { id: "P-107", name: "Dishwashing Liquid", category: "Household", stock: 16, price: 135 },
    { id: "P-108", name: "Mineral Water 1L", category: "Beverage", stock: 55, price: 25 }
];

// Sales records for the last seven days (demo values in BDT)
let salesData = [
    { day: "Mon", amount: 18500, orders: 42 },
    { day: "Tue", amount: 22300, orders: 48 },
    { day: "Wed", amount: 19800, orders: 45 },
    { day: "Thu", amount: 26400, orders: 56 },
    { day: "Fri", amount: 31200, orders: 64 },
    { day: "Sat", amount: 28700, orders: 59 },
    { day: "Sun", amount: 35600, orders: 73 }
];

// Activity log: newest entries are displayed first
let activityLog = [
    { time: "2026-12-01 09:45", user: "admin", type: "User", message: "Signed in to the admin dashboard" },
    { time: "2026-12-01 09:20", user: "manager", type: "Sales", message: "Reviewed the weekly sales performance" },
    { time: "2026-12-01 08:55", user: "store", type: "System", message: "Checked the stock summary" },
    { time: "2026-11-30 17:30", user: "admin", type: "Security", message: "Reviewed user access permissions" },
    { time: "2026-11-30 16:10", user: "pos", type: "Sales", message: "Completed a point-of-sale transaction" },
    { time: "2026-11-30 14:05", user: "admin", type: "User", message: "Created Store Manager account" },
    { time: "2026-11-29 11:40", user: "store", type: "System", message: "Updated product stock information" }
];

# fall-26-27-super_shop_management_system
CSC 3215 group project: Super Shop Management System
# Super Shop Management System

A front-end learning project built with HTML5, CSS3 and JavaScript. It follows the same beginner-friendly patterns as the supplied reference code: arrays of objects, functions, `if` / `switch`, loops, form validation, DOM access, `innerHTML`, and simple CSS classes.

## Project pages

- `index.html` — Login page and Create Account form. Create Account opens inside this page.
- `overview.html` — Admin Overview, Business Snapshot and Sales Performance.
- `access-control.html` — Add, edit, delete, filter by role or status, block and enable users.
- `activity-log.html` — View, filter by activity type and clear activity records.

## Folder structure

```text
supershop-management-system/
│
├── index.html
├── overview.html
├── access-control.html
├── activity-log.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    ├── data.js
    ├── common.js
    ├── login.js
    ├── register.js
    ├── overview.js
    ├── access-control.js
    └── activity-log.js
```

## Demo accounts

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin1234` |
| Manager | `manager` | `manager1234` |
| Store Manager | `store` | `store1234` |
| POS-Customer | `pos` | `pos1234` |

Only the Admin dashboard pages are included. Manager, Store Manager and POS-Customer login attempts are checked, but their dashboards are not part of this requested prototype.

## How to run

1. Extract the ZIP file.
2. Open the `supershop-management-system` folder in VS Code.
3. Open `index.html` in a browser, or use Live Server.
4. Sign in with `admin` / `admin1234`.
5. Use the left navigation to open Overview, Access Control and Activity Log.

## Data limitation

No `localStorage`, database or server is used. Data exists in JavaScript arrays in the current page only. Creating an account is possible from the Create Account view, but the new account is lost when the page is reloaded or navigated away from. Changes made in Access Control and Activity Log are also temporary. Since the pages are separate HTML files and no backend or browser storage is used, data is reinitialized when another page is opened.

This is a front-end demonstration, not production authentication. Passwords are sample values in front-end JavaScript and must not be used for real accounts.

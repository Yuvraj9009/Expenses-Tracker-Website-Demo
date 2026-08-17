# BudgetWise — Personal Budget Tracker
> **Track. Understand. Improve.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript_ES6+-f7df1e?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-e34f26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Modern_Variables-1572b6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Chart.js](https://img.shields.io/badge/Data_Viz-Chart.js_v4-ff6384?logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)

A modern, responsive, client-side personal finance dashboard built from scratch with Vanilla JavaScript, semantic HTML5, CSS3 Custom Properties, and interactive Chart.js visualizations.

---

## 📌 Project Overview

Managing personal finances often involves clunky spreadsheets or complex applications requiring server logins. **BudgetWise** provides an intuitive, privacy-first, zero-backend dashboard to track income, control expenses, monitor monthly budget utilization, and explore visual analytics directly in the browser.

---

## ✨ Key Features

### 1. 📊 Real-Time Financial Dashboard
* **Total Balance**: Real-time net savings calculation (`Total Income - Total Expenses`).
* **Cash Flow Tracking**: High-contrast indicators for total income inflow and total expense outflow.
* **Monthly Budget Monitor**: Set monthly spending limits with color-coded progress feedback:
  * 🟢 **Normal (<70%)**: On Track
  * 🟡 **Warning (70%–90%)**: Caution Alert
  * 🔴 **Danger (90%–100%)**: Critical Limit
  * 🟣 **Exceeded (>100%)**: Visual warning pulse with overspent delta.
* **Recent Activity Widget**: Quick preview of the latest 5 recorded transactions with category badges.

### 2. ⚡ Full CRUD Transaction Management
* **Add Transactions**: Modal-driven creation with support for both Income & Expense types.
* **Category Auto-Switching**: Expense categories (*Food, Shopping, Transport, Bills, Entertainment, Health, Education, Other*) and Income categories (*Salary, Freelance, Business, Investment, Gift, Other*).
* **Inline Edit & Update**: Modify any transaction without duplicates while preserving unique IDs.
* **Safe Deletion**: Custom accessible confirmation modal before permanent removal.

### 3. 🔍 Live Multi-Criteria Search & Filtering
* **Instant Text Search**: Live search matching descriptions or categories in real-time.
* **Type Filtering**: Filter by All, Income, or Expense.
* **Category Filtering**: Filter by standard and custom categories.
* **Date Filtering**: Preset options (*All, This Month, Last Month*) or granular *Custom Date Range*.
* **Combined Querying**: Search, type, category, and date filters all work simultaneously.

### 4. 📈 Interactive Analytics & Charts (Chart.js)
* **Expense by Category**: Doughnut chart showing proportional expense distribution with dynamic center totals.
* **Income vs. Expense**: Grouped bar chart comparing monthly cash inflows and outflows.
* **Spending Trend**: Smooth curve line chart with gradient fill tracking daily and weekly expense trajectory.
* **Timeframe Selector**: Toggle analytics between *This Month*, *Last 3 Months*, or *All Time*.
* **Dark Mode Synchronization**: Chart axes, grids, and tooltips automatically update when switching themes.

### 5. 💡 Smart Financial Insights
* Rule-based dynamic JavaScript analysis engine providing actionable financial feedback:
  * Identifies highest spending category and percentage share for the current month.
  * Alerts when spending crosses budget thresholds.
  * Calculates monthly savings rate (`(Income - Expenses) / Income * 100`).
  * Compares Month-over-Month (MoM) spending trajectories.

### 6. 🌓 Modern SaaS UI & Accessibility
* **Theme Switcher**: Instant light/dark mode toggle saved in LocalStorage.
* **Localized Indian Rupee (₹)**: Formatted with standard `Intl.NumberFormat('en-IN', ...)`.
* **Mobile-Responsive**: Desktop table transforms into clean, touch-friendly card layouts on mobile devices.
* **Keyboard Accessible**: Modal trap focus and `Escape` key listeners.
* **Toast Notification System**: Non-blocking animated toasts for CRUD and theme events.
* **CSV Data Export**: One-click download of all transaction records as `budgetwise-transactions.csv`.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic layout structure, accessible forms, ARIA dialogs |
| **CSS3** | CSS variables, Flexbox, CSS Grid, animations, media queries |
| **Vanilla JavaScript (ES6+)** | State management, calculations, DOM manipulation, LocalStorage CRUD |
| **Chart.js (v4 CDN)** | Dynamic Doughnut, Bar, and Line data visualizations |
| **Lucide Icons (CDN)** | Crisp, modern SVG icons |

---

## 📁 Project Structure

```text
budgetwise/
│
├── index.html              # Main single-page application entry point
├── css/
│   └── style.css           # Design system, CSS variables, SaaS light/dark styles
├── js/
│   └── app.js              # State, LocalStorage CRUD, calculations, Chart.js & insights
├── assets/
│   └── icons/              # Static icon assets & favicons
├── .gitignore              # Standard git exclusion rules
└── README.md               # Comprehensive documentation & portfolio guide
```

---

## 💡 Key JavaScript Concepts Demonstrated

1. **State & Storage Management**: Centralized application state synchronized with browser `localStorage`.
2. **DOM Manipulation & Event Delegation**: Dynamic table and card rendering, delegated listeners for edit and delete actions.
3. **Advanced Array Methods**: Heavy use of `.map()`, `.filter()`, `.reduce()`, and `.sort()` for multi-criteria filtering and financial aggregations.
4. **Defensive Programming**: Safe JSON parsing with fallback recovery against corrupted local storage.
5. **Chart Lifecycle Management**: Dynamic instantiation, updates, destruction, and theme re-styling of Chart.js objects.
6. **Form Validation**: Strict client-side validation preventing negative numbers, empty required fields, and excessive lengths without using browser `alert()`.
7. **Blob & File API**: Generating dynamic CSV files from JavaScript objects for client-side download.

---

## 🚀 Getting Started / Local Setup

No build tools, node packages, or complex configurations are required.

### Method 1: Direct File Opening
1. Clone or download this repository:
   ```bash
   git clone https://github.com/your-username/budgetwise.git
   ```
2. Navigate to the project directory and open `index.html` in any web browser.

### Method 2: Live Server (VS Code)
1. Open the folder in Visual Studio Code.
2. Click **Go Live** via the Live Server extension.

---

## 🌐 GitHub Pages Deployment

The application uses 100% relative asset paths (`./css/style.css`, `./js/app.js`), making it completely GitHub Pages ready:

1. Push the code to a GitHub repository.
2. Go to **Settings** > **Pages**.
3. Under **Source**, select `Deploy from a branch` -> `main` -> `/ (root)`.
4. Click **Save** — the live link will be generated in seconds!

---

## 📄 Resume Description (For B.Sc. IT Freshers & Portfolio)

### Project Summary
> **BudgetWise — Personal Budget Tracker**
> *Developed a responsive, single-page personal finance web application using Vanilla JavaScript (ES6+), semantic HTML5, and CSS3 custom properties with zero external backend dependencies. Integrated Chart.js to visualize multi-period spending patterns across Doughnut, Bar, and Line charts, and implemented full CRUD operations with persistent LocalStorage, multi-criteria live filtering, and an automated rule-based financial insights engine.*

### Key Skills Demonstrated
* **Frontend Development**: HTML5, Modern CSS3 (Grid, Flexbox, Variables), Responsive Web Design
* **JavaScript (ES6+)**: DOM Manipulation, Event Handling, Array Higher-Order Functions, Object Mapping
* **Data Management**: Browser LocalStorage CRUD, CSV Data Export via Blob API
* **Data Visualization**: Chart.js Integration, Theme Synchronization, Custom Tooltips
* **UX / UI Design**: Light/Dark Theme, Modals, Non-blocking Toasts, Keyboard Accessibility

---

## 🔮 Future Improvements Roadmap

* 🔐 User Authentication (Firebase Auth / OAuth)
* ☁️ Cloud Database Sync (Supabase / MongoDB)
* 🤖 AI-Powered Financial Advice (Google Gemini API integration)
* 🔁 Recurring Transactions & Reminders (Subscriptions, Rent)
* 💱 Multi-Currency Support (USD, EUR, GBP conversion)
* 📑 PDF Monthly Summary Report Generation

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

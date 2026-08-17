/**
 * BudgetWise — Personal Budget Tracker
 * Core Application Logic (Vanilla JavaScript ES6+)
 * 
 * Architecture:
 * 1. State Management & Storage Layer
 * 2. Category Configuration & Seed Data
 * 3. Currency & Date Utility Functions
 * 4. Transaction CRUD Engine
 * 5. Budget Management & Calculation Engine
 * 6. Dynamic Smart Financial Insights Generator
 * 7. Chart.js Data Visualizations & Theme Synchronizer
 * 8. Search, Filtering & CSV Export
 * 9. UI Controllers (Modals, Toasts, Theme, Nav)
 * 10. Initialization Lifecycle
 */

'use strict';

// =============================================================================
// 1. STATE & CONSTANTS
// =============================================================================

const STORAGE_KEYS = {
  TRANSACTIONS: 'budgetwise_transactions_v1',
  BUDGET: 'budgetwise_monthly_budget_v1',
  THEME: 'budgetwise_theme_v1'
};

const CATEGORIES = {
  expense: [
    { id: 'Food', label: 'Food & Dining', icon: 'utensils', color: '#f97316' },
    { id: 'Shopping', label: 'Shopping', icon: 'shopping-bag', color: '#ec4899' },
    { id: 'Transport', label: 'Transport', icon: 'car', color: '#3b82f6' },
    { id: 'Bills', label: 'Bills & Utilities', icon: 'zap', color: '#eab308' },
    { id: 'Entertainment', label: 'Entertainment', icon: 'film', color: '#8b5cf6' },
    { id: 'Health', label: 'Health & Fitness', icon: 'heart-pulse', color: '#10b981' },
    { id: 'Education', label: 'Education', icon: 'graduation-cap', color: '#06b6d4' },
    { id: 'Other', label: 'Other Expense', icon: 'more-horizontal', color: '#64748b' }
  ],
  income: [
    { id: 'Salary', label: 'Salary', icon: 'briefcase', color: '#10b981' },
    { id: 'Freelance', label: 'Freelance', icon: 'laptop', color: '#3b82f6' },
    { id: 'Business', label: 'Business', icon: 'building', color: '#8b5cf6' },
    { id: 'Investment', label: 'Investment', icon: 'trending-up', color: '#f59e0b' },
    { id: 'Gift', label: 'Gift', icon: 'gift', color: '#ec4899' },
    { id: 'Other Income', label: 'Other Income', icon: 'plus-circle', color: '#64748b' }
  ]
};

const state = {
  transactions: [],
  budget: 25000,
  theme: 'light',
  filters: {
    search: '',
    type: 'all',
    category: 'all',
    date: 'thisMonth',
    startDate: '',
    endDate: ''
  },
  chartPeriod: 'currentMonth', // 'currentMonth', 'last3Months', 'all'
  charts: {
    category: null,
    incomeExpense: null,
    trend: null
  },
  activeModal: null,
  editingTxnId: null,
  deletingTxnId: null
};

// =============================================================================
// 2. DOM CACHED SELECTORS
// =============================================================================

const DOM = {
  // Theme & Navigation
  html: document.documentElement,
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeIcon: document.getElementById('themeIcon'),
  currentMonthText: document.getElementById('currentMonthText'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  navMenu: document.getElementById('navMenu'),
  navLinks: document.querySelectorAll('.nav-link'),

  // Summary Metrics
  totalBalanceDisplay: document.getElementById('totalBalanceDisplay'),
  balanceStatusBadge: document.getElementById('balanceStatusBadge'),
  totalIncomeDisplay: document.getElementById('totalIncomeDisplay'),
  incomeCountDisplay: document.getElementById('incomeCountDisplay'),
  totalExpenseDisplay: document.getElementById('totalExpenseDisplay'),
  expenseCountDisplay: document.getElementById('expenseCountDisplay'),
  budgetLimitDisplay: document.getElementById('budgetLimitDisplay'),
  budgetSpentDisplay: document.getElementById('budgetSpentDisplay'),
  budgetRemainingDisplay: document.getElementById('budgetRemainingDisplay'),
  budgetProgressBar: document.getElementById('budgetProgressBar'),
  budgetUsagePercent: document.getElementById('budgetUsagePercent'),
  budgetStatusMessage: document.getElementById('budgetStatusMessage'),
  editBudgetCardBtn: document.getElementById('editBudgetCardBtn'),
  setBudgetQuickBtn: document.getElementById('setBudgetQuickBtn'),

  // Insights & Recent
  insightsContainer: document.getElementById('insightsContainer'),
  recentTransactionsList: document.getElementById('recentTransactionsList'),
  viewAllRecentBtn: document.getElementById('viewAllRecentBtn'),

  // Analytics
  analyticsPeriodBtns: document.querySelectorAll('.btn-filter-pill'),
  categoryTotalBadge: document.getElementById('categoryTotalBadge'),
  categoryChart: document.getElementById('categoryChart'),
  categoryChartEmpty: document.getElementById('categoryChartEmpty'),
  incomeExpenseChart: document.getElementById('incomeExpenseChart'),
  incomeExpenseChartEmpty: document.getElementById('incomeExpenseChartEmpty'),
  trendChart: document.getElementById('trendChart'),
  trendChartEmpty: document.getElementById('trendChartEmpty'),

  // Filters & Table
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  typeFilter: document.getElementById('typeFilter'),
  categoryFilter: document.getElementById('categoryFilter'),
  dateFilter: document.getElementById('dateFilter'),
  customDateRow: document.getElementById('customDateRow'),
  startDateInput: document.getElementById('startDateInput'),
  endDateInput: document.getElementById('endDateInput'),
  applyCustomDateBtn: document.getElementById('applyCustomDateBtn'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  visibleTxnCount: document.getElementById('visibleTxnCount'),
  totalTxnCount: document.getElementById('totalTxnCount'),
  transactionsTable: document.getElementById('transactionsTable'),
  transactionsTableBody: document.getElementById('transactionsTableBody'),
  transactionsMobileCards: document.getElementById('transactionsMobileCards'),
  transactionsEmptyState: document.getElementById('transactionsEmptyState'),
  emptyAddTxnBtn: document.getElementById('emptyAddTxnBtn'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),

  // Add / Edit Transaction Modal
  openAddModalBtn: document.getElementById('openAddModalBtn'),
  openAddModalDashboardBtn: document.getElementById('openAddModalDashboardBtn'),
  openAddModalTransactionsBtn: document.getElementById('openAddModalTransactionsBtn'),
  transactionModal: document.getElementById('transactionModal'),
  closeTransactionModalBtn: document.getElementById('closeTransactionModalBtn'),
  cancelTransactionModalBtn: document.getElementById('cancelTransactionModalBtn'),
  transactionForm: document.getElementById('transactionForm'),
  modalTitle: document.getElementById('modalTitle'),
  modalSubtitle: document.getElementById('modalSubtitle'),
  modalHeaderIcon: document.getElementById('modalHeaderIcon'),
  submitBtnText: document.getElementById('submitBtnText'),
  editTransactionId: document.getElementById('editTransactionId'),
  transactionType: document.getElementById('transactionType'),
  typeExpenseBtn: document.getElementById('typeExpenseBtn'),
  typeIncomeBtn: document.getElementById('typeIncomeBtn'),
  transactionAmount: document.getElementById('transactionAmount'),
  transactionCategory: document.getElementById('transactionCategory'),
  transactionDescription: document.getElementById('transactionDescription'),
  transactionDate: document.getElementById('transactionDate'),
  amountError: document.getElementById('amountError'),
  categoryError: document.getElementById('categoryError'),
  dateError: document.getElementById('dateError'),
  formErrorBanner: document.getElementById('formErrorBanner'),
  formErrorMessage: document.getElementById('formErrorMessage'),

  // Budget Modal
  budgetModal: document.getElementById('budgetModal'),
  closeBudgetModalBtn: document.getElementById('closeBudgetModalBtn'),
  cancelBudgetModalBtn: document.getElementById('cancelBudgetModalBtn'),
  budgetForm: document.getElementById('budgetForm'),
  budgetAmountInput: document.getElementById('budgetAmountInput'),
  budgetError: document.getElementById('budgetError'),
  budgetModalMonthName: document.getElementById('budgetModalMonthName'),
  budgetPresets: document.querySelectorAll('.btn-preset'),

  // Delete Modal
  deleteModal: document.getElementById('deleteModal'),
  closeDeleteModalBtn: document.getElementById('closeDeleteModalBtn'),
  cancelDeleteModalBtn: document.getElementById('cancelDeleteModalBtn'),
  confirmDeleteBtn: document.getElementById('confirmDeleteBtn'),
  deletePreviewDesc: document.getElementById('deletePreviewDesc'),
  deletePreviewAmount: document.getElementById('deletePreviewAmount'),

  // Toast Container
  toastContainer: document.getElementById('toastContainer')
};

// =============================================================================
// 3. UTILITIES & FORMATTERS
// =============================================================================

/**
 * Format number as Indian Rupee (₹)
 * Example: 25000 -> ₹25,000
 */
function formatCurrency(amount) {
  const numericAmount = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
    minimumFractionDigits: numericAmount % 1 === 0 ? 0 : 2
  }).format(numericAmount);
}

/**
 * Format YYYY-MM-DD string to user-friendly date
 * Example: '2026-08-17' -> '17 Aug 2026'
 */
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString + 'T00:00:00');
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

/**
 * Get current date as YYYY-MM-DD
 */
function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format month header text (e.g. "August 2026")
 */
function getCurrentMonthLabel() {
  const now = new Date();
  return new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(now);
}

/**
 * Generate a unique ID for transactions
 */
function generateId() {
  return 'txn_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 7);
}

/**
 * Get category icon and metadata
 */
function getCategoryMeta(type, categoryName) {
  const list = CATEGORIES[type] || [...CATEGORIES.expense, ...CATEGORIES.income];
  const found = list.find(c => c.id.toLowerCase() === (categoryName || '').toLowerCase());
  return found || { id: categoryName, label: categoryName, icon: 'tag', color: '#64748b' };
}

// =============================================================================
// 4. STORAGE & SEED DATA LAYER
// =============================================================================

/**
 * Generate realistic seed transactions for first-time launch
 */
function getInitialSeedData() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  
  // Previous month for trend comparison
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 15);
  const prevYear = prevDate.getFullYear();
  const prevMonth = String(prevDate.getMonth() + 1).padStart(2, '0');

  return [
    // Current Month Income
    {
      id: generateId(),
      type: 'income',
      amount: 45000,
      category: 'Salary',
      description: 'Monthly Tech Salary Payout',
      date: `${year}-${month}-01`
    },
    {
      id: generateId(),
      type: 'income',
      amount: 8500,
      category: 'Freelance',
      description: 'Landing Page Web Design Project',
      date: `${year}-${month}-08`
    },
    // Current Month Expenses
    {
      id: generateId(),
      type: 'expense',
      amount: 6200,
      category: 'Food',
      description: 'Monthly Grocery & Supermarket Restock',
      date: `${year}-${month}-03`
    },
    {
      id: generateId(),
      type: 'expense',
      amount: 2450,
      category: 'Bills',
      description: 'Electricity & Broadband High-speed WiFi',
      date: `${year}-${month}-05`
    },
    {
      id: generateId(),
      type: 'expense',
      amount: 3200,
      category: 'Shopping',
      description: 'Ergonomic Desk Accessories & Headset',
      date: `${year}-${month}-07`
    },
    {
      id: generateId(),
      type: 'expense',
      amount: 1200,
      category: 'Transport',
      description: 'Metro Pass & Fuel Refill',
      date: `${year}-${month}-10`
    },
    {
      id: generateId(),
      type: 'expense',
      amount: 950,
      category: 'Entertainment',
      description: 'Cinema Tickets & Weekend Outing',
      date: `${year}-${month}-12`
    },
    {
      id: generateId(),
      type: 'expense',
      amount: 1500,
      category: 'Health',
      description: 'Gym Membership & Protein Supplement',
      date: `${year}-${month}-14`
    },
    // Previous Month Sample Transactions for trend comparison
    {
      id: generateId(),
      type: 'income',
      amount: 45000,
      category: 'Salary',
      description: 'Previous Month Salary',
      date: `${prevYear}-${prevMonth}-01`
    },
    {
      id: generateId(),
      type: 'expense',
      amount: 18500,
      category: 'Bills',
      description: 'Rent & Maintenance Advance',
      date: `${prevYear}-${prevMonth}-05`
    },
    {
      id: generateId(),
      type: 'expense',
      amount: 4500,
      category: 'Food',
      description: 'Groceries & Dining',
      date: `${prevYear}-${prevMonth}-15`
    }
  ];
}

/**
 * Load transactions safely from LocalStorage with fallback
 */
function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (!raw) {
      const initialData = getInitialSeedData();
      saveTransactions(initialData);
      return initialData;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error loading transactions from localStorage:', error);
    return [];
  }
}

/**
 * Save transactions to LocalStorage
 */
function saveTransactions(data = state.transactions) {
  try {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving transactions to localStorage:', error);
    showToast('Failed to save data locally', 'error');
  }
}

/**
 * Load budget limit from LocalStorage
 */
function loadBudget() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BUDGET);
    const parsed = Number(raw);
    return !isNaN(parsed) && parsed > 0 ? parsed : 25000;
  } catch (error) {
    return 25000;
  }
}

/**
 * Save budget limit to LocalStorage
 */
function saveBudget(amount) {
  try {
    localStorage.setItem(STORAGE_KEYS.BUDGET, String(amount));
    state.budget = amount;
  } catch (error) {
    console.error('Error saving budget to localStorage:', error);
  }
}

/**
 * Load theme preference
 */
function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    // Check OS preference
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch (e) {
    return 'light';
  }
}

/**
 * Save theme preference
 */
function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    state.theme = theme;
  } catch (e) {}
}

// =============================================================================
// 5. CALCULATIONS & DATA AGGREGATION
// =============================================================================

/**
 * Calculate all-time and current month financial totals
 */
function calculateTotals(transactions = state.transactions) {
  let totalIncome = 0;
  let totalExpense = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  let currentMonthIncome = 0;
  let currentMonthExpense = 0;

  transactions.forEach(txn => {
    const amount = Number(txn.amount) || 0;
    const txnDate = new Date(txn.date + 'T00:00:00');
    const isCurrentMonth = !isNaN(txnDate.getTime()) && 
      txnDate.getFullYear() === currentYear && 
      txnDate.getMonth() === currentMonth;

    if (txn.type === 'income') {
      totalIncome += amount;
      incomeCount++;
      if (isCurrentMonth) currentMonthIncome += amount;
    } else if (txn.type === 'expense') {
      totalExpense += amount;
      expenseCount++;
      if (isCurrentMonth) currentMonthExpense += amount;
    }
  });

  const totalBalance = totalIncome - totalExpense;
  const budgetSpent = currentMonthExpense;
  const budgetRemaining = Math.max(0, state.budget - budgetSpent);
  const budgetUsageRatio = state.budget > 0 ? (budgetSpent / state.budget) * 100 : 0;

  return {
    totalBalance,
    totalIncome,
    totalExpense,
    incomeCount,
    expenseCount,
    currentMonthIncome,
    currentMonthExpense,
    budgetSpent,
    budgetRemaining,
    budgetUsageRatio
  };
}

/**
 * Get category-wise spending aggregated for the specified period
 */
function getCategoryBreakdown(period = 'currentMonth') {
  const filtered = filterTransactionsByPeriod(state.transactions, period);
  const categoryMap = {};

  filtered.forEach(txn => {
    if (txn.type === 'expense') {
      const cat = txn.category || 'Other';
      categoryMap[cat] = (categoryMap[cat] || 0) + Number(txn.amount || 0);
    }
  });

  const labels = Object.keys(categoryMap);
  const values = Object.values(categoryMap);
  const colors = labels.map(label => {
    const meta = getCategoryMeta('expense', label);
    return meta.color || '#64748b';
  });

  const totalExpenseInPeriod = values.reduce((sum, v) => sum + v, 0);

  return { labels, values, colors, total: totalExpenseInPeriod };
}

/**
 * Filter transactions based on active analytics timeframe
 */
function filterTransactionsByPeriod(transactions, period) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  if (period === 'currentMonth') {
    return transactions.filter(txn => {
      const d = new Date(txn.date + 'T00:00:00');
      return !isNaN(d.getTime()) && d.getFullYear() === currentYear && d.getMonth() === currentMonth;
    });
  }

  if (period === 'last3Months') {
    const cutoff = new Date(currentYear, currentMonth - 2, 1);
    return transactions.filter(txn => {
      const d = new Date(txn.date + 'T00:00:00');
      return !isNaN(d.getTime()) && d >= cutoff;
    });
  }

  return transactions; // 'all'
}

// =============================================================================
// 6. DASHBOARD RENDERING
// =============================================================================

/**
 * Render all dashboard summary metric cards
 */
function renderDashboard() {
  const totals = calculateTotals();

  // 1. Total Balance Card
  DOM.totalBalanceDisplay.textContent = formatCurrency(totals.totalBalance);
  if (totals.totalBalance >= 0) {
    DOM.balanceStatusBadge.className = 'metric-badge';
    DOM.balanceStatusBadge.innerHTML = `<i data-lucide="trending-up"></i> Net Positive`;
  } else {
    DOM.balanceStatusBadge.className = 'metric-badge expense-badge';
    DOM.balanceStatusBadge.innerHTML = `<i data-lucide="trending-down"></i> Net Deficit`;
  }

  // 2. Total Income Card
  DOM.totalIncomeDisplay.textContent = formatCurrency(totals.totalIncome);
  DOM.incomeCountDisplay.textContent = `${totals.incomeCount} transaction${totals.incomeCount === 1 ? '' : 's'}`;

  // 3. Total Expense Card
  DOM.totalExpenseDisplay.textContent = formatCurrency(totals.totalExpense);
  DOM.expenseCountDisplay.textContent = `${totals.expenseCount} transaction${totals.expenseCount === 1 ? '' : 's'}`;

  // 4. Monthly Budget Card
  DOM.budgetLimitDisplay.textContent = formatCurrency(state.budget);
  DOM.budgetSpentDisplay.textContent = formatCurrency(totals.budgetSpent);
  
  if (totals.budgetSpent > state.budget) {
    const overBy = totals.budgetSpent - state.budget;
    DOM.budgetRemainingDisplay.textContent = `-${formatCurrency(overBy)}`;
    DOM.budgetRemainingDisplay.style.color = 'var(--expense)';
  } else {
    DOM.budgetRemainingDisplay.textContent = formatCurrency(totals.budgetRemaining);
    DOM.budgetRemainingDisplay.style.color = 'var(--text-main)';
  }

  // Progress Bar styling & percentage
  const usagePercentage = Math.round(totals.budgetUsageRatio);
  const clampedWidth = Math.min(100, Math.max(0, usagePercentage));
  DOM.budgetProgressBar.style.width = `${clampedWidth}%`;
  DOM.budgetUsagePercent.textContent = `${usagePercentage}% used`;

  // Dynamic progress bar color classes
  DOM.budgetProgressBar.className = 'budget-progress-fill';
  DOM.budgetStatusMessage.className = 'budget-status';

  if (usagePercentage >= 100) {
    DOM.budgetProgressBar.classList.add('exceeded');
    DOM.budgetStatusMessage.classList.add('exceeded');
    DOM.budgetStatusMessage.textContent = 'Budget Exceeded';
  } else if (usagePercentage >= 90) {
    DOM.budgetProgressBar.classList.add('danger');
    DOM.budgetStatusMessage.classList.add('danger');
    DOM.budgetStatusMessage.textContent = 'Critical (90%+)';
  } else if (usagePercentage >= 70) {
    DOM.budgetProgressBar.classList.add('warning');
    DOM.budgetStatusMessage.classList.add('warning');
    DOM.budgetStatusMessage.textContent = 'Caution (70%+)';
  } else {
    DOM.budgetProgressBar.classList.add('normal');
    DOM.budgetStatusMessage.classList.add('normal');
    DOM.budgetStatusMessage.textContent = 'On Track';
  }

  // Render recent transactions & insights
  renderRecentTransactions();
  generateSmartInsights(totals);

  // Refresh Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }
}

/**
 * Render recent 5 transactions list widget on dashboard
 */
function renderRecentTransactions() {
  const sorted = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const recent = sorted.slice(0, 5);

  if (recent.length === 0) {
    DOM.recentTransactionsList.innerHTML = `
      <div class="empty-recent-state" style="text-align: center; padding: 2rem 1rem; color: var(--text-muted);">
        <p>No recent activity recorded yet.</p>
      </div>
    `;
    return;
  }

  DOM.recentTransactionsList.innerHTML = recent.map(txn => {
    const isIncome = txn.type === 'income';
    const meta = getCategoryMeta(txn.type, txn.category);
    const sign = isIncome ? '+' : '-';
    const amountClass = isIncome ? 'income' : 'expense';

    return `
      <div class="recent-item">
        <div class="recent-left">
          <div class="category-icon-pill" style="color: ${meta.color};" title="${meta.label}">
            <i data-lucide="${meta.icon || 'tag'}"></i>
          </div>
          <div>
            <div class="recent-desc" title="${escapeHtml(txn.description || txn.category)}">
              ${escapeHtml(txn.description || txn.category)}
            </div>
            <div class="recent-date">${formatDate(txn.date)}</div>
          </div>
        </div>
        <div class="recent-right">
          <div class="recent-amount ${amountClass}">${sign}${formatCurrency(txn.amount)}</div>
          <span class="recent-category-tag">${escapeHtml(txn.category)}</span>
        </div>
      </div>
    `;
  }).join('');
}

// =============================================================================
// 7. SMART FINANCIAL INSIGHTS ENGINE
// =============================================================================

/**
 * Generate dynamic, rule-based financial insights
 */
function generateSmartInsights(totals) {
  const insights = [];
  const now = new Date();
  const currentMonthTransactions = state.transactions.filter(txn => {
    const d = new Date(txn.date + 'T00:00:00');
    return !isNaN(d.getTime()) && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });

  const prevMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonthTransactions = state.transactions.filter(txn => {
    const d = new Date(txn.date + 'T00:00:00');
    return !isNaN(d.getTime()) && 
      d.getFullYear() === prevMonthDate.getFullYear() && 
      d.getMonth() === prevMonthDate.getMonth();
  });

  // Calculate category spending for this month
  const categoryExpenses = {};
  currentMonthTransactions.forEach(t => {
    if (t.type === 'expense') {
      categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + Number(t.amount || 0);
    }
  });

  let topCategory = null;
  let topCategoryAmount = 0;
  Object.entries(categoryExpenses).forEach(([cat, amt]) => {
    if (amt > topCategoryAmount) {
      topCategoryAmount = amt;
      topCategory = cat;
    }
  });

  // Insight 1: Highest Spending Category
  if (topCategory && topCategoryAmount > 0) {
    const pctOfMonthly = totals.currentMonthExpense > 0 
      ? Math.round((topCategoryAmount / totals.currentMonthExpense) * 100) 
      : 0;
    insights.push({
      type: 'neutral',
      icon: 'pie-chart',
      title: `${topCategory} is your top expense`,
      desc: `You spent ${formatCurrency(topCategoryAmount)} (${pctOfMonthly}% of your monthly expenses) on ${topCategory} this month.`
    });
  }

  // Insight 2: Budget Health Alert
  const usage = totals.budgetUsageRatio;
  if (usage >= 100) {
    insights.push({
      type: 'danger',
      icon: 'alert-triangle',
      title: 'Monthly budget exceeded!',
      desc: `Your spending this month (${formatCurrency(totals.currentMonthExpense)}) has crossed your budget of ${formatCurrency(state.budget)}.`
    });
  } else if (usage >= 90) {
    insights.push({
      type: 'danger',
      icon: 'alert-circle',
      title: 'Approaching budget limit',
      desc: `You have utilized ${Math.round(usage)}% of your monthly budget. Only ${formatCurrency(totals.budgetRemaining)} remaining.`
    });
  } else if (usage >= 70) {
    insights.push({
      type: 'warning',
      icon: 'shield-alert',
      title: 'Moderate budget usage',
      desc: `You've used ${Math.round(usage)}% of your budget. Keep track of discretionary purchases.`
    });
  } else if (state.transactions.length > 0) {
    insights.push({
      type: 'positive',
      icon: 'check-circle-2',
      title: 'Budget is well managed',
      desc: `You are safely within your budget with ${formatCurrency(totals.budgetRemaining)} remaining this month.`
    });
  }

  // Insight 3: Cash Flow Ratio & Savings Rate
  if (totals.currentMonthIncome > 0) {
    if (totals.currentMonthExpense > totals.currentMonthIncome) {
      insights.push({
        type: 'danger',
        icon: 'trending-down',
        title: 'Spending exceeds income',
        desc: `This month's expenses (${formatCurrency(totals.currentMonthExpense)}) are higher than your recorded income (${formatCurrency(totals.currentMonthIncome)}).`
      });
    } else {
      const savings = totals.currentMonthIncome - totals.currentMonthExpense;
      const savingsRate = Math.round((savings / totals.currentMonthIncome) * 100);
      insights.push({
        type: 'positive',
        icon: 'sparkles',
        title: `${savingsRate}% Monthly Savings Rate`,
        desc: `Great job! You are currently spending less than you earn, preserving ${formatCurrency(savings)} in net savings.`
      });
    }
  }

  // Insight 4: Month-over-Month comparison
  const prevMonthExpenses = prevMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  if (prevMonthExpenses > 0 && totals.currentMonthExpense > 0) {
    const diff = totals.currentMonthExpense - prevMonthExpenses;
    if (diff < 0) {
      const dropPct = Math.round((Math.abs(diff) / prevMonthExpenses) * 100);
      insights.push({
        type: 'positive',
        icon: 'arrow-down-right',
        title: 'Spending lower than last month',
        desc: `Your spending is down by ${dropPct}% (${formatCurrency(Math.abs(diff))}) compared to the previous month.`
      });
    } else if (diff > 0) {
      const risePct = Math.round((diff / prevMonthExpenses) * 100);
      insights.push({
        type: 'warning',
        icon: 'arrow-up-right',
        title: 'Spending higher than last month',
        desc: `Expenses have increased by ${risePct}% (${formatCurrency(diff)}) compared to last month.`
      });
    }
  }

  // Fallback when not enough data
  if (insights.length === 0) {
    insights.push({
      type: 'neutral',
      icon: 'lightbulb',
      title: 'Welcome to BudgetWise',
      desc: 'Add more transactions and set your budget to unlock automated real-time spending insights.'
    });
  }

  // Render insights
  DOM.insightsContainer.innerHTML = insights.slice(0, 4).map(item => `
    <div class="insight-item">
      <div class="insight-icon ${item.type}">
        <i data-lucide="${item.icon}"></i>
      </div>
      <div class="insight-content">
        <h4 class="insight-title">${item.title}</h4>
        <p class="insight-desc">${item.desc}</p>
      </div>
    </div>
  `).join('');
}

// =============================================================================
// 8. CHART.JS DATA VISUALIZATION ENGINE
// =============================================================================

/**
 * Returns theme-aware styling configuration for Chart.js
 */
function getChartThemeColors() {
  const isDark = state.theme === 'dark';
  return {
    textColor: isDark ? '#cbd5e1' : '#475569',
    gridColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
    cardBg: isDark ? '#111827' : '#ffffff',
    borderColor: isDark ? '#1f293d' : '#e2e8f0',
    primary: isDark ? '#3b82f6' : '#2563eb',
    income: isDark ? '#34d399' : '#10b981',
    expense: isDark ? '#f87171' : '#ef4444'
  };
}

/**
 * Initialize or update all 3 Chart.js graphs
 */
function renderCharts() {
  renderCategoryChart();
  renderIncomeExpenseChart();
  renderTrendChart();
}

/**
 * Chart 1: Expense by Category (Doughnut Chart)
 */
function renderCategoryChart() {
  const breakdown = getCategoryBreakdown(state.chartPeriod);
  DOM.categoryTotalBadge.textContent = `Total: ${formatCurrency(breakdown.total)}`;

  if (breakdown.values.length === 0 || breakdown.total === 0) {
    DOM.categoryChartEmpty.classList.add('active');
    if (state.charts.category) {
      state.charts.category.destroy();
      state.charts.category = null;
    }
    return;
  }

  DOM.categoryChartEmpty.classList.remove('active');
  const theme = getChartThemeColors();

  if (state.charts.category) {
    state.charts.category.data.labels = breakdown.labels;
    state.charts.category.data.datasets[0].data = breakdown.values;
    state.charts.category.data.datasets[0].backgroundColor = breakdown.colors;
    state.charts.category.options.plugins.legend.labels.color = theme.textColor;
    state.charts.category.update();
    return;
  }

  const ctx = DOM.categoryChart.getContext('2d');
  state.charts.category = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: breakdown.labels,
      datasets: [{
        data: breakdown.values,
        backgroundColor: breakdown.colors,
        borderColor: theme.cardBg,
        borderWidth: 2,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: theme.textColor,
            font: { family: 'Inter', size: 12, weight: '500' },
            padding: 12,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          backgroundColor: theme.cardBg,
          titleColor: theme.textColor,
          bodyColor: theme.textColor,
          borderColor: theme.borderColor,
          borderWidth: 1,
          padding: 10,
          boxPadding: 6,
          usePointStyle: true,
          callbacks: {
            label: function (context) {
              const val = context.raw || 0;
              const pct = breakdown.total > 0 ? Math.round((val / breakdown.total) * 100) : 0;
              return ` ${context.label}: ${formatCurrency(val)} (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

/**
 * Chart 2: Income vs Expense Monthly Comparison (Bar Chart)
 */
function renderIncomeExpenseChart() {
  const filtered = filterTransactionsByPeriod(state.transactions, state.chartPeriod);
  const theme = getChartThemeColors();

  // Group by month
  const monthlyData = {};
  filtered.forEach(txn => {
    const d = new Date(txn.date + 'T00:00:00');
    if (isNaN(d.getTime())) return;
    const monthKey = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { income: 0, expense: 0, timestamp: d.getTime() };
    }
    const amt = Number(txn.amount || 0);
    if (txn.type === 'income') monthlyData[monthKey].income += amt;
    if (txn.type === 'expense') monthlyData[monthKey].expense += amt;
  });

  const sortedMonths = Object.keys(monthlyData).sort((a, b) => monthlyData[a].timestamp - monthlyData[b].timestamp);

  if (sortedMonths.length === 0) {
    DOM.incomeExpenseChartEmpty.classList.add('active');
    if (state.charts.incomeExpense) {
      state.charts.incomeExpense.destroy();
      state.charts.incomeExpense = null;
    }
    return;
  }

  DOM.incomeExpenseChartEmpty.classList.remove('active');
  const incomeValues = sortedMonths.map(m => monthlyData[m].income);
  const expenseValues = sortedMonths.map(m => monthlyData[m].expense);

  if (state.charts.incomeExpense) {
    state.charts.incomeExpense.data.labels = sortedMonths;
    state.charts.incomeExpense.data.datasets[0].data = incomeValues;
    state.charts.incomeExpense.data.datasets[1].data = expenseValues;
    state.charts.incomeExpense.options.scales.x.ticks.color = theme.textColor;
    state.charts.incomeExpense.options.scales.y.ticks.color = theme.textColor;
    state.charts.incomeExpense.options.scales.x.grid.color = theme.gridColor;
    state.charts.incomeExpense.options.scales.y.grid.color = theme.gridColor;
    state.charts.incomeExpense.options.plugins.legend.labels.color = theme.textColor;
    state.charts.incomeExpense.update();
    return;
  }

  const ctx = DOM.incomeExpenseChart.getContext('2d');
  state.charts.incomeExpense = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sortedMonths,
      datasets: [
        {
          label: 'Income',
          data: incomeValues,
          backgroundColor: theme.income,
          borderRadius: 6,
          barPercentage: 0.6,
          categoryPercentage: 0.6
        },
        {
          label: 'Expense',
          data: expenseValues,
          backgroundColor: theme.expense,
          borderRadius: 6,
          barPercentage: 0.6,
          categoryPercentage: 0.6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { color: theme.gridColor, drawBorder: false },
          ticks: { color: theme.textColor, font: { family: 'Inter', size: 11 } }
        },
        y: {
          grid: { color: theme.gridColor, drawBorder: false },
          ticks: {
            color: theme.textColor,
            font: { family: 'Inter', size: 11 },
            callback: value => '₹' + (value >= 1000 ? (value / 1000) + 'k' : value)
          }
        }
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: {
            color: theme.textColor,
            font: { family: 'Inter', size: 12, weight: '500' },
            boxWidth: 12,
            boxHeight: 12,
            borderRadius: 3,
            useBorderRadius: true
          }
        },
        tooltip: {
          backgroundColor: theme.cardBg,
          titleColor: theme.textColor,
          bodyColor: theme.textColor,
          borderColor: theme.borderColor,
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: context => ` ${context.dataset.label}: ${formatCurrency(context.raw)}`
          }
        }
      }
    }
  });
}

/**
 * Chart 3: Spending Trend Over Time (Line Chart)
 */
function renderTrendChart() {
  const filtered = filterTransactionsByPeriod(state.transactions, state.chartPeriod);
  const theme = getChartThemeColors();

  // Filter only expenses and sort by date ascending
  const expenses = filtered
    .filter(t => t.type === 'expense')
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  if (expenses.length === 0) {
    DOM.trendChartEmpty.classList.add('active');
    if (state.charts.trend) {
      state.charts.trend.destroy();
      state.charts.trend = null;
    }
    return;
  }

  DOM.trendChartEmpty.classList.remove('active');

  // Aggregate by unique dates
  const dateMap = {};
  expenses.forEach(t => {
    dateMap[t.date] = (dateMap[t.date] || 0) + Number(t.amount || 0);
  });

  const sortedDates = Object.keys(dateMap).sort();
  const dateLabels = sortedDates.map(d => formatDate(d));
  const dailyAmounts = sortedDates.map(d => dateMap[d]);

  if (state.charts.trend) {
    state.charts.trend.data.labels = dateLabels;
    state.charts.trend.data.datasets[0].data = dailyAmounts;
    state.charts.trend.options.scales.x.ticks.color = theme.textColor;
    state.charts.trend.options.scales.y.ticks.color = theme.textColor;
    state.charts.trend.options.scales.x.grid.color = theme.gridColor;
    state.charts.trend.options.scales.y.grid.color = theme.gridColor;
    state.charts.trend.update();
    return;
  }

  const ctx = DOM.trendChart.getContext('2d');
  
  // Create gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, 260);
  gradient.addColorStop(0, 'rgba(239, 68, 68, 0.25)');
  gradient.addColorStop(1, 'rgba(239, 68, 68, 0.0)');

  state.charts.trend = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dateLabels,
      datasets: [{
        label: 'Daily Expense',
        data: dailyAmounts,
        borderColor: theme.expense,
        backgroundColor: gradient,
        borderWidth: 2.5,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: theme.expense,
        pointBorderColor: theme.cardBg,
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { color: theme.gridColor, drawBorder: false },
          ticks: {
            color: theme.textColor,
            font: { family: 'Inter', size: 11 },
            maxRotation: 45
          }
        },
        y: {
          grid: { color: theme.gridColor, drawBorder: false },
          ticks: {
            color: theme.textColor,
            font: { family: 'Inter', size: 11 },
            callback: value => '₹' + (value >= 1000 ? (value / 1000) + 'k' : value)
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: theme.cardBg,
          titleColor: theme.textColor,
          bodyColor: theme.textColor,
          borderColor: theme.borderColor,
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: context => ` Expense: ${formatCurrency(context.raw)}`
          }
        }
      }
    }
  });
}

/**
 * Re-render all charts with new theme colors
 */
function updateChartsTheme() {
  if (state.charts.category) {
    state.charts.category.destroy();
    state.charts.category = null;
  }
  if (state.charts.incomeExpense) {
    state.charts.incomeExpense.destroy();
    state.charts.incomeExpense = null;
  }
  if (state.charts.trend) {
    state.charts.trend.destroy();
    state.charts.trend = null;
  }
  renderCharts();
}

// =============================================================================
// 9. TRANSACTIONS TABLE & FILTERING
// =============================================================================

/**
 * Filter transactions based on active filter criteria
 */
function getFilteredTransactions() {
  const { search, type, category, date, startDate, endDate } = state.filters;
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  return state.transactions.filter(txn => {
    // 1. Text Search Filter (Description or Category)
    if (search.trim()) {
      const query = search.trim().toLowerCase();
      const matchDesc = (txn.description || '').toLowerCase().includes(query);
      const matchCat = (txn.category || '').toLowerCase().includes(query);
      if (!matchDesc && !matchCat) return false;
    }

    // 2. Type Filter
    if (type !== 'all' && txn.type !== type) {
      return false;
    }

    // 3. Category Filter
    if (category !== 'all' && (txn.category || '').toLowerCase() !== category.toLowerCase()) {
      return false;
    }

    // 4. Date Filter
    const txnDate = new Date(txn.date + 'T00:00:00');
    if (isNaN(txnDate.getTime())) return true;

    if (date === 'thisMonth') {
      if (txnDate.getFullYear() !== currentYear || txnDate.getMonth() !== currentMonth) {
        return false;
      }
    } else if (date === 'lastMonth') {
      const lastMonthDate = new Date(currentYear, currentMonth - 1, 1);
      if (
        txnDate.getFullYear() !== lastMonthDate.getFullYear() || 
        txnDate.getMonth() !== lastMonthDate.getMonth()
      ) {
        return false;
      }
    } else if (date === 'custom') {
      if (startDate) {
        const start = new Date(startDate + 'T00:00:00');
        if (txnDate < start) return false;
      }
      if (endDate) {
        const end = new Date(endDate + 'T23:59:59');
        if (txnDate > end) return false;
      }
    }

    return true;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));
}

/**
 * Render transactions table and mobile card list
 */
function renderTransactions() {
  const filtered = getFilteredTransactions();
  DOM.visibleTxnCount.textContent = filtered.length;
  DOM.totalTxnCount.textContent = state.transactions.length;

  if (filtered.length === 0) {
    DOM.transactionsTable.style.display = 'none';
    DOM.transactionsMobileCards.style.display = 'none';
    DOM.transactionsEmptyState.classList.remove('hidden');
    return;
  }

  DOM.transactionsTable.style.display = '';
  DOM.transactionsMobileCards.style.display = '';
  DOM.transactionsEmptyState.classList.add('hidden');

  // Desktop Table Render
  DOM.transactionsTableBody.innerHTML = filtered.map(txn => {
    const isIncome = txn.type === 'income';
    const meta = getCategoryMeta(txn.type, txn.category);
    const sign = isIncome ? '+' : '-';
    const amountClass = isIncome ? 'income' : 'expense';
    const typeLabel = isIncome ? 'Income' : 'Expense';
    const typeIcon = isIncome ? 'arrow-down-left' : 'arrow-up-right';

    return `
      <tr data-id="${txn.id}">
        <td>${formatDate(txn.date)}</td>
        <td><strong>${escapeHtml(txn.description || '—')}</strong></td>
        <td>
          <span class="category-tag" style="border-left: 3px solid ${meta.color};">
            <i data-lucide="${meta.icon || 'tag'}" style="color: ${meta.color};"></i>
            ${escapeHtml(txn.category)}
          </span>
        </td>
        <td>
          <span class="type-pill ${txn.type}">
            <i data-lucide="${typeIcon}"></i> ${typeLabel}
          </span>
        </td>
        <td class="td-amount ${amountClass}">
          ${sign}${formatCurrency(txn.amount)}
        </td>
        <td>
          <div class="table-actions-cell">
            <button class="action-icon-btn btn-edit" data-action="edit" data-id="${txn.id}" title="Edit Transaction" aria-label="Edit">
              <i data-lucide="edit-3"></i>
            </button>
            <button class="action-icon-btn btn-delete" data-action="delete" data-id="${txn.id}" title="Delete Transaction" aria-label="Delete">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  // Mobile Cards Render
  DOM.transactionsMobileCards.innerHTML = filtered.map(txn => {
    const isIncome = txn.type === 'income';
    const meta = getCategoryMeta(txn.type, txn.category);
    const sign = isIncome ? '+' : '-';
    const amountClass = isIncome ? 'income' : 'expense';

    return `
      <div class="mobile-txn-card" data-id="${txn.id}">
        <div class="mobile-txn-header">
          <span class="category-tag" style="border-left: 3px solid ${meta.color};">
            <i data-lucide="${meta.icon || 'tag'}" style="color: ${meta.color};"></i>
            ${escapeHtml(txn.category)}
          </span>
          <span class="recent-date">${formatDate(txn.date)}</span>
        </div>
        <div class="mobile-txn-body">
          <strong>${escapeHtml(txn.description || txn.category)}</strong>
          <span class="td-amount ${amountClass}">${sign}${formatCurrency(txn.amount)}</span>
        </div>
        <div class="mobile-txn-footer">
          <span class="type-pill ${txn.type}">${isIncome ? 'Income' : 'Expense'}</span>
          <div class="table-actions-cell">
            <button class="action-icon-btn btn-edit" data-action="edit" data-id="${txn.id}" title="Edit Transaction">
              <i data-lucide="edit-3"></i>
            </button>
            <button class="action-icon-btn btn-delete" data-action="delete" data-id="${txn.id}" title="Delete Transaction">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Refresh Lucide icons in table
  if (window.lucide) {
    lucide.createIcons();
  }
}

// =============================================================================
// 10. TRANSACTION CRUD CONTROLLER
// =============================================================================

/**
 * Populate category dropdown based on selected transaction type
 */
function updateCategoryOptions(type, selectedCategory = '') {
  const categories = CATEGORIES[type] || CATEGORIES.expense;
  DOM.transactionCategory.innerHTML = `
    <option value="" disabled ${!selectedCategory ? 'selected' : ''}>Select a category</option>
    ${categories.map(c => `
      <option value="${c.id}" ${c.id === selectedCategory ? 'selected' : ''}>${c.label}</option>
    `).join('')}
  `;
}

/**
 * Open Transaction Modal for Adding
 */
function openAddTransactionModal() {
  state.editingTxnId = null;
  DOM.modalTitle.textContent = 'Add Transaction';
  DOM.modalSubtitle.textContent = 'Enter details to record a new income or expense';
  DOM.submitBtnText.textContent = 'Add Transaction';
  DOM.modalIconBadge.className = 'modal-icon-badge';
  DOM.modalHeaderIcon.setAttribute('data-lucide', 'plus-circle');

  // Reset form
  DOM.transactionForm.reset();
  DOM.editTransactionId.value = '';
  setTransactionType('expense');
  DOM.transactionDate.value = getTodayDateString();
  clearFormErrors();

  openModal(DOM.transactionModal);
  setTimeout(() => DOM.transactionAmount.focus(), 100);
}

/**
 * Open Transaction Modal for Editing
 */
function openEditTransactionModal(id) {
  const txn = state.transactions.find(t => t.id === id);
  if (!txn) {
    showToast('Transaction not found', 'error');
    return;
  }

  state.editingTxnId = id;
  DOM.modalTitle.textContent = 'Edit Transaction';
  DOM.modalSubtitle.textContent = 'Update details for this transaction';
  DOM.submitBtnText.textContent = 'Update Transaction';
  DOM.modalIconBadge.className = 'modal-icon-badge';
  DOM.modalHeaderIcon.setAttribute('data-lucide', 'edit-3');

  // Populate form
  DOM.editTransactionId.value = txn.id;
  setTransactionType(txn.type, txn.category);
  DOM.transactionAmount.value = txn.amount;
  DOM.transactionDescription.value = txn.description || '';
  DOM.transactionDate.value = txn.date;
  clearFormErrors();

  openModal(DOM.transactionModal);
  setTimeout(() => DOM.transactionAmount.focus(), 100);
}

/**
 * Set Type Switcher (Income vs Expense)
 */
function setTransactionType(type, selectedCategory = '') {
  DOM.transactionType.value = type;
  if (type === 'income') {
    DOM.typeIncomeBtn.className = 'segment-btn active-income';
    DOM.typeExpenseBtn.className = 'segment-btn';
    DOM.typeIncomeBtn.setAttribute('aria-checked', 'true');
    DOM.typeExpenseBtn.setAttribute('aria-checked', 'false');
  } else {
    DOM.typeExpenseBtn.className = 'segment-btn active-expense';
    DOM.typeIncomeBtn.className = 'segment-btn';
    DOM.typeExpenseBtn.setAttribute('aria-checked', 'true');
    DOM.typeIncomeBtn.setAttribute('aria-checked', 'false');
  }
  updateCategoryOptions(type, selectedCategory);
  if (window.lucide) lucide.createIcons();
}

/**
 * Clear validation errors on transaction form
 */
function clearFormErrors() {
  DOM.amountError.textContent = '';
  DOM.categoryError.textContent = '';
  DOM.dateError.textContent = '';
  DOM.formErrorBanner.classList.add('hidden');
}

/**
 * Handle form submission for Add / Update Transaction
 */
function handleTransactionFormSubmit(e) {
  e.preventDefault();
  clearFormErrors();

  const type = DOM.transactionType.value;
  const amountStr = DOM.transactionAmount.value.trim();
  const category = DOM.transactionCategory.value;
  const description = DOM.transactionDescription.value.trim();
  const date = DOM.transactionDate.value;

  // Validation
  let isValid = true;
  const amount = parseFloat(amountStr);

  if (!amountStr || isNaN(amount) || amount <= 0) {
    DOM.amountError.textContent = 'Please enter a valid amount greater than 0';
    isValid = false;
  }

  if (!category) {
    DOM.categoryError.textContent = 'Please select a category';
    isValid = false;
  }

  if (!date) {
    DOM.dateError.textContent = 'Please select a date';
    isValid = false;
  }

  if (description.length > 100) {
    DOM.formErrorBanner.classList.remove('hidden');
    DOM.formErrorMessage.textContent = 'Description cannot exceed 100 characters';
    isValid = false;
  }

  if (!isValid) {
    DOM.formErrorBanner.classList.remove('hidden');
    DOM.formErrorMessage.textContent = 'Please fix the errors highlighted below.';
    return;
  }

  if (state.editingTxnId) {
    // UPDATE TRANSACTION
    const index = state.transactions.findIndex(t => t.id === state.editingTxnId);
    if (index !== -1) {
      state.transactions[index] = {
        ...state.transactions[index],
        type,
        amount,
        category,
        description,
        date
      };
      saveTransactions();
      showToast('Transaction updated successfully', 'success');
    }
  } else {
    // ADD NEW TRANSACTION
    const newTxn = {
      id: generateId(),
      type,
      amount,
      category,
      description,
      date
    };
    state.transactions.unshift(newTxn);
    saveTransactions();
    showToast('Transaction added successfully', 'success');
  }

  closeModal(DOM.transactionModal);
  refreshAllViews();
}

/**
 * Open Delete Confirmation Dialog
 */
function openDeleteConfirmModal(id) {
  const txn = state.transactions.find(t => t.id === id);
  if (!txn) return;

  state.deletingTxnId = id;
  DOM.deletePreviewDesc.textContent = txn.description || txn.category;
  DOM.deletePreviewAmount.textContent = (txn.type === 'income' ? '+' : '-') + formatCurrency(txn.amount);
  DOM.deletePreviewAmount.className = 'preview-amount ' + (txn.type === 'income' ? 'income' : 'expense');

  openModal(DOM.deleteModal);
}

/**
 * Handle Deletion Confirm
 */
function handleConfirmDelete() {
  if (!state.deletingTxnId) return;

  const id = state.deletingTxnId;
  state.transactions = state.transactions.filter(t => t.id !== id);
  saveTransactions();
  state.deletingTxnId = null;

  closeModal(DOM.deleteModal);
  showToast('Transaction deleted successfully', 'info');
  refreshAllViews();
}

// =============================================================================
// 11. BUDGET CONTROLLER
// =============================================================================

/**
 * Open Budget Modal
 */
function openBudgetModal() {
  DOM.budgetAmountInput.value = state.budget;
  DOM.budgetError.textContent = '';
  DOM.budgetModalMonthName.textContent = getCurrentMonthLabel();
  openModal(DOM.budgetModal);
  setTimeout(() => DOM.budgetAmountInput.focus(), 100);
}

/**
 * Handle Budget Form Submission
 */
function handleBudgetFormSubmit(e) {
  e.preventDefault();
  const amountStr = DOM.budgetAmountInput.value.trim();
  const amount = parseFloat(amountStr);

  if (!amountStr || isNaN(amount) || amount < 100) {
    DOM.budgetError.textContent = 'Please enter a valid monthly budget limit (min ₹100)';
    return;
  }

  saveBudget(amount);
  closeModal(DOM.budgetModal);
  showToast(`Monthly budget set to ${formatCurrency(amount)}`, 'success');
  refreshAllViews();
}

// =============================================================================
// 12. CSV EXPORT ENGINE
// =============================================================================

/**
 * Export all transactions to CSV file
 */
function exportTransactionsCSV() {
  if (state.transactions.length === 0) {
    showToast('No transactions to export', 'info');
    return;
  }

  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount (INR)'];
  const sorted = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  const csvRows = [headers.join(',')];

  sorted.forEach(txn => {
    const row = [
      `"${txn.date}"`,
      `"${txn.type}"`,
      `"${(txn.category || '').replace(/"/g, '""')}"`,
      `"${(txn.description || '').replace(/"/g, '""')}"`,
      `"${txn.amount}"`
    ];
    csvRows.push(row.join(','));
  });

  const csvContent = csvRows.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'budgetwise-transactions.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast('Transactions exported to CSV', 'success');
}

// =============================================================================
// 13. UI CONTROLLER (THEME, MODALS, TOASTS, NAV)
// =============================================================================

/**
 * Apply theme to DOM and Chart.js
 */
function applyTheme(theme) {
  DOM.html.setAttribute('data-theme', theme);
  saveTheme(theme);

  if (DOM.themeIcon) {
    DOM.themeIcon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    if (window.lucide) lucide.createIcons();
  }

  updateChartsTheme();
}

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
  const newTheme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  showToast(`Switched to ${newTheme} mode`, 'info');
}

/**
 * Open accessible modal dialog
 */
function openModal(modalElement) {
  if (!modalElement) return;
  modalElement.classList.add('active');
  modalElement.setAttribute('aria-hidden', 'false');
  state.activeModal = modalElement;
  document.body.style.overflow = 'hidden';
}

/**
 * Close modal dialog
 */
function closeModal(modalElement) {
  if (!modalElement) return;
  modalElement.classList.remove('active');
  modalElement.setAttribute('aria-hidden', 'true');
  state.activeModal = null;
  document.body.style.overflow = '';
}

/**
 * Toast Notification System
 */
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconName = 'check-circle';
  if (type === 'error') iconName = 'alert-circle';
  if (type === 'info') iconName = 'info';

  toast.innerHTML = `
    <i data-lucide="${iconName}" class="toast-icon"></i>
    <span>${escapeHtml(message)}</span>
  `;

  DOM.toastContainer.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  // Trigger animation frame
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto remove after 3.5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3500);
}

/**
 * Sanitize text to prevent XSS
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Re-render all views in sync
 */
function refreshAllViews() {
  renderDashboard();
  renderCharts();
  renderTransactions();
}

// =============================================================================
// 14. EVENT LISTENERS SETUP
// =============================================================================

function setupEventListeners() {
  // Theme Toggle
  DOM.themeToggleBtn.addEventListener('click', toggleTheme);

  // Mobile Menu Toggle
  DOM.mobileMenuBtn.addEventListener('click', () => {
    DOM.navMenu.classList.toggle('open');
  });

  // Navigation Smooth Scroll & Active highlight
  DOM.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      DOM.navMenu.classList.remove('open');
      DOM.navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Add Transaction Modal Triggers
  DOM.openAddModalBtn.addEventListener('click', openAddTransactionModal);
  DOM.openAddModalDashboardBtn.addEventListener('click', openAddTransactionModal);
  DOM.openAddModalTransactionsBtn.addEventListener('click', openAddTransactionModal);
  DOM.emptyAddTxnBtn.addEventListener('click', openAddTransactionModal);

  // Add Transaction Modal Close
  DOM.closeTransactionModalBtn.addEventListener('click', () => closeModal(DOM.transactionModal));
  DOM.cancelTransactionModalBtn.addEventListener('click', () => closeModal(DOM.transactionModal));

  // Type Switcher Buttons
  DOM.typeExpenseBtn.addEventListener('click', () => setTransactionType('expense'));
  DOM.typeIncomeBtn.addEventListener('click', () => setTransactionType('income'));

  // Transaction Form Submit
  DOM.transactionForm.addEventListener('submit', handleTransactionFormSubmit);

  // Budget Modal Triggers & Close
  DOM.setBudgetQuickBtn.addEventListener('click', openBudgetModal);
  DOM.editBudgetCardBtn.addEventListener('click', openBudgetModal);
  DOM.closeBudgetModalBtn.addEventListener('click', () => closeModal(DOM.budgetModal));
  DOM.cancelBudgetModalBtn.addEventListener('click', () => closeModal(DOM.budgetModal));
  DOM.budgetForm.addEventListener('submit', handleBudgetFormSubmit);

  // Budget Presets
  DOM.budgetPresets.forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      DOM.budgetAmountInput.value = preset;
    });
  });

  // Delete Modal
  DOM.closeDeleteModalBtn.addEventListener('click', () => closeModal(DOM.deleteModal));
  DOM.cancelDeleteModalBtn.addEventListener('click', () => closeModal(DOM.deleteModal));
  DOM.confirmDeleteBtn.addEventListener('click', handleConfirmDelete);

  // Table Delegated Actions (Edit / Delete)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (action === 'edit') openEditTransactionModal(id);
    if (action === 'delete') openDeleteConfirmModal(id);
  });

  // Analytics Period Filters
  DOM.analyticsPeriodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      DOM.analyticsPeriodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chartPeriod = btn.dataset.period;
      renderCharts();
    });
  });

  // Search Input with Debounce
  let searchTimeout;
  DOM.searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const value = e.target.value;
    DOM.clearSearchBtn.classList.toggle('hidden', !value);
    searchTimeout = setTimeout(() => {
      state.filters.search = value;
      renderTransactions();
    }, 250);
  });

  DOM.clearSearchBtn.addEventListener('click', () => {
    DOM.searchInput.value = '';
    DOM.clearSearchBtn.classList.add('hidden');
    state.filters.search = '';
    renderTransactions();
    DOM.searchInput.focus();
  });

  // Type Filter
  DOM.typeFilter.addEventListener('change', (e) => {
    state.filters.type = e.target.value;
    renderTransactions();
  });

  // Category Filter
  DOM.categoryFilter.addEventListener('change', (e) => {
    state.filters.category = e.target.value;
    renderTransactions();
  });

  // Date Filter
  DOM.dateFilter.addEventListener('change', (e) => {
    const val = e.target.value;
    state.filters.date = val;
    if (val === 'custom') {
      DOM.customDateRow.classList.remove('hidden');
    } else {
      DOM.customDateRow.classList.add('hidden');
      renderTransactions();
    }
  });

  // Custom Date Apply
  DOM.applyCustomDateBtn.addEventListener('click', () => {
    state.filters.startDate = DOM.startDateInput.value;
    state.filters.endDate = DOM.endDateInput.value;
    renderTransactions();
  });

  // Reset Filters
  DOM.resetFiltersBtn.addEventListener('click', () => {
    DOM.searchInput.value = '';
    DOM.clearSearchBtn.classList.add('hidden');
    DOM.typeFilter.value = 'all';
    DOM.categoryFilter.value = 'all';
    DOM.dateFilter.value = 'all';
    DOM.customDateRow.classList.add('hidden');
    DOM.startDateInput.value = '';
    DOM.endDateInput.value = '';

    state.filters = {
      search: '',
      type: 'all',
      category: 'all',
      date: 'all',
      startDate: '',
      endDate: ''
    };
    renderTransactions();
    showToast('Filters reset', 'info');
  });

  // CSV Export
  DOM.exportCsvBtn.addEventListener('click', exportTransactionsCSV);

  // Close modals on Escape key or backdrop click
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeModal) {
      closeModal(state.activeModal);
    }
  });

  [DOM.transactionModal, DOM.budgetModal, DOM.deleteModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // View All Recent button scroll
  DOM.viewAllRecentBtn.addEventListener('click', () => {
    DOM.navLinks.forEach(l => l.classList.remove('active'));
    document.querySelector('.nav-link[data-nav="transactions"]').classList.add('active');
  });
}

// =============================================================================
// 15. INITIALIZATION LIFECYCLE
// =============================================================================

function initApp() {
  // 1. Current Month Badge Display
  DOM.currentMonthText.textContent = getCurrentMonthLabel();

  // 2. Load Persisted State
  state.theme = loadTheme();
  state.budget = loadBudget();
  state.transactions = loadTransactions();

  // 3. Apply Initial Theme
  applyTheme(state.theme);

  // 4. Setup Event Listeners
  setupEventListeners();

  // 5. Initial Render
  refreshAllViews();

  // 6. Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }
}

// Bootstrap once DOM content is ready
document.addEventListener('DOMContentLoaded', initApp);

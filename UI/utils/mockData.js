// Mock Data Service
const MockData = {
    // --- Dashboard ---
    dashboardKPIs: [
        {
            title: "Today Revenue",
            value: 25000000,
            trend: { value: 15, direction: 'up' },
            icon: 'icon-dollar-sign',
            color: 'primary',
            isCurrency: true
        },
        {
            title: "This Week Revenue",
            value: 180000000,
            trend: { value: 8, direction: 'up' },
            icon: 'icon-calendar',
            color: 'primary',
            isCurrency: true
        },
        {
            title: "This Month Revenue",
            value: 750000000,
            trend: { value: 12, direction: 'up' },
            icon: 'icon-chart-bar',
            color: 'primary',
            isCurrency: true
        },
        {
            title: "Total Profit",
            value: 450000000,
            trend: { value: 5, direction: 'up' },
            icon: 'icon-trending-up',
            color: 'success',
            isCurrency: true
        },
        {
            title: "Total Customers",
            value: 20,
            trend: { value: 2, direction: 'up' },
            icon: 'icon-users',
            color: 'info',
            isCurrency: false
        },
        {
            title: "Retention Rate",
            value: 65,
            suffix: "%",
            trend: { value: 1, direction: 'down' },
            icon: 'icon-activity',
            color: 'info',
            isCurrency: false
        },
        {
            title: "Cart Abandonment",
            value: 5,
            suffix: "%",
            trend: { value: 0.5, direction: 'down' },
            icon: 'icon-shopping-cart',
            color: 'warning',
            isCurrency: false
        },
        {
            title: "Low Stock Products",
            value: 3,
            trend: { value: 1, direction: 'up' },
            icon: 'icon-triangle-alert',
            color: 'danger',
            isCurrency: false
        }
    ],

    salesTrendData: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Revenue',
            data: [22000000, 24000000, 21000000, 25000000, 28000000, 30000000, 29000000],
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },

    topProducts: {
        labels: ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'],
        datasets: [{
            label: 'Sales (Toman)',
            data: [45000000, 32000000, 28000000, 20000000, 15000000],
            backgroundColor: ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'],
        }]
    },
    
    peakHours: {
        labels: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        datasets: [{
            label: 'Orders',
            data: [5, 8, 12, 10, 15, 12, 10, 18, 22, 14],
            backgroundColor: '#8B5CF6',
            borderRadius: 4
        }]
    },

    categoryProfit: {
        labels: ['Electronics', 'Books', 'Clothing', 'Home', 'Others'],
        datasets: [{
            data: [35, 25, 20, 15, 5],
            backgroundColor: ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'],
        }]
    },

    // --- Products ---
    productStats: {
        total: 20,
        lowStock: 3,
        outOfStock: 0
    },

    topSellingProductsChart: {
        labels: ['Samsung S24', 'iPhone 15', 'Xiaomi 14', 'MacBook Air', 'iPad Pro'],
        datasets: [{
            label: 'Quantity Sold',
            data: [45, 32, 28, 15, 12],
            backgroundColor: '#10B981',
            borderRadius: 4
        }]
    },

    lowSellingProductsChart: {
        labels: ['Book X', 'Old Cable', 'Case Y', 'Charger Z', 'Screen Guard'],
        datasets: [{
            label: 'Quantity Sold',
            data: [2, 3, 5, 6, 8],
            backgroundColor: '#EF4444',
            borderRadius: 4
        }]
    },

    productProfitAnalysis: [
        { name: 'Samsung S24', revenue: 250000000, cost: 200000000, profit: 50000000, margin: '20%' },
        { name: 'iPhone 15', revenue: 450000000, cost: 360000000, profit: 90000000, margin: '20%' },
        { name: 'Xiaomi 14', revenue: 120000000, cost: 100000000, profit: 20000000, margin: '16.6%' },
        { name: 'MacBook Air', revenue: 600000000, cost: 500000000, profit: 100000000, margin: '16.6%' },
        { name: 'iPad Pro', revenue: 180000000, cost: 150000000, profit: 30000000, margin: '16.6%' },
    ],

    inventoryTurnover: [
        { name: 'Product A', stock: 45, sold: 120, turnover: 2.67, daysToSell: 11 },
        { name: 'Product B', stock: 30, sold: 80, turnover: 2.67, daysToSell: 9 },
        { name: 'Samsung S24', stock: 10, sold: 45, turnover: 4.5, daysToSell: 5 },
        { name: 'iPhone 15', stock: 8, sold: 32, turnover: 4.0, daysToSell: 4 },
    ],

    // --- Customers ---
    customerGrowthChart: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'New Customers',
            data: [5, 8, 12, 15, 18, 20],
            borderColor: '#06B6D4',
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(6, 182, 212, 0.1)'
        }]
    },

    buyingPatterns: [
        { pattern: 'Monday', frequency: '15 orders' },
        { pattern: 'Tuesday', frequency: '12 orders' },
        { pattern: 'Returning Customers', frequency: '13' },
        { pattern: 'Evening Shoppers (6-9 PM)', frequency: '25 orders' }
    ],

    customerRecommendations: {
        'default': {
            name: 'Guest User',
            category: 'General',
            products: ['Trending Item A', 'Trending Item B', 'Trending Item C']
        },
        '1001': {
            name: 'Ali Ahmadi',
            category: 'Mobile & Tablet',
            products: ['Samsung S24 Case', 'USB-C Cable', 'Power Bank 20000', 'Screen Protector', 'Wireless Buds']
        }
    },

    // --- Inventory ---
    lowStockAlerts: [
        { name: 'Product A', current: 5, reorder: 10, status: 'Critical' },
        { name: 'Product B', current: 8, reorder: 15, status: 'Low' },
        { name: 'Product C', current: 2, reorder: 5, status: 'Critical' },
    ],

    // --- Financial ---
    financialKPIs: {
        income: 750000000,
        profit: 450000000,
        expense: 300000000,
        netCashFlow: 450000000
    },

    financialChart: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Income',
                data: [100000000, 120000000, 110000000, 140000000, 130000000, 150000000],
                borderColor: '#2563EB',
                tension: 0.4
            },
            {
                label: 'Expenses',
                data: [40000000, 45000000, 42000000, 50000000, 48000000, 55000000],
                borderColor: '#EF4444',
                tension: 0.4
            }
        ]
    },

    transactions: [
        { date: '2025-02-01', type: 'Income', amount: 25000000, desc: 'Sale: Samsung S24' },
        { date: '2025-02-11', type: 'Expense', amount: 5000000, desc: 'Rent: Warehouse' },
        { date: '2025-02-12', type: 'Income', amount: 45000000, desc: 'Sale: iPhone 15' },
        { date: '2025-02-14', type: 'Expense', amount: 1200000, desc: 'Utility Bill' },
        { date: '2025-02-15', type: 'Income', amount: 1500000, desc: 'Sale: Accessories' },
    ]
};
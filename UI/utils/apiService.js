// API Service - Centralized API calls for the BI Dashboard
const API_BASE_URL = 'http://localhost:8192/api/v1';

// Helper function to handle API calls
async function apiCall(endpoint, options = {}) {
    try {
        const url = `${API_BASE_URL}${endpoint}`;
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API call failed for ${endpoint}:`, error);
        throw error;
    }
}

// Helper to build query string from params
function buildQueryString(params) {
    const query = new URLSearchParams();
    Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
            // Format dates as ISO strings
            const value = params[key] instanceof Date 
                ? params[key].toISOString().split('T')[0] 
                : params[key];
            query.append(key, value);
        }
    });
    const queryString = query.toString();
    return queryString ? `?${queryString}` : '';
}

// ============ ANALYTICS API ============
const AnalyticsAPI = {
    getDashboard: () => apiCall('/Analytics/dashboard'),
    getComprehensiveReport: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Analytics/comprehensive-report${params}`);
    }
};

// ============ SALES API ============
const SalesAPI = {
    getDailySales: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Sales/daily${params}`);
    },
    getWeeklySales: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Sales/weekly${params}`);
    },
    getMonthlySales: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Sales/monthly${params}`);
    },
    getPurchaseCount: (startDate, endDate, periodType = 'daily') => {
        const params = buildQueryString({ startDate, endDate, periodType });
        return apiCall(`/Sales/purchase-count${params}`);
    },
    compareSales: (comparisonType, period1, period2) => {
        const params = buildQueryString({ comparisonType, period1, period2 });
        return apiCall(`/Sales/compare${params}`);
    },
    getDiscountImpact: () => apiCall('/Sales/discount-impact'),
    getAverageBasket: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Sales/average-basket${params}`);
    }
};

// ============ CUSTOMER API ============
const CustomerAPI = {
    getRetentionRate: () => apiCall('/Customer/retention-rate'),
    getAverageBasket: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Customer/average-basket${params}`);
    },
    getPeakHours: () => apiCall('/Customer/peak-hours'),
    getBuyingPatterns: () => apiCall('/Customer/buying-patterns'),
    getAverageTimeOnSite: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Customer/average-time-on-site${params}`);
    },
    getCartAbandonmentRate: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Customer/cart-abandonment-rate${params}`);
    },
    getRecommendations: (customerId) => apiCall(`/Customer/recommendations/${customerId}`),
    getFavoriteCategory: (customerId) => apiCall(`/Customer/favorite-category/${customerId}`),
    getGrowthRate: () => apiCall('/Customer/growth-rate')
};

// ============ PRODUCT API ============
const ProductAPI = {
    getTotalAvailable: () => apiCall('/Product/total-available'),
    getLowStock: (threshold = 10) => {
        const params = buildQueryString({ threshold });
        return apiCall(`/Product/low-stock${params}`);
    },
    getTopSelling: (count = 10, startDate, endDate) => {
        const params = buildQueryString({ count, startDate, endDate });
        return apiCall(`/Product/top-selling${params}`);
    },
    getLowSelling: (count = 10, startDate, endDate) => {
        const params = buildQueryString({ count, startDate, endDate });
        return apiCall(`/Product/low-selling${params}`);
    },
    getProductProfit: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Product/profit${params}`);
    },
    getTurnoverRate: () => apiCall('/Product/turnover-rate')
};

// ============ FINANCIAL API ============
const FinancialAPI = {
    getSummary: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Financial/summary${params}`);
    },
    getRevenue: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Financial/revenue${params}`);
    },
    getProfit: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Financial/profit${params}`);
    },
    getExpenses: (startDate, endDate) => {
        const params = buildQueryString({ startDate, endDate });
        return apiCall(`/Financial/expenses${params}`);
    },
    getTransactions: (type, startDate, endDate) => {
        const params = buildQueryString({ type, startDate, endDate });
        return apiCall(`/Financial/transactions${params}`);
    }
};

// ============ INVENTORY API ============
const InventoryAPI = {
    getTotalAvailable: () => apiCall('/Inventory/total-available'),
    getLowStock: (threshold) => {
        const params = buildQueryString({ threshold });
        return apiCall(`/Inventory/low-stock${params}`);
    },
    getTurnoverRate: () => apiCall('/Inventory/turnover-rate')
};

// Export API services
window.API = {
    Analytics: AnalyticsAPI,
    Sales: SalesAPI,
    Customer: CustomerAPI,
    Product: ProductAPI,
    Financial: FinancialAPI,
    Inventory: InventoryAPI
};


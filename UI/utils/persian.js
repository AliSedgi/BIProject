// Persian/Farsi translations and utilities
const Persian = {
    // Common translations
    common: {
        loading: "در حال بارگذاری...",
        error: "خطا",
        retry: "تلاش مجدد",
        export: "خروجی",
        search: "جستجو",
        filter: "فیلتر",
        apply: "اعمال",
        cancel: "لغو",
        save: "ذخیره",
        delete: "حذف",
        edit: "ویرایش",
        add: "افزودن",
        view: "مشاهده",
        viewAll: "مشاهده همه",
        close: "بستن",
        today: "امروز",
        yesterday: "دیروز",
        thisWeek: "این هفته",
        thisMonth: "این ماه",
        thisYear: "امسال",
        lastMonth: "ماه گذشته",
        lastYear: "سال گذشته",
        last30Days: "۳۰ روز گذشته",
        selectDateRange: "انتخاب بازه زمانی",
        from: "از",
        to: "تا",
        units: "واحد",
        days: "روز",
        noData: "داده‌ای یافت نشد",
        refresh: "بروزرسانی"
    },

    // Dashboard
    dashboard: {
        title: "داشبورد کلی",
        subtitle: "خوش آمدید، اینجا خلاصه وضعیت فروشگاه شما است",
        todayRevenue: "درآمد امروز",
        weekRevenue: "درآمد این هفته",
        monthRevenue: "درآمد این ماه",
        totalProfit: "سود کل",
        totalCustomers: "کل مشتریان",
        retentionRate: "نرخ بازگشت",
        cartAbandonment: "ترک سبد خرید",
        lowStock: "کالاهای کم موجود",
        salesTrend: "روند فروش",
        topProducts: "پرفروش‌ترین محصولات",
        peakHours: "ساعات اوج خرید",
        categoryProfit: "سود دسته‌بندی"
    },

    // Sales
    sales: {
        title: "تحلیل فروش",
        subtitle: "جزئیات عملکرد فروش شما",
        totalRevenue: "کل درآمد",
        totalProfit: "کل سود",
        totalOrders: "کل سفارشات",
        avgBasket: "میانگین سبد خرید",
        weeklySales: "عملکرد فروش هفتگی",
        yearlyComparison: "مقایسه سالانه",
        discountImpact: "تأثیر تخفیف",
        recentTransactions: "تراکنش‌های اخیر",
        orderId: "شماره سفارش",
        customer: "مشتری",
        date: "تاریخ",
        amount: "مبلغ",
        status: "وضعیت",
        completed: "تکمیل شده",
        pending: "در انتظار",
        currentYear: "سال جاری",
        lastYear: "سال گذشته",
        revenue: "درآمد",
        allOrders: "همه سفارشات"
    },

    // Products
    products: {
        title: "تحلیل محصولات",
        subtitle: "بینش عملکرد محصولات و وضعیت موجودی",
        totalAvailable: "کل موجود",
        lowStock: "کم موجود",
        outOfStock: "تمام شده",
        topSelling: "پرفروش‌ترین",
        lowSelling: "کم‌فروش",
        profitAnalysis: "تحلیل سود محصولات",
        revenue: "درآمد",
        profit: "سود",
        margin: "حاشیه سود",
        turnoverRate: "نرخ گردش موجودی",
        sold: "فروخته شده",
        turnover: "گردش",
        daysLeft: "روز باقیمانده",
        searchPlaceholder: "جستجوی محصولات...",
        allProducts: "همه محصولات",
        lowStockFilter: "کم موجود",
        topSellingFilter: "پرفروش‌ترین",
        product: "محصول"
    },

    // Customers
    customers: {
        title: "تحلیل مشتریان",
        subtitle: "درک پایه مشتریان و رفتارهای آن‌ها",
        totalCustomers: "کل مشتریان",
        retentionRate: "نرخ بازگشت",
        avgBasket: "میانگین سبد خرید",
        cartAbandonment: "ترک سبد خرید",
        peakHours: "ساعات اوج خرید",
        customerGrowth: "رشد مشتریان",
        buyingPatterns: "الگوهای خرید",
        recommendations: "پیشنهادات مشتری",
        enterCustomerId: "شناسه مشتری را وارد کنید",
        getRecommendations: "دریافت پیشنهادات",
        favoriteCategory: "دسته‌بندی محبوب",
        recommendedProducts: "محصولات پیشنهادی",
        searchCustomer: "جستجوی مشتری برای مشاهده پیشنهادات"
    },

    // Financial
    financial: {
        title: "داشبورد مالی",
        subtitle: "سلامت مالی و تاریخچه تراکنش‌ها",
        totalIncome: "کل درآمد",
        totalProfit: "کل سود",
        totalExpenses: "کل هزینه‌ها",
        netCashFlow: "جریان نقدی خالص",
        revenueVsExpenses: "درآمد در مقابل هزینه‌ها",
        transactions: "تراکنش‌های مالی",
        transactionDate: "تاریخ",
        type: "نوع",
        description: "توضیحات",
        income: "درآمد",
        expense: "هزینه"
    },

    // Inventory
    inventory: {
        title: "مدیریت موجودی",
        subtitle: "نظارت بر سطح موجودی و وضعیت سفارش مجدد",
        totalProducts: "کل محصولات",
        lowStock: "کم موجود",
        critical: "بحرانی",
        lowStockAlerts: "هشدارهای کم موجودی",
        product: "محصول",
        current: "موجودی فعلی",
        reorderAt: "سفارش در",
        status: "وضعیت",
        stock: "موجودی",
        turnover: "گردش",
        daysLeft: "روز باقیمانده",
        alertThreshold: "آستانه هشدار",
        allItems: "همه موارد",
        lowStockItems: "موارد کم موجود",
        criticalItems: "موارد بحرانی"
    },

    // Months
    months: {
        full: ["ژانویه", "فوریه", "مارس", "آوریل", "می", "ژوئن", "جولای", "آگوست", "سپتامبر", "اکتبر", "نوامبر", "دسامبر"],
        short: ["ژان", "فور", "مار", "آور", "می", "ژوئ", "جول", "آگ", "سپت", "اکت", "نوا", "دس"],
        persian: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"]
    },

    // Days of week
    days: {
        full: ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه", "شنبه"],
        short: ["یک", "دو", "سه", "چهار", "پنج", "جم", "شن"]
    },

    // Format number with Persian digits
    formatNumber: (num) => {
        if (num === null || num === undefined) return "۰";
        const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
        return num.toString().replace(/\d/g, (digit) => persianDigits[parseInt(digit)]);
    },

    // Format currency
    formatCurrency: (amount) => {
        if (amount === null || amount === undefined) return "۰ تومان";
        const formatted = new Intl.NumberFormat('fa-IR').format(Math.round(amount));
        return `${formatted} تومان`;
    },

    // Format date
    formatDate: (date) => {
        if (!date) return "";
        const d = new Date(date);
        const year = d.getFullYear();
        const month = d.getMonth() + 1;
        const day = d.getDate();
        return `${year}/${month}/${day}`;
    }
};

// Make it available globally
window.Persian = Persian;

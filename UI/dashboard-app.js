class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50" dir="rtl" style={{fontFamily: 'Tahoma'}}>
                    <div className="text-center p-8 max-w-md bg-white rounded-3xl shadow-xl border">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="icon-alert-triangle text-2xl text-red-600"></span>
                        </div>
                        <h1 className="text-xl font-bold text-gray-900 mb-2">خطایی رخ داده است</h1>
                        <p className="text-gray-600 mb-6 text-sm">متأسفانه در بارگذاری داشبورد مشکلی پیش آمده. لطفاً دوباره تلاش کنید.</p>
                        <button onClick={() => window.location.reload()} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold w-full">تلاش مجدد</button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

function DashboardApp() {
    const [loading, setLoading] = React.useState(true);
    const [data, setData] = React.useState(null);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            // دریافت همزمان داده‌های کلی و گزارش جامع
            const [dashRes, reportRes] = await Promise.all([
                fetch("https://localhost:44382/api/v1/Analytics/dashboard"),
                fetch("https://localhost:44382/api/v1/Analytics/comprehensive-report?startDate=2024-01-01&endDate=2024-12-29")
            ]);

            const dashData = await dashRes.json();
            const reportData = await reportRes.json();

            setData({ dash: dashData, report: reportData });
        } catch (error) {
            console.error('Dashboard Data Fetch Error:', error);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => { fetchDashboardData(); }, []);

    if (loading) return <div className="p-20 text-center font-bold" dir="rtl">در حال دریافت اطلاعات...</div>;

    // آماده‌سازی داده‌های نمودار از گزارش جامع شما
    const salesTrend = {
        labels: data.report.sales.dailySales.map(d => new Date(d.date).toLocaleDateString('fa-IR', {day: 'numeric', month: 'short'})).reverse(),
        datasets: [
            { label: 'درآمد روزانه', data: data.report.sales.dailySales.map(d => d.revenue).reverse(), borderColor: '#4f46e5', backgroundColor: 'rgba(79, 70, 229, 0.1)', fill: true },
            { label: 'سود روزانه', data: data.report.sales.dailySales.map(d => d.profit).reverse(), borderColor: '#10b981', fill: false }
        ]
    };

    const topProducts = {
        labels: data.report.products.topSelling.slice(0, 5).map(p => p.productName),
        datasets: [{
            label: 'میزان فروش (ریال)',
            data: data.report.products.topSelling.slice(0, 5).map(p => p.totalRevenue),
            backgroundColor: '#6366f1'
        }]
    };

    const categoryProfit = {
        labels: data.report.products.categoryProfits.map(c => c.categoryName),
        datasets: [{
            data: data.report.products.categoryProfits.map(c => c.profitMargin),
            backgroundColor: ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']
        }]
    };

    const peakHours = {
        labels: data.report.customers.peakHours.map(h => `${h.hour}:۰۰`),
        datasets: [{
            label: 'تعداد سفارشات',
            data: data.report.customers.peakHours.map(h => h.orderCount),
            backgroundColor: '#fbbf24'
        }]
    };

    return (
        <Layout>
            <div dir="rtl" style={{fontFamily: 'Tahoma'}}>
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800">پیشخوان مدیریتی</h1>
                        <p className="text-slate-500 mt-1">خلاصه وضعیت کسب‌وکار بر اساس داده‌های واقعی</p>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={fetchDashboardData} className="btn bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl shadow-sm px-4">
                            <span className="icon-refresh-cw ml-2"></span> بروزرسانی
                        </button>
                    </div>
                </div>

                {/* KPI Grid متصل به دیتای واقعی شما */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <KPICard title="سود کل دوره" value={data.dash.totalProfit} isCurrency={true} icon="icon-dollar-sign" color="success" />
                    <KPICard title="تعداد مشتریان" value={data.dash.totalCustomers} icon="icon-users" color="primary" suffix=" نفر" />
                    <KPICard title="کالاهای کم‌موجود" value={data.dash.lowStockProducts} icon="icon-package" color="danger" suffix=" قلم" />
                    <KPICard title="نرخ بازگشت" value={data.dash.retentionRate} icon="icon-repeat" color="warning" suffix="٪" />
                </div>

                {/* Charts Section 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <div className="lg:col-span-2">
                        <ChartContainer title="روند درآمد و سود" type="line" data={salesTrend} height={350} />
                    </div>
                    <div className="lg:col-span-1">
                        <ChartContainer title="۵ محصول پرفروش" type="bar" data={topProducts} height={350} options={{ indexAxis: 'y' }} />
                    </div>
                </div>

                {/* Charts Section 2 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <ChartContainer title="ساعات اوج خرید مشتریان" type="bar" data={peakHours} height={320} />
                    </div>
                    <div className="lg:col-span-1">
                        <ChartContainer title="سودآوری دسته‌ها" type="doughnut" data={categoryProfit} height={320} options={{ cutout: '65%' }} />
                    </div>
                </div>
            </div>
        </Layout>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <DashboardApp />
    </ErrorBoundary>
);
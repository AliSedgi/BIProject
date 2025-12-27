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
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center p-8 max-w-md">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="icon-triangle-alert text-2xl text-red-600"></span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
                <p className="text-gray-600 mb-6">We're sorry, but something unexpected happened while rendering this page.</p>
                <button
                onClick={() => window.location.reload()}
                className="btn btn-primary justify-center w-full"
                >
                <span className="icon-refresh-cw"></span>
                Reload Page
                </button>
            </div>
        </div>
      );
    }

    return this.props.children;
  }
}


function SalesApp() {
    const [dateRange, setDateRange] = React.useState({ start: '2025-01-01', end: '2025-12-31' });
    const [showDatePicker, setShowDatePicker] = React.useState(false);
    const [loading, setLoading] = React.useState(true);
    const [data, setData] = React.useState({
        kpis: [],
        weekly: null,
        comparison: null,
        transactions: [],
        discounts: []
    });

    const formatPersian = (num) => {
        if (num === undefined || num === null) return '۰';
        return new Intl.NumberFormat('fa-IR').format(Math.round(num));
    };

    const fetchSalesData = async (start, end) => {
        setLoading(true);
        try {
            const baseUrl = "https://localhost:44382/api/v1/Sales";
            const fetchSafe = (url) => fetch(url).then(r => r.ok ? r.json() : []).catch(() => []);

            const [dailyRes, weeklyRes, monthlyRes, basketRes, discountRes] = await Promise.all([
                fetchSafe(`${baseUrl}/daily?startDate=${start}&endDate=${end}`),
                fetchSafe(`${baseUrl}/weekly?startDate=${start}&endDate=${end}`),
                fetchSafe(`${baseUrl}/monthly?startDate=${start}&endDate=${end}`),
                fetch(`${baseUrl}/average-basket?startDate=${start}&endDate=${end}`).then(r => r.json()).catch(() => ({})),
                fetchSafe(`${baseUrl}/discount-impact`)
            ]);

            setData({
                transactions: dailyRes,
                discounts: discountRes,
                kpis: [
                    { title: "کل درآمد", value: monthlyRes.reduce((s, m) => s + (m.revenue || 0), 0), icon: 'icon-dollar-sign', color: 'primary', isCurrency: true },
                    { title: "سود خالص", value: monthlyRes.reduce((s, m) => s + (m.netProfit || 0), 0), icon: 'icon-trending-up', color: 'success', isCurrency: true },
                    { title: "تعداد سفارش", value: monthlyRes.reduce((s, m) => s + (m.totalOrders || 0), 0), icon: 'icon-shopping-cart', color: 'info', isCurrency: false },
                    { title: "میانگین سبد", value: basketRes?.averageBasketValue || 0, icon: 'icon-shopping-bag', color: 'warning', isCurrency: true }
                ],
                weekly: weeklyRes.length > 0 ? {
                    labels: weeklyRes.map(w => `هفته ${w.week}`),
                    datasets: [{ label: 'فروش', data: weeklyRes.map(w => w.revenue), backgroundColor: '#2563EB', borderRadius: 4 }]
                } : null,
                comparison: monthlyRes.length > 0 ? {
                    labels: monthlyRes.map(m => `ماه ${m.month}`),
                    datasets: [
                        { label: 'درآمد', data: monthlyRes.map(m => m.revenue), borderColor: '#2563EB', tension: 0.4 },
                        { label: 'سود', data: monthlyRes.map(m => m.netProfit), borderColor: '#10B981', tension: 0.4 }
                    ]
                } : null
            });
        } catch (error) { console.error(error); } finally { setLoading(false); }
    };

    React.useEffect(() => { fetchSalesData(dateRange.start, dateRange.end); }, []);

    if (loading) return <div className="p-20 text-center font-bold" dir="rtl" style={{fontFamily: 'Tahoma'}}>در حال بارگذاری...</div>;

    return (
        <Layout>
            {/* هدر و دیت‌تایم‌پیکر */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4" dir="rtl" style={{fontFamily: 'Tahoma'}}>
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-main)]">تحلیل هوشمند فروش</h1>
                    <p className="text-[var(--text-muted)]">گزارش عملکرد مالی</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="flex items-center gap-2 bg-white border border-[var(--border)] rounded-lg p-1.5 px-3 cursor-pointer shadow-sm" onClick={() => setShowDatePicker(!showDatePicker)}>
                            <span className="icon-calendar"></span>
                            <span className="text-sm font-bold">{dateRange.start} تا {dateRange.end}</span>
                        </div>
                        {showDatePicker && (
                            <div className="absolute top-full mt-2 left-0 bg-white border rounded-xl shadow-2xl p-4 z-[999] w-64" onClick={e => e.stopPropagation()}>
                                <input type="date" value={dateRange.start} onChange={e => setDateRange({...dateRange, start: e.target.value})} className="border rounded p-2 mb-2 w-full" />
                                <input type="date" value={dateRange.end} onChange={e => setDateRange({...dateRange, end: e.target.value})} className="border rounded p-2 mb-4 w-full" />
                                <button onClick={() => { setShowDatePicker(false); fetchSalesData(dateRange.start, dateRange.end); }} className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold">بروزرسانی</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ۱. بخش کارت‌های KPI */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6" dir="rtl">
                {data.kpis.map((kpi, index) => <KPICard key={index} {...kpi} />)}
            </div>

            {/* ۲. بخش نمودارها (که قبلاً پاک شده بود) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6" dir="rtl" style={{fontFamily: 'Tahoma'}}>
                <div className="card bg-white p-4 rounded-xl border shadow-sm">
                    {data.weekly ? <ChartContainer title="روند فروش هفتگی" type="bar" data={data.weekly} height={320} /> : <div className="h-[320px] flex items-center justify-center text-gray-400">دیتای نمودار هفتگی موجود نیست</div>}
                </div>
                <div className="card bg-white p-4 rounded-xl border shadow-sm">
                    {data.comparison ? <ChartContainer title="مقایسه ماهانه درآمد و سود" type="line" data={data.comparison} height={320} /> : <div className="h-[320px] flex items-center justify-center text-gray-400">دیتای مقایسه‌ای موجود نیست</div>}
                </div>
            </div>

            {/* ۳. بخش جداول و تخفیف‌ها */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" dir="rtl" style={{fontFamily: 'Tahoma'}}>
                 <div className="lg:col-span-2 card p-6 bg-white rounded-xl border shadow-sm">
                    <h3 className="text-lg font-bold mb-4">تراکنش‌های اخیر</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-right">
                            <thead className="bg-gray-50 uppercase text-gray-400 text-xs">
                                <tr>
                                    <th className="px-4 py-3">تاریخ</th>
                                    <th className="px-4 py-3">درآمد (ریال)</th>
                                    <th className="px-4 py-3">وضعیت</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.transactions.length > 0 ? data.transactions.slice(0, 5).map((tx, i) => (
                                    <tr key={i} className="border-b hover:bg-gray-50 transition-colors">
                                        <td className="px-4 py-4">{tx.date?.split('T')[0]}</td>
                                        <td className="px-4 py-4 font-bold text-blue-600">{formatPersian(tx.revenue)}</td>
                                        <td className="px-4 py-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold">موفق</span></td>
                                    </tr>
                                )) : <tr><td colSpan="3" className="text-center p-10">تراکنشی یافت نشد</td></tr>}
                            </tbody>
                        </table>
                    </div>
                 </div>

                 <div className="lg:col-span-1 card p-6 bg-white rounded-xl border shadow-sm">
                    <h3 className="text-lg font-bold mb-4">تاثیر تخفیف‌ها</h3>
                    <div className="space-y-4">
                        {data.discounts.map((item, i) => (
                            <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-bold">{item.discountPercentage}٪ تخفیف</span>
                                    <span className="text-xs font-bold text-gray-600">{formatPersian(item.orderCount)} سفارش</span>
                                </div>
                                <div className="flex justify-between text-sm mt-2">
                                    <span className="text-gray-500 text-xs">سود کل:</span>
                                    <span className="font-bold text-green-600">{formatPersian(item.totalProfit)}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                 </div>
            </div>
        </Layout>
    );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <SalesApp />
    </ErrorBoundary>
);
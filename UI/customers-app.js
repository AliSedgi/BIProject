function CustomersApp() {
    const [dateRange, setDateRange] = React.useState({ start: '2024-01-01', end: '2024-12-31' });
    const [showDatePicker, setShowDatePicker] = React.useState(false);
    const [loading, setLoading] = React.useState(true);
    const [loadingRec, setLoadingRec] = React.useState(false);
    const [custId, setCustId] = React.useState('');
    const [recommendation, setRecommendation] = React.useState(null);
    const [data, setData] = React.useState({
        kpis: [],
        peakHours: null,
        growthChart: null,
        buyingPatterns: []
    });

    const formatPersian = (num) => {
        if (num === undefined || num === null) return '۰';
        return new Intl.NumberFormat('fa-IR').format(num);
    };

    const fetchData = async (start, end) => {
        setLoading(true);
        try {
            const baseUrl = "https://localhost:44382/api/v1/Customer";
            const fetchSafe = (url) => fetch(url).then(r => r.ok ? r.json() : []).catch(() => []);

            const [retention, basket, peak, patterns, abandonment, growth] = await Promise.all([
                fetchSafe(`${baseUrl}/retention-rate`),
                fetchSafe(`${baseUrl}/average-basket?startDate=${start}&endDate=${end}`),
                fetchSafe(`${baseUrl}/peak-hours`),
                fetchSafe(`${baseUrl}/buying-patterns`),
                fetchSafe(`${baseUrl}/cart-abandonment-rate?startDate=${start}&endDate=${end}`),
                fetchSafe(`${baseUrl}/growth-rate`)
            ]);

            // ۱. مرتب‌سازی ساعات اوج (از ۹ صبح به بعد)
            const sortedPeak = Array.isArray(peak) ? peak.sort((a, b) => a.hour - b.hour) : [];

            setData({
                kpis: [
                    { 
                        title: "نرخ بازگشت", 
                        value: (retention.retentionRate || 0).toFixed(1), 
                        suffix: "٪", icon: "icon-activity", color: "info" 
                    },
                    { 
                        title: "میانگین سبد", 
                        value: basket.averageBasketValue || 0, 
                        isCurrency: true, icon: "icon-shopping-bag", color: "success" 
                    },
                    { 
                        title: "ترک سبد خرید", 
                        value: abandonment.cartAbandonmentRate ? abandonment.cartAbandonmentRate.toFixed(2) : 0, 
                        suffix: "٪", icon: "icon-shopping-cart", color: "warning" 
                    },
                    { 
                        title: "مشتریان جدید", 
                        value: Array.isArray(growth) ? growth.reduce((sum, g) => sum + (g.newCustomers || 0), 0) : 0, 
                        icon: "icon-users", color: "primary" 
                    }
                ],
                peakHours: sortedPeak.length > 0 ? {
                    labels: sortedPeak.map(p => `${formatPersian(p.hour)}:۰۰`),
                    datasets: [{ 
                        label: 'تعداد سفارش', 
                        data: sortedPeak.map(p => p.orderCount), 
                        backgroundColor: '#6366F1', 
                        borderRadius: 6 
                    }]
                } : null,
                growthChart: (Array.isArray(growth) && growth.length > 0) ? {
                    labels: growth.map(g => g.period), 
                    datasets: [{ 
                        label: 'مشتریان جدید', 
                        data: growth.map(g => g.newCustomers), 
                        borderColor: '#10B981', 
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        fill: true,
                        tension: 0.4 
                    }]
                } : null,
                buyingPatterns: patterns || []
            });
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleGetRecommendation = async () => {
        if (!custId) return;
        setLoadingRec(true);
        try {
            const baseUrl = "https://localhost:44382/api/v1/Customer";
            const response = await fetch(`${baseUrl}/recommendations/${custId}`);
            if (!response.ok) throw new Error();
            const res = await response.json();
            
            setRecommendation({
                name: res.customerName,
                category: res.favoriteCategory,
                reason: res.recommendationReason,
                products: res.recommendedProductIds || []
            });
        } catch (error) { 
            alert('مشتری یافت نشد. لطفاً شناسه صحیح وارد کنید.'); 
            setRecommendation(null);
        } finally {
            setLoadingRec(false);
        }
    };

    React.useEffect(() => { fetchData(dateRange.start, dateRange.end); }, []);

    if (loading) return <div className="p-20 text-center font-bold" dir="rtl" style={{fontFamily: 'Tahoma'}}>در حال پردازش نهایی داده‌ها...</div>;

    return (
        <Layout>
            {/* Header */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4" dir="rtl" style={{fontFamily: 'Tahoma'}}>
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-main)]">گزارش مشتریان</h1>
                    <p className="text-[var(--text-muted)] mt-1">تحلیل رفتار و پیشنهادگر هوشمند</p>
                </div>
                <div className="relative">
                    <div className="flex items-center gap-2 bg-white border rounded-lg p-2 px-4 cursor-pointer shadow-sm hover:shadow-md transition-all" onClick={() => setShowDatePicker(!showDatePicker)}>
                        <span className="icon-calendar text-indigo-500"></span>
                        <span className="text-sm font-bold text-gray-700">{dateRange.start} تا {dateRange.end}</span>
                    </div>
                    {showDatePicker && (
                        <div className="absolute top-full mt-2 left-0 bg-white border rounded-xl shadow-2xl p-4 z-[999] w-72">
                            <input type="date" value={dateRange.start} onChange={e => setDateRange({...dateRange, start: e.target.value})} className="border rounded p-2 mb-2 w-full text-sm" />
                            <input type="date" value={dateRange.end} onChange={e => setDateRange({...dateRange, end: e.target.value})} className="border rounded p-2 mb-4 w-full text-sm" />
                            <button onClick={() => { setShowDatePicker(false); fetchData(dateRange.start, dateRange.end); }} className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold">بروزرسانی گزارش</button>
                        </div>
                    )}
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" dir="rtl">
                {data.kpis.map((kpi, index) => <KPICard key={index} {...kpi} />)}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" dir="rtl" style={{fontFamily: 'Tahoma'}}>
                <div className="card bg-white p-6 rounded-2xl border shadow-sm">
                    {data.peakHours ? <ChartContainer title="ساعات اوج سفارشات" type="bar" data={data.peakHours} height={300} /> : null}
                </div>
                <div className="card bg-white p-6 rounded-2xl border shadow-sm">
                    {data.growthChart ? <ChartContainer title="روند رشد مشتریان جدید" type="line" data={data.growthChart} height={300} /> : null}
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" dir="rtl" style={{fontFamily: 'Tahoma'}}>
                {/* الگوهای خرید */}
                <div className="card p-6 bg-white rounded-2xl border shadow-sm">
                    <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                        <span className="icon-activity text-indigo-600"></span> الگوهای تکرارشونده
                    </h3>
                    <div className="space-y-3">
                        {data.buyingPatterns.map((item, i) => (
                            <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-transparent hover:border-indigo-100 transition-all">
                                <span className="font-bold text-gray-700">{item.patternName || "خوشه رفتاری"}</span>
                                <span className="bg-white text-indigo-600 px-3 py-1 rounded-lg text-xs font-bold border border-indigo-50">تکرار: {formatPersian(item.frequency)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* موتور پیشنهادگر بر اساس دیتای API جدید */}
                <div className="card p-6 bg-white rounded-2xl border shadow-sm border-purple-50">
                    <h3 className="text-lg font-bold mb-5 flex items-center gap-2 text-gray-800">
                        <span className="icon-zap text-purple-600"></span> موتور پیشنهادگر AI
                    </h3>
                    <div className="flex gap-2 mb-6">
                        <input 
                            type="text" 
                            placeholder="شناسه مشتری (مثلاً 01)..." 
                            className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none transition-all"
                            value={custId}
                            onChange={(e) => setCustId(e.target.value)}
                        />
                        <button 
                            onClick={handleGetRecommendation} 
                            disabled={loadingRec}
                            className={`bg-purple-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all ${loadingRec ? 'opacity-50' : 'hover:bg-purple-700 active:scale-95'}`}
                        >
                            {loadingRec ? 'در حال تحلیل...' : 'تحلیل مشتری'}
                        </button>
                    </div>
                    
                    {recommendation ? (
                        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl border border-purple-100 relative overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="font-black text-purple-900 text-xl">{recommendation.name}</h4>
                                        <p className="text-xs text-purple-600 font-bold mt-1">علاقه‌مند به دسته {recommendation.category}</p>
                                    </div>
                                    <span className="text-[10px] bg-purple-200 text-purple-700 px-2 py-0.5 rounded font-black">AI ANALYTICS</span>
                                </div>
                                
                                <p className="text-sm text-purple-800 bg-white/60 p-3 rounded-lg border border-purple-100 mb-4 shadow-sm italic">
                                    "{recommendation.reason}"
                                </p>

                                <div className="grid grid-cols-2 gap-3">
                                    {recommendation.products.map((id, i) => (
                                        <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-xl text-sm font-bold text-gray-700 shadow-sm border border-purple-100/50">
                                            <span className="flex items-center justify-center w-6 h-6 bg-purple-100 text-purple-600 rounded-lg text-[10px]">#{formatPersian(id)}</span>
                                            محصول پیشنهادی
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-20 border-2 border-dashed border-gray-50 rounded-2xl">
                            <p className="text-gray-400 text-sm">برای دریافت پیشنهاد هوشمند، شناسه مشتری را وارد کنید.</p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CustomersApp />);
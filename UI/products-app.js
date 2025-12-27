function ProductsApp() {
    // تعریف استیت‌ها
    const [stats, setStats] = React.useState({ total: 0, lowStock: 0, outOfStock: 0 });
    const [profitData, setProfitData] = React.useState([]);
    const [turnoverData, setTurnoverData] = React.useState([]);
    const [topSellingData, setTopSellingData] = React.useState(null);
    const [lowSellingData, setLowSellingData] = React.useState(null);
    const [outOfStockList, setOutOfStockList] = React.useState([]);
    const [lowStockList, setLowStockList] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    
    const [showAllProfit, setShowAllProfit] = React.useState(false);
    const [showAllTurnover, setShowAllTurnover] = React.useState(false);

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('fa-IR').format(value || 0) + ' تومان';
    };

    React.useEffect(() => {
        const loadAllDashboardData = async () => {
            try {
                const baseUrl = 'https://localhost:44382/api/v1/Product';
                
                // فراخوانی تمام APIها به صورت موازی (Parallel)
                const [
                    profitRes, 
                    topRes, 
                    lowRes, 
                    turnoverRes, 
                    availableRes,
                    outOfStockRes,
                    lowStockRes
                ] = await Promise.all([
                    fetch(`${baseUrl}/profit?startDate=2024-01-01&endDate=2024-04-01`),
                    fetch(`${baseUrl}/top-selling?count=5&startDate=2024-01-01&endDate=2024-04-01`),
                    fetch(`${baseUrl}/low-selling?count=5&startDate=2024-01-01&endDate=2024-04-01`),
                    fetch(`${baseUrl}/turnover-rate`),
                    fetch(`${baseUrl}/total-available`),
                    fetch(`${baseUrl}/low-stock?threshold=0`), // محصولات ناموجود
                    fetch(`${baseUrl}/low-stock?threshold=15`) // محصولات رو به اتمام
                ]);

                // تبدیل پاسخ‌ها به JSON
                const profitJson = await profitRes.json();
                const topJson = await topRes.json();
                const lowJson = await lowRes.json();
                const turnoverJson = await turnoverRes.json();
                const availableJson = await availableRes.json();
                const outOfStockJson = await outOfStockRes.json();
                const lowStockJson = await lowStockRes.json();

                // بروزرسانی استیت‌ها با داده‌های واقعی
                setProfitData(profitJson);
                setTurnoverData(turnoverJson);
                setOutOfStockList(outOfStockJson);
                setLowStockList(lowStockJson);
                
                // تنظیم مقادیر کارت‌های KPI
                setStats({
                    total: availableJson.totalAvailableProducts || 0,
                    lowStock: lowStockJson.length,
                    outOfStock: outOfStockJson.length
                });

                // پیکربندی نمودار پرفروش‌ها
                setTopSellingData({
                    labels: topJson.map(item => item.productName),
                    datasets: [{
                        label: 'تعداد فروش (بیشترین)',
                        data: topJson.map(item => item.totalQuantitySold),
                        backgroundColor: '#4F46E5',
                        borderRadius: 8
                    }]
                });

                // پیکربندی نمودار کم‌فروش‌ها
                setLowSellingData({
                    labels: lowJson.map(item => item.productName),
                    datasets: [{
                        label: 'تعداد فروش (کمترین)',
                        data: lowJson.map(item => item.totalQuantitySold),
                        backgroundColor: '#EF4444',
                        borderRadius: 8
                    }]
                });

                setLoading(false);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                setLoading(false);
            }
        };

        loadAllDashboardData();
    }, []);

    if (loading) return (
        <div className="min-h-[400px] flex items-center justify-center text-indigo-600 font-bold italic" dir="rtl">
            در حال دریافت اطلاعات هوشمند محصولات...
        </div>
    );

    return (
        <Layout>
            <div dir="rtl" style={{fontFamily: 'Tahoma, sans-serif'}}>
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-black text-slate-800">تحلیل محصولات و انبار</h1>
                    <p className="text-slate-500 mt-1">نمای ۳۶۰ درجه از عملکرد فروش و وضعیت موجودی</p>
                </div>

                {/* KPI Cards - کاملاً واقعی بر اساس API */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <KPICard title="کل محصولات فعال" value={stats.total} icon="icon-package" color="primary" suffix=" قلم" />
                    <KPICard title="موجودی رو به اتمام" value={stats.lowStock} icon="icon-alert-triangle" color="warning" suffix=" کالا" />
                    <KPICard title="محصولات ناموجود" value={stats.outOfStock} icon="icon-x-circle" color="danger" suffix=" کالا" />
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    <ChartContainer title="پرفروش‌ترین کالاها" type="bar" data={topSellingData} height={300} />
                    <ChartContainer title="کالاهای با فروش پایین" type="bar" data={lowSellingData} height={300} />
                </div>

                {/* Tables Area */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Table 1: Profit Analysis */}
                    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-800">سودآوری کالاها</h3>
                            <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-1 rounded font-bold">LIVE</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-right">
                                <thead className="bg-slate-50 text-slate-400 font-bold text-xs uppercase">
                                    <tr>
                                        <th className="px-6 py-4">نام محصول</th>
                                        <th className="px-6 py-4">درآمد</th>
                                        <th className="px-6 py-4 text-center">سود خالص</th>
                                        <th className="px-6 py-4 text-center">حاشیه</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {profitData.slice(0, showAllProfit ? profitData.length : 5).map((item, i) => (
                                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-bold text-slate-700">{item.productName}</td>
                                            <td className="px-6 py-4 text-slate-500">{formatCurrency(item.totalRevenue)}</td>
                                            <td className="px-6 py-4 text-emerald-600 font-black text-center">{formatCurrency(item.profit)}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-[10px] font-black">
                                                    {item.profitMargin}%
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {profitData.length > 5 && (
                                <button onClick={() => setShowAllProfit(!showAllProfit)} className="w-full py-4 text-xs font-bold text-indigo-600 hover:bg-indigo-50 border-t">
                                    {showAllProfit ? 'بستن لیست' : `مشاهده تمام ${profitData.length} کالا`}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Table 2: Turnover Rate */}
                    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-800">گردش و زمان اتمام</h3>
                            <span className="text-[10px] bg-amber-50 text-amber-600 px-2 py-1 rounded font-bold">STOCK</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-right">
                                <thead className="bg-slate-50 text-slate-400 font-bold text-xs uppercase">
                                    <tr>
                                        <th className="px-6 py-4">نام محصول</th>
                                        <th className="px-6 py-4 text-center">تعداد فروش</th>
                                        <th className="px-6 py-4 text-center">نرخ گردش</th>
                                        <th className="px-6 py-4 text-center">وضعیت بقا</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {turnoverData.slice(0, showAllTurnover ? turnoverData.length : 5).map((item, i) => (
                                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-bold text-slate-700">{item.productName}</td>
                                            <td className="px-6 py-4 text-center text-slate-500">{item.totalSold}</td>
                                            <td className="px-6 py-4 text-center font-black text-indigo-600">{Number(item.turnoverRate).toFixed(2)}</td>
                                            <td className="px-6 py-4 text-center">
                                                {item.daysToSellOut >= 999 ? (
                                                    <span className="text-slate-300 italic text-xs">بدون خروج</span>
                                                ) : (
                                                    <span className={`font-bold ${item.daysToSellOut < 10 ? 'text-red-500' : 'text-slate-600'}`}>
                                                        {item.daysToSellOut} روز
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {turnoverData.length > 5 && (
                                <button onClick={() => setShowAllTurnover(!showAllTurnover)} className="w-full py-4 text-xs font-bold text-indigo-600 hover:bg-indigo-50 border-t">
                                    {showAllTurnover ? 'بستن لیست' : `مشاهده تمام ${turnoverData.length} کالا`}
                                </button>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ProductsApp />);
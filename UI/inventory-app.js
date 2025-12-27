function InventoryApp() {
    const [loading, setLoading] = React.useState(true);
    const [threshold, setThreshold] = React.useState(5); // بر اساس پارامتر تست شما
    const [data, setData] = React.useState({
        totalAvailable: 0,
        lowStock: [],
        turnoverList: []
    });

    const formatPersian = (num) => {
        if (num === undefined || num === null) return '۰';
        if (typeof num === 'number' && num % 1 !== 0) return new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(num);
        return new Intl.NumberFormat('fa-IR').format(num);
    };

    const fetchData = async (currentThreshold) => {
        setLoading(true);
        try {
            const baseUrl = "https://localhost:44382/api/v1/Inventory";
            const [availableRes, lowStockRes, turnoverRes] = await Promise.all([
                fetch(`${baseUrl}/total-available`).then(r => r.json()),
                fetch(`${baseUrl}/low-stock?threshold=${currentThreshold}`).then(r => r.json()),
                fetch(`${baseUrl}/turnover-rate`).then(r => r.json())
            ]);

            setData({
                totalAvailable: availableRes.totalAvailableProducts || 0,
                lowStock: Array.isArray(lowStockRes) ? lowStockRes : [],
                turnoverList: Array.isArray(turnoverRes) ? turnoverRes : []
            });
        } catch (error) {
            console.error("Inventory API Error:", error);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => { fetchData(threshold); }, []);

    if (loading) return <div className="p-20 text-center font-bold" dir="rtl" style={{fontFamily: 'Tahoma'}}>در حال استعلام موجودی انبار...</div>;

    return (
        <Layout>
            <div dir="rtl" style={{fontFamily: 'Tahoma'}}>
                {/* Header */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">داشبورد مدیریت انبار</h1>
                        <p className="text-slate-500 mt-1">مانیتورینگ {formatPersian(data.totalAvailable)} گروه کالایی فعال</p>
                    </div>
                    <div className="flex gap-3 bg-white p-2 rounded-xl border shadow-sm">
                        <span className="text-sm font-bold text-gray-500 px-2">آستانه هشدار:</span>
                        <select 
                            value={threshold} 
                            onChange={(e) => { setThreshold(e.target.value); fetchData(e.target.value); }}
                            className="bg-transparent font-bold text-indigo-600 outline-none cursor-pointer"
                        >
                            <option value="5">۵ عدد (بحرانی)</option>
                            <option value="10">۱۰ عدد (هشدار)</option>
                            <option value="20">۲۰ عدد (احتیاط)</option>
                        </select>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="card bg-white p-6 rounded-2xl border-b-4 border-blue-500 shadow-sm">
                        <p className="text-gray-500 text-sm font-bold">موجودی کل انبار</p>
                        <h2 className="text-3xl font-black mt-2 text-blue-600">{formatPersian(data.totalAvailable)} <span className="text-sm font-normal text-gray-400">قلم</span></h2>
                    </div>
                    <div className="card bg-white p-6 rounded-2xl border-b-4 border-orange-500 shadow-sm">
                        <p className="text-gray-500 text-sm font-bold">کالاهای رو به اتمام</p>
                        <h2 className="text-3xl font-black mt-2 text-orange-600">{formatPersian(data.lowStock.length)} <span className="text-sm font-normal text-gray-400">مورد</span></h2>
                    </div>
                    <div className="card bg-white p-6 rounded-2xl border-b-4 border-red-500 shadow-sm">
                        <p className="text-gray-500 text-sm font-bold">موجودی صفر (Out of Stock)</p>
                        <h2 className="text-3xl font-black mt-2 text-red-600">{formatPersian(data.turnoverList.filter(x => x.currentStock === 0).length)} <span className="text-sm font-normal text-gray-400">مورد</span></h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* بخش کالاهای بحرانی */}
                    <div className="lg:col-span-1 card bg-white p-6 rounded-2xl border shadow-sm h-fit">
                        <h3 className="text-lg font-black mb-4 flex items-center gap-2 text-red-600">
                            <span className="icon-triangle-alert"></span> وضعیت بحرانی
                        </h3>
                        <div className="space-y-4">
                            {data.lowStock.map((item, i) => (
                                <div key={i} className="p-4 bg-red-50 rounded-xl border border-red-100">
                                    <div className="flex justify-between font-bold text-red-800">
                                        <span>{item.productName}</span>
                                        <span>{formatPersian(item.currentStock)}</span>
                                    </div>
                                    <div className="mt-2 text-[10px] bg-red-600 text-white w-fit px-2 py-0.5 rounded-full font-black animate-pulse">
                                        {item.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* جدول گردش کالا */}
                    <div className="lg:col-span-2 card bg-white p-6 rounded-2xl border shadow-sm">
                        <h3 className="text-lg font-black mb-6 text-slate-800">تحلیل سرعت گردش کالا (Inventory Turnover)</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-right border-collapse">
                                <thead>
                                    <tr className="text-slate-400 text-xs uppercase border-b border-slate-50">
                                        <th className="pb-4 font-bold">محصول</th>
                                        <th className="pb-4 text-center font-bold">موجودی</th>
                                        <th className="pb-4 text-center font-bold">فروش کل</th>
                                        <th className="pb-4 text-center font-bold">نرخ گردش</th>
                                        <th className="pb-4 text-left font-bold">پایداری (روز)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.turnoverList.map((item, i) => (
                                        <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                                            <td className="py-4 font-bold text-slate-700 text-sm">{item.productName}</td>
                                            <td className="py-4 text-center font-bold text-slate-600">{formatPersian(item.currentStock)}</td>
                                            <td className="py-4 text-center font-bold text-indigo-600">{formatPersian(item.totalSold)}</td>
                                            <td className="py-4 text-center">
                                                <div className="flex flex-col items-center">
                                                    <span className="text-xs font-black text-slate-800">{formatPersian(item.turnoverRate)}</span>
                                                    <div className="w-12 bg-slate-100 h-1 mt-1 rounded-full overflow-hidden">
                                                        <div 
                                                            className={`h-full ${item.turnoverRate > 0.5 ? 'bg-green-500' : 'bg-orange-400'}`} 
                                                            style={{ width: `${Math.min(item.turnoverRate * 100, 100)}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 text-left font-mono text-xs text-slate-400">
                                                {item.daysToSellOut === 999 ? 'نامحدود' : formatPersian(item.daysToSellOut)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<InventoryApp />);
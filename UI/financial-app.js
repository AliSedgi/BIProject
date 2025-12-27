function FinancialApp() {
    const [loading, setLoading] = React.useState(true);
    const [dateRange, setDateRange] = React.useState({ start: '2024-01-01', end: '2024-12-29' });
    const [showDatePicker, setShowDatePicker] = React.useState(false);
    const [data, setData] = React.useState({
        summary: {},
        profit: 0,
        transactions: []
    });

    const formatPersian = (num) => {
        if (num === undefined || num === null) return '۰';
        return new Intl.NumberFormat('fa-IR').format(num);
    };

    const fetchData = async (start, end) => {
        setLoading(true);
        try {
            const baseUrl = "https://localhost:44382/api/v1/Financial";
            const query = `?startDate=${start}&endDate=${end}`;
            
            const [summary, profit, trans] = await Promise.all([
                fetch(`${baseUrl}/summary${query}`).then(r => r.json()),
                fetch(`${baseUrl}/profit${query}`).then(r => r.json()),
                fetch(`${baseUrl}/transactions${query}`).then(r => r.json())
            ]);

            setData({
                summary: summary,
                profit: profit.totalProfit,
                transactions: Array.isArray(trans) ? trans : []
            });
        } catch (error) {
            console.error("Financial API Error:", error);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => { fetchData(dateRange.start, dateRange.end); }, []);

    if (loading) return <div className="p-20 text-center font-bold" dir="rtl" style={{fontFamily: 'Tahoma'}}>در حال محاسبات مالی...</div>;

    return (
        <Layout>
            <div dir="rtl" style={{fontFamily: 'Tahoma'}}>
                {/* Header */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">داشبورد جامع مالی</h1>
                        <p className="text-slate-500 mt-1">تحلیل سود و تراکنش‌های بازه {dateRange.start} تا {dateRange.end}</p>
                    </div>
                    <div className="relative">
                        <button onClick={() => setShowDatePicker(!showDatePicker)} className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold shadow-sm">
                            <span className="icon-calendar text-emerald-600"></span>
                            <span>تغییر بازه زمانی</span>
                        </button>
                        {showDatePicker && (
                            <div className="absolute top-full left-0 mt-2 bg-white border rounded-2xl shadow-2xl p-4 z-50 w-64">
                                <input type="date" value={dateRange.start} onChange={e => setDateRange({...dateRange, start: e.target.value})} className="w-full mb-2 p-2 border rounded-lg" />
                                <input type="date" value={dateRange.end} onChange={e => setDateRange({...dateRange, end: e.target.value})} className="w-full mb-4 p-2 border rounded-lg" />
                                <button onClick={() => { setShowDatePicker(false); fetchData(dateRange.start, dateRange.end); }} className="w-full bg-emerald-600 text-white py-2 rounded-lg font-bold">بروزرسانی</button>
                            </div>
                        )}
                    </div>
                </div>

                {/* KPI Cards بر اساس دیتای ارسالی شما */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <KPICard title="درآمد کل" value={data.summary.totalIncome} isCurrency={true} icon="icon-trending-up" color="primary" suffix=" ریال" />
                    <KPICard title="سود ناخالص" value={data.profit} isCurrency={true} icon="icon-zap" color="success" suffix=" ریال" />
                    <KPICard title="هزینه‌های عملیاتی" value={data.summary.totalExpenses} isCurrency={true} icon="icon-trending-down" color="danger" suffix=" ریال" />
                    <KPICard title="جریان نقدینگی" value={data.summary.netCashFlow} isCurrency={true} icon="icon-activity" color="info" suffix=" ریال" />
                </div>

                {/* Transactions Table */}
                <div className="card bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-black text-slate-800 mb-6">ریز تراکنش‌های مالی</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-right">
                            <thead>
                                <tr className="text-slate-400 text-xs border-b border-slate-50">
                                    <th className="pb-4 font-bold">شرح تراکنش</th>
                                    <th className="pb-4 text-center font-bold">نوع</th>
                                    <th className="pb-4 text-center font-bold">تاریخ ایجاد</th>
                                    <th className="pb-4 text-left font-bold">مبلغ (ریال)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.transactions.map((t) => (
                                    <tr key={t.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                                        <td className="py-4 font-bold text-slate-700 text-sm">{t.description}</td>
                                        <td className="py-4 text-center">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black ${t.type === 'Income' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                                {t.type === 'Income' ? 'ورودی' : 'خروجی'}
                                            </span>
                                        </td>
                                        <td className="py-4 text-center text-[10px] text-slate-400 font-mono" dir="ltr">
                                            {new Date(t.createdAt).toLocaleDateString('fa-IR')}
                                        </td>
                                        <td className={`py-4 text-left font-black ${t.type === 'Income' ? 'text-emerald-600' : 'text-red-600'}`}>
                                            {t.type === 'Income' ? '＋' : '－'}{formatPersian(t.amount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<FinancialApp />);
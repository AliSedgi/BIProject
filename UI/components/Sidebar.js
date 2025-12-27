function Sidebar() {
    const currentPath = window.location.pathname;
    const isPage = (page) => {
        if (page === 'dashboard' && (currentPath.endsWith('index.html') || currentPath === '/')) return true;
        return currentPath.includes(page);
    };

    const menuItems = [
        { name: 'پیشخوان (داشبورد)', path: 'index.html', icon: 'icon-layout-dashboard', id: 'dashboard' },
        { name: 'تحلیل فروش', path: 'sales.html', icon: 'icon-trending-up', id: 'sales' },
        { name: 'مدیریت محصولات', path: 'products.html', icon: 'icon-package', id: 'products' },
        { name: 'امور مشتریان', path: 'customers.html', icon: 'icon-users', id: 'customers' },
        { name: 'مدیریت انبار', path: 'inventory.html', icon: 'icon-clipboard-list', id: 'inventory' },
        { name: 'امور مالی', path: 'financial.html', icon: 'icon-wallet', id: 'financial' },
        { name: 'گزارشات جامع', path: 'reports.html', icon: 'icon-file-text', id: 'reports' },
    ];

    return (
        <aside 
            className="w-[var(--sidebar-width)] bg-white border-l border-[var(--border)] h-screen fixed right-0 top-0 overflow-y-auto hidden lg:block z-30"
            dir="rtl"
            style={{ fontFamily: 'Tahoma, sans-serif' }}
        >
            {/* Logo Section */}
            <div className="p-6 border-b border-[var(--border)]">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[var(--primary)] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                        <span className="icon-chart-bar text-white text-xl"></span>
                    </div>
                    <h1 className="text-xl font-black text-slate-800 tracking-tight">پنل هوشمندی</h1>
                </div>
            </div>
            
            {/* Navigation Menu */}
            <nav className="p-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-4">منوی اصلی</p>
                <div className="space-y-1">
                    {menuItems.map((item) => (
                        <a 
                            key={item.id}
                            href={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                                isPage(item.id) 
                                ? 'bg-indigo-50 text-indigo-700 active' 
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                            }`}
                        >
                            <span className={`${item.icon} text-lg`}></span>
                            <span>{item.name}</span>
                        </a>
                    ))}
                </div>
            </nav>

            {/* User Profile Section */}
            <div className="p-4 mt-auto absolute bottom-0 w-full border-t border-[var(--border)] bg-slate-50/50">
                <div className="flex items-center gap-3 px-2 py-2">
                    <div className="w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden bg-indigo-100">
                        <img src="https://ui-avatars.com/api/?name=Admin&background=4f46e5&color=fff" alt="User" />
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-black text-slate-700 truncate">مدیر سیستم</p>
                        <p className="text-[10px] text-slate-400 truncate">خوش آمدید</p>
                    </div>
                    <button className="mr-auto text-slate-400 hover:text-red-500 transition-colors">
                        <span className="icon-log-out text-lg"></span>
                    </button>
                </div>
            </div>
        </aside>
    );
}
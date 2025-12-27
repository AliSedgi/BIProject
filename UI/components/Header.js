function Header({ toggleSidebar }) {
    return (
        <header 
            className="h-16 bg-white border-b border-[var(--border)] flex items-center justify-between px-6 sticky top-0 z-20"
            dir="rtl"
            style={{ fontFamily: 'Tahoma, sans-serif' }}
        >
            {/* سمت راست: دکمه موبایل و جستجو */}
            <div className="flex items-center gap-4">
                <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <span className="icon-menu text-xl"></span>
                </button>
                
                <div className="relative hidden md:block w-72">
                    {/* آیکون جستجو در سمت راست اینپوت قرار گرفت */}
                    <span className="icon-search absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"></span>
                    <input 
                        type="text" 
                        placeholder="جستجو در گزارشات و داده‌ها..." 
                        className="w-full pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[var(--primary)] focus:bg-white transition-all"
                    />
                </div>
            </div>

            {/* سمت چپ: اعلانات و تنظیمات */}
            <div className="flex items-center gap-2">
                {/* دکمه تنظیمات */}
                <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-500 hover:text-indigo-600 transition-all group">
                    <span className="icon-settings text-xl"></span>
                </button>

                {/* دکمه اعلانات با نشانگر قرمز */}
                <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-500 hover:text-indigo-600 transition-all relative">
                    <span className="icon-bell text-xl"></span>
                    {/* نقطه قرمز اعلان - موقعیت آن برای RTL تنظیم شد */}
                    <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="h-6 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>

                {/* نمایش تاریخ امروز (اختیاری برای زیبایی بیشتر) */}
                <div className="hidden lg:block text-[10px] font-bold text-slate-400">
                    امروز: {new Date().toLocaleDateString('fa-IR')}
                </div>
            </div>
        </header>
    );
}
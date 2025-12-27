function Layout({ children }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    return (
        <div className="min-h-screen bg-[var(--background)]" dir="rtl" style={{ fontFamily: 'Tahoma, sans-serif' }}>
            {/* سایدبار نسخه دسکتاپ */}
            <Sidebar />
            
            {/* Mobile Sidebar Overlay - برای نمایش در موبایل */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}>
                    {/* انیمیشن ورود سایدبار از راست در موبایل */}
                    <div className="w-[var(--sidebar-width)] bg-white h-full shadow-2xl animate-slide-in-right" onClick={e => e.stopPropagation()}>
                        <Sidebar /> 
                    </div>
                </div>
            )}

            {/* محتوای اصلی - تغییر از ml به mr برای راست‌چین شدن */}
            <div className="lg:mr-[var(--sidebar-width)] flex flex-col min-h-screen transition-all duration-300">
                <Header toggleSidebar={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
                
                <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
                    {children}
                </main>
                
                {/* فوتر فارسی */}
                <footer className="p-6 text-center text-xs text-gray-400 border-t border-gray-100">
                    <p>
                        © ۱۴۰۴ داشبورد هوشمندی کسب‌وکار (BI). تمامی حقوق محفوظ است.
                    </p>
                </footer>
            </div>
        </div>
    );
}
function KPICard({ title, value, subtitle, trend, icon, color = 'primary', isCurrency = false, suffix = '' }) {
    const colorClasses = {
        primary: 'bg-blue-50 text-blue-600',
        success: 'bg-green-50 text-green-600',
        warning: 'bg-yellow-50 text-yellow-600',
        danger: 'bg-red-50 text-red-600',
        info: 'bg-cyan-50 text-cyan-600',
    };

    const formattedValue = isCurrency ? formatCurrency(value) : formatNumber(value) + suffix;

    return (
        <div className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-[var(--text-muted)] text-sm font-medium mb-1">{title}</h3>
                    <div className="text-2xl font-bold text-[var(--text-main)]">{formattedValue}</div>
                </div>
                {icon && (
                    <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
                        <span className={`${icon} text-xl`}></span>
                    </div>
                )}
            </div>
            {trend && (
                <div className="flex items-center text-sm">
                    <span 
                        className={`flex items-center font-medium mr-2 ${
                            trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}
                    >
                        {trend.direction === 'up' ? (
                            <span className="icon-arrow-up text-xs mr-1"></span>
                        ) : (
                            <span className="icon-arrow-down text-xs mr-1"></span>
                        )}
                        {trend.value}%
                    </span>
                    <span className="text-[var(--text-muted)]">vs last period</span>
                </div>
            )}
            {subtitle && <p className="text-sm text-[var(--text-muted)] mt-2">{subtitle}</p>}
        </div>
    );
}
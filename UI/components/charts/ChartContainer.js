function ChartContainer({ title, type, data, options, height = 300 }) {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
        if (!chartRef.current) return;

        // حذف نمونه قبلی برای جلوگیری از تداخل حافظه
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const ctx = chartRef.current.getContext('2d');
        const ChartConstructor = window.ChartJS || window.Chart;

        // تنظیمات پیش‌فرض فارسی و راست‌چین
        const defaultOptions = {
            responsive: true,
            maintainAspectRatio: false,
            // برای هماهنگی با زبان فارسی، جهت‌گیری را راست‌چین می‌کنیم
            rtl: true, 
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        boxWidth: 8,
                        font: {
                            family: 'Tahoma',
                            size: 11
                        }
                    }
                },
                tooltip: {
                    rtl: true,
                    bodyFont: { family: 'Tahoma' },
                    titleFont: { family: 'Tahoma' }
                }
            },
            ...options
        };

        // تنظیمات محورها برای نمودارهای خطی و میله‌ای
        if (type === 'bar' || type === 'line') {
            defaultOptions.scales = {
                y: {
                    beginAtZero: true,
                    position: 'right', // انتقال محور Y به سمت راست برای پنل فارسی
                    grid: { color: '#f3f4f6' },
                    ticks: {
                        font: { family: 'Tahoma', size: 10 }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        font: { family: 'Tahoma', size: 10 }
                    }
                }
            };
        }

        chartInstance.current = new ChartConstructor(ctx, {
            type: type,
            data: data,
            options: defaultOptions
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [type, data, options]);

    return (
        <div className="card h-full flex flex-col bg-white p-5 rounded-3xl border border-slate-100 shadow-sm" dir="rtl">
            {title && (
                <h3 className="text-md font-black mb-6 text-slate-800 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-indigo-500 rounded-full"></span>
                    {title}
                </h3>
            )}
            <div className="flex-1 relative w-full" style={{ minHeight: `${height}px` }}>
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
}
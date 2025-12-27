function ReportsApp() {
    try {
        const [activeTab, setActiveTab] = React.useState('sales');

        const renderTabContent = () => {
            switch(activeTab) {
                case 'sales':
                    return (
                        <div className="space-y-6 animate-fade-in">
                            <h3 className="text-xl font-bold">Sales Report</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <ChartContainer title="Sales Trends" type="line" data={MockData.salesTrendData} height={300} />
                                <ChartContainer title="Top Products" type="bar" data={MockData.topProducts} height={300} />
                            </div>
                        </div>
                    );
                case 'customers':
                     return (
                        <div className="space-y-6 animate-fade-in">
                            <h3 className="text-xl font-bold">Customer Report</h3>
                             <ChartContainer title="Customer Growth" type="line" data={MockData.customerGrowthChart} height={300} />
                        </div>
                    );
                case 'financial':
                     return (
                        <div className="space-y-6 animate-fade-in">
                            <h3 className="text-xl font-bold">Financial Report</h3>
                            <ChartContainer title="Cash Flow" type="line" data={MockData.financialChart} height={300} />
                        </div>
                    );
                default:
                    return <div className="p-4 text-gray-500">Select a tab to view details.</div>;
            }
        };

        return (
            <Layout>
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-[var(--text-main)]">Comprehensive Report</h1>
                        <p className="text-[var(--text-muted)] mt-1">Exportable reports for all business areas.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="btn bg-white border border-gray-300 hover:bg-gray-50 text-gray-700">
                            <span className="icon-file-text"></span> PDF
                        </button>
                        <button className="btn bg-white border border-gray-300 hover:bg-gray-50 text-gray-700">
                            <span className="icon-table"></span> Excel
                        </button>
                    </div>
                </div>

                {/* Executive Summary */}
                <div className="card mb-6 bg-gradient-to-r from-blue-50 to-white">
                    <h2 className="text-lg font-bold mb-4">Executive Summary</h2>
                    <div className="flex flex-wrap gap-8">
                        <div>
                            <p className="text-sm text-gray-500">Total Sales</p>
                            <p className="text-xl font-bold text-blue-600">750M T</p>
                        </div>
                         <div>
                            <p className="text-sm text-gray-500">Net Profit</p>
                            <p className="text-xl font-bold text-green-600">450M T</p>
                        </div>
                         <div>
                            <p className="text-sm text-gray-500">Total Customers</p>
                            <p className="text-xl font-bold text-indigo-600">20</p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="mb-6 border-b border-gray-200">
                    <div className="flex space-x-4">
                        {['sales', 'customers', 'financial'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-2 px-4 border-b-2 font-medium capitalize transition-colors ${
                                    activeTab === tab 
                                    ? 'border-[var(--primary)] text-[var(--primary)]' 
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="min-h-[400px]">
                    {renderTabContent()}
                </div>
            </Layout>
        );
    } catch (error) {
        console.error('Reports component error:', error);
        return <div className="p-6 text-red-500">Error: {error.message}</div>;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ReportsApp />);
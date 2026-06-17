const MOCK_INDICES = [
  { name: 'KOSPI', value: '2,687.45', change: '+12.34', changePercent: '+0.46', up: true },
  { name: 'KOSDAQ', value: '872.31', change: '-3.21', changePercent: '-0.37', up: false },
  { name: 'S&P 500', value: '5,432.10', change: '+28.56', changePercent: '+0.53', up: true },
  { name: 'NASDAQ', value: '17,123.45', change: '+95.12', changePercent: '+0.56', up: true },
  { name: 'USD/KRW', value: '1,378.50', change: '-2.30', changePercent: '-0.17', up: false },
];

export default function MarketIndex() {
  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">주요 시장 지수</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {MOCK_INDICES.map((index) => (
          <div key={index.name} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{index.name}</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{index.value}</p>
            <p className={`text-sm font-medium ${index.up ? 'text-red-500' : 'text-blue-500'}`}>
              {index.change} ({index.changePercent}%)
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

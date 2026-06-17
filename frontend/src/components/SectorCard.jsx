const SECTOR_ICONS = {
  '반도체': '🔬',
  '2차전지': '🔋',
  '바이오': '🧬',
  '자동차': '🚗',
  '금융': '🏦',
  '엔터': '🎬',
  'IT': '💻',
  '화학': '⚗️',
};

export default function SectorCard({ sector }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md hover:border-primary-200 dark:hover:border-primary-700 transition-all cursor-pointer">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{SECTOR_ICONS[sector.name] || '📊'}</span>
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{sector.name}</h3>
          <p className={`text-sm font-medium ${sector.changePercent >= 0 ? 'text-red-500' : 'text-blue-500'}`}>
            {sector.changePercent >= 0 ? '+' : ''}{sector.changePercent}%
          </p>
        </div>
      </div>
      <div className="space-y-1.5">
        {sector.topStocks.map((stock) => (
          <div key={stock.name} className="flex items-center justify-between text-xs">
            <span className="text-gray-600 dark:text-gray-400">{stock.name}</span>
            <span className={stock.change >= 0 ? 'text-red-500' : 'text-blue-500'}>
              {stock.change >= 0 ? '+' : ''}{stock.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

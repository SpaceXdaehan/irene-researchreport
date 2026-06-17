import MarketIndex from '../components/MarketIndex';
import SectorCard from '../components/SectorCard';

const MOCK_SECTORS = [
  {
    name: '반도체',
    changePercent: 1.23,
    topStocks: [
      { name: '삼성전자', change: 0.46 },
      { name: 'SK하이닉스', change: 2.15 },
      { name: '한미반도체', change: 3.42 },
    ],
  },
  {
    name: '2차전지',
    changePercent: -0.87,
    topStocks: [
      { name: 'LG에너지솔루션', change: -1.12 },
      { name: '삼성SDI', change: -0.53 },
      { name: '에코프로비엠', change: 0.34 },
    ],
  },
  {
    name: '바이오',
    changePercent: 0.65,
    topStocks: [
      { name: '삼성바이오로직스', change: 1.02 },
      { name: '셀트리온', change: 0.28 },
      { name: '알테오젠', change: 2.56 },
    ],
  },
  {
    name: '자동차',
    changePercent: 0.42,
    topStocks: [
      { name: '현대자동차', change: 0.67 },
      { name: '기아', change: 0.31 },
      { name: '현대모비스', change: -0.12 },
    ],
  },
  {
    name: '금융',
    changePercent: -0.15,
    topStocks: [
      { name: 'KB금융', change: 0.23 },
      { name: '신한지주', change: -0.45 },
      { name: '하나금융지주', change: -0.21 },
    ],
  },
  {
    name: 'IT',
    changePercent: 1.05,
    topStocks: [
      { name: 'NAVER', change: 1.34 },
      { name: '카카오', change: 0.56 },
      { name: '크래프톤', change: 1.89 },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <MarketIndex />

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">섹터별 동향</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium">
            전체보기 &rarr;
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_SECTORS.map((sector) => (
            <SectorCard key={sector.name} sector={sector} />
          ))}
        </div>
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">오늘의 주요 뉴스</h2>
        <div className="space-y-3">
          {[
            { title: '한국은행, 기준금리 동결..."하반기 경기 회복 흐름 유지"', time: '09:30', source: '연합뉴스' },
            { title: 'SK하이닉스, HBM4 조기 양산 검토..."AI 수요 폭발적"', time: '10:15', source: '한국경제' },
            { title: '미 연준 FOMC 의사록 공개..."추가 금리 인하 여지 열어둬"', time: '08:00', source: '매일경제' },
            { title: '삼성전자, 파운드리 2nm GAA 수율 70% 돌파', time: '11:20', source: '전자신문' },
            { title: '국내 ETF 시장 100조원 돌파...AI·반도체 테마 ETF 인기', time: '10:45', source: '조선비즈' },
          ].map((news, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700 px-2 rounded cursor-pointer transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0">{news.time}</span>
                <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{news.title}</p>
              </div>
              <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0 ml-3">{news.source}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

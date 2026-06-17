import MarketIndex from '../components/MarketIndex';
import ReportCard from '../components/ReportCard';
import SectorCard from '../components/SectorCard';

const MOCK_REPORTS = [
  {
    id: 1,
    title: 'AI 반도체 수요 확대에 따른 실적 전망 상향',
    stockName: '삼성전자',
    stockCode: '005930',
    opinion: '매수',
    summary: 'HBM3E 양산 본격화와 AI 서버용 메모리 수요 급증으로 2026년 하반기 실적 대폭 개선 전망. 메모리 업사이클과 파운드리 수주 회복이 동시에 진행 중.',
    firm: '미래에셋증권',
    analyst: '김현수',
    targetPrice: '95,000원',
    date: '2026.06.17',
  },
  {
    id: 2,
    title: '북미 전기차 시장 점유율 확대 지속',
    stockName: '현대자동차',
    stockCode: '005380',
    opinion: '매수',
    summary: '아이오닉 시리즈의 북미 시장 판매 호조 지속. 조지아 공장 가동률 상승과 IRA 보조금 수혜로 수익성 개선 기대.',
    firm: '한국투자증권',
    analyst: '이준호',
    targetPrice: '310,000원',
    date: '2026.06.17',
  },
  {
    id: 3,
    title: '신약 파이프라인 가치 재평가 필요',
    stockName: '삼성바이오로직스',
    stockCode: '207940',
    opinion: '비중확대',
    summary: 'CDO 사업부 수주 잔고 사상 최고치 경신. 바이오시밀러 포트폴리오 확대와 글로벌 CDMO 시장 성장의 최대 수혜주.',
    firm: 'NH투자증권',
    analyst: '박지영',
    targetPrice: '1,050,000원',
    date: '2026.06.16',
  },
  {
    id: 4,
    title: '2차전지 소재 사업 턴어라운드 본격화',
    stockName: 'LG화학',
    stockCode: '051910',
    opinion: 'Trading Buy',
    summary: '양극재 사업부 흑자 전환 임박. 전기차 배터리 수요 회복과 원재료 가격 안정화에 따른 마진 개선 기대.',
    firm: '삼성증권',
    analyst: '정민기',
    targetPrice: '420,000원',
    date: '2026.06.16',
  },
  {
    id: 5,
    title: '플랫폼 광고 매출 성장률 재가속',
    stockName: 'NAVER',
    stockCode: '035420',
    opinion: '매수',
    summary: 'AI 기반 검색 광고 고도화로 CPC 단가 상승. 커머스 부문 흑자 기조 안정화와 글로벌 웹툰 플랫폼 성장 지속.',
    firm: 'KB증권',
    analyst: '최서연',
    targetPrice: '280,000원',
    date: '2026.06.15',
  },
  {
    id: 6,
    title: '엔터 IP 글로벌 수익화 모델 진화',
    stockName: 'HYBE',
    stockCode: '352820',
    opinion: '중립',
    summary: '위버스 플랫폼 MAU 증가에도 아티스트 활동 공백으로 단기 실적 부진 예상. 하반기 컴백 라인업이 주가 회복의 관건.',
    firm: '대신증권',
    analyst: '한소희',
    targetPrice: '220,000원',
    date: '2026.06.15',
  },
];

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
          <h2 className="text-lg font-semibold text-gray-900">최신 리서치 리포트</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            전체보기 &rarr;
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_REPORTS.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">섹터별 동향</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            전체보기 &rarr;
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_SECTORS.map((sector) => (
            <SectorCard key={sector.name} sector={sector} />
          ))}
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">오늘의 주요 뉴스</h2>
        <div className="space-y-3">
          {[
            { title: '한국은행, 기준금리 동결..."하반기 경기 회복 흐름 유지"', time: '09:30', source: '연합뉴스' },
            { title: 'SK하이닉스, HBM4 조기 양산 검토..."AI 수요 폭발적"', time: '10:15', source: '한국경제' },
            { title: '미 연준 FOMC 의사록 공개..."추가 금리 인하 여지 열어둬"', time: '08:00', source: '매일경제' },
            { title: '삼성전자, 파운드리 2nm GAA 수율 70% 돌파', time: '11:20', source: '전자신문' },
            { title: '국내 ETF 시장 100조원 돌파...AI·반도체 테마 ETF 인기', time: '10:45', source: '조선비즈' },
          ].map((news, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 hover:bg-gray-50 px-2 rounded cursor-pointer transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs text-gray-400 shrink-0">{news.time}</span>
                <p className="text-sm text-gray-700 truncate">{news.title}</p>
              </div>
              <span className="text-xs text-gray-400 shrink-0 ml-3">{news.source}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

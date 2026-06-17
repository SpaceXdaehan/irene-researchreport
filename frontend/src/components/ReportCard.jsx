import { Link } from 'react-router-dom';

const OPINION_COLORS = {
  '매수': 'bg-red-100 text-red-700',
  '매도': 'bg-blue-100 text-blue-700',
  '중립': 'bg-gray-100 text-gray-700',
  '비중확대': 'bg-red-50 text-red-600',
  'Trading Buy': 'bg-orange-100 text-orange-700',
};

export default function ReportCard({ report }) {
  return (
    <Link
      to={`/reports/${report.id}`}
      className="block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md hover:border-primary-200 dark:hover:border-primary-700 transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white truncate">{report.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{report.stockName} ({report.stockCode})</p>
        </div>
        {report.opinion && (
          <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium ${OPINION_COLORS[report.opinion] || 'bg-gray-100 text-gray-700'}`}>
            {report.opinion}
          </span>
        )}
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">{report.summary}</p>

      <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-500 dark:text-gray-400">{report.firm}</span>
          <span>{report.analyst}</span>
        </div>
        <div className="flex items-center gap-3">
          {report.targetPrice && (
            <span>목표가 <span className="font-medium text-gray-600 dark:text-gray-300">{report.targetPrice}</span></span>
          )}
          <span>{report.date}</span>
        </div>
      </div>
    </Link>
  );
}

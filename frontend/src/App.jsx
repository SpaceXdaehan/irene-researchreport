import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ReportPage from './pages/ReportPage';
import useThemeStore from './stores/themeStore';

function App() {
  const darkMode = useThemeStore((state) => state.darkMode);

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 ${darkMode ? 'dark' : ''}`}>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reports" element={<ReportPage />} />
      </Routes>
    </div>
  );
}

export default App;

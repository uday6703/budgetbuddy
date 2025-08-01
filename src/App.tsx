import React, { useEffect, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from './redux/hooks';
import { fetchDashboard } from './redux/slices/dashboardSlice';
import Layout from './components/Layout/Layout';
import LoadingSpinner from './components/UI/LoadingSpinner';

// Lazy load pages for code splitting
const Overview = React.lazy(() => import('./pages/Overview'));
const Analytics = React.lazy(() => import('./pages/Analytics'));
const Settings = React.lazy(() => import('./pages/Settings'));

function App() {
  const dispatch = useAppDispatch();
  const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);

  useEffect(() => {
    // Initialize theme on app load
    document.documentElement.classList.toggle('dark', isDarkMode);
    
    // Fetch initial dashboard data
    dispatch(fetchDashboard());

    // Set up data refresh every 30 seconds for demo purposes
    const interval = setInterval(() => {
      dispatch(fetchDashboard());
    }, 30000);

    return () => clearInterval(interval);
  }, [dispatch, isDarkMode]);

  return (
    <div className="App min-h-screen bg-gray-50 dark:bg-dark-900 transition-colors">
      <Layout>
        <Suspense fallback={
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner size="lg" />
          </div>
        }>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Suspense>
      </Layout>
    </div>
  );
}

export default App;

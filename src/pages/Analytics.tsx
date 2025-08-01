import React from 'react';
import { useAppSelector } from '../redux/hooks';
import LineChart from '../components/Charts/LineChart';
import BarChart from '../components/Charts/BarChart';
import PieChart from '../components/Charts/PieChart';
import Card from '../components/UI/Card';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Analytics: React.FC = () => {
  const { data, loading, error } = useAppSelector((state) => state.dashboard);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">{error}</p>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Detailed insights and analytics for your business performance.
        </p>
      </div>

      {/* Detailed Charts */}
      <div className="grid grid-cols-1 gap-6">
        {/* User Activity Trend */}
        <Card>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                User Activity Trend
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Monthly user engagement over the past year
              </p>
            </div>
          </div>
          <div className="h-80">
            <LineChart 
              data={data.userActivity} 
              title="Active Users" 
              color="#3B82F6"
            />
          </div>
        </Card>

        {/* Sales Performance */}
        <Card>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Sales Performance
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Daily sales performance for the current week
              </p>
            </div>
          </div>
          <div className="h-80">
            <BarChart 
              data={data.salesData} 
              title="Sales Volume" 
              color="#10B981"
            />
          </div>
        </Card>

        {/* Demographics Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              User Demographics
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Distribution of users across different platforms
            </p>
            <div className="h-80">
              <PieChart 
                data={data.demographics} 
                title="Platform Usage"
              />
            </div>
          </Card>

          {/* Additional Metrics */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Key Metrics
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">3.2%</p>
                </div>
                <div className="text-green-500">
                  +0.4%
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Session Duration</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">4m 32s</p>
                </div>
                <div className="text-green-500">
                  +12s
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Bounce Rate</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">42.1%</p>
                </div>
                <div className="text-red-500">
                  +2.1%
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Customer Satisfaction</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">4.7/5</p>
                </div>
                <div className="text-green-500">
                  +0.2
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

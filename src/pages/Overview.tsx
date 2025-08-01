import React, { useEffect } from 'react';
import { 
  FiUsers, 
  FiDollarSign, 
  FiTrendingUp, 
  FiShoppingCart 
} from 'react-icons/fi';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { fetchDashboard } from '../redux/slices/dashboardSlice';
import StatCard from '../components/Dashboard/StatCard';
import LineChart from '../components/Charts/LineChart';
import BarChart from '../components/Charts/BarChart';
import PieChart from '../components/Charts/PieChart';
import ActivityFeed from '../components/Dashboard/ActivityFeed';
import Card from '../components/UI/Card';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Overview: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    if (!data) {
      dispatch(fetchDashboard());
    }
  }, [dispatch, data]);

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
        <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
        <button
          onClick={() => dispatch(fetchDashboard())}
          className="btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={() => dispatch(fetchDashboard())}
            className="btn-secondary text-sm"
          >
            Refresh Data
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={data.stats.totalUsers}
          change={data.stats.growth}
          icon={<FiUsers size={24} />}
          color="text-blue-600"
        />
        <StatCard
          title="Total Sales"
          value={data.stats.totalSales}
          change={data.stats.growth - 2}
          icon={<FiShoppingCart size={24} />}
          color="text-green-600"
        />
        <StatCard
          title="Revenue"
          value={`$${(data.stats.revenue / 1000).toFixed(1)}k`}
          change={data.stats.growth + 1}
          icon={<FiDollarSign size={24} />}
          color="text-yellow-600"
        />
        <StatCard
          title="Growth Rate"
          value={`${data.stats.growth}%`}
          change={data.stats.growth}
          icon={<FiTrendingUp size={24} />}
          color="text-purple-600"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Activity Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            User Activity
          </h3>
          <LineChart 
            data={data.userActivity} 
            title="User Activity" 
            color="#3B82F6"
          />
        </Card>

        {/* Sales Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Sales Data
          </h3>
          <BarChart 
            data={data.salesData} 
            title="Sales" 
            color="#10B981"
          />
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Demographics Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            User Demographics
          </h3>
          <PieChart 
            data={data.demographics} 
            title="Demographics"
          />
        </Card>

        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <ActivityFeed activities={data.recentActivity} />
        </div>
      </div>
    </div>
  );
};

export default Overview;

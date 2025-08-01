import axios from 'axios';
import { DashboardData } from '../redux/slices/dashboardSlice';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

// Mock data generator
const generateMockData = (): DashboardData => {
  const currentDate = new Date();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  // Generate user activity data for the last 12 months
  const userActivityLabels = [];
  const userActivityData = [];
  for (let i = 11; i >= 0; i--) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
    userActivityLabels.push(monthNames[date.getMonth()]);
    userActivityData.push(Math.floor(Math.random() * 5000) + 1000);
  }

  // Generate sales data for the last 7 days
  const salesLabels = [];
  const salesData = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    salesLabels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
    salesData.push(Math.floor(Math.random() * 10000) + 2000);
  }

  // Generate recent activity
  const activities = [
    'logged in', 'updated profile', 'created a new project', 'deleted a file',
    'shared a document', 'posted a comment', 'uploaded an image', 'invited a user'
  ];
  
  const users = ['Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown', 'Eva Davis'];
  
  const recentActivity = Array.from({ length: 10 }, (_, i) => ({
    id: `activity-${i}`,
    user: users[Math.floor(Math.random() * users.length)],
    action: activities[Math.floor(Math.random() * activities.length)],
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(), // Last 7 days
  }));

  return {
    userActivity: {
      labels: userActivityLabels,
      data: userActivityData,
    },
    salesData: {
      labels: salesLabels,
      data: salesData,
    },
    demographics: {
      labels: ['Desktop', 'Mobile', 'Tablet'],
      data: [65, 25, 10],
      colors: ['#3B82F6', '#10B981', '#F59E0B'],
    },
    recentActivity: recentActivity.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    ),
    stats: {
      totalUsers: Math.floor(Math.random() * 10000) + 50000,
      totalSales: Math.floor(Math.random() * 1000) + 5000,
      revenue: Math.floor(Math.random() * 100000) + 250000,
      growth: Math.floor(Math.random() * 20) + 5,
    },
  };
};

export const fetchDashboardData = async (): Promise<DashboardData> => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return mock data for demo purposes
    return generateMockData();
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw new Error('Failed to fetch dashboard data');
  }
};

export const fetchUsers = async () => {
  try {
    const response = await api.get('/users');
    return response.data.slice(0, 10); // Get first 10 users
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const updateUserPreferences = async (preferences: any) => {
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, preferences };
  } catch (error) {
    console.error('Error updating preferences:', error);
    throw error;
  }
};

export default api;

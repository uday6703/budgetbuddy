import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchDashboardData } from '../../services/api';

export interface ChartData {
  labels: string[];
  data: number[];
}

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  avatar?: string;
}

export interface DashboardData {
  userActivity: ChartData;
  salesData: ChartData;
  demographics: {
    labels: string[];
    data: number[];
    colors: string[];
  };
  recentActivity: ActivityItem[];
  stats: {
    totalUsers: number;
    totalSales: number;
    revenue: number;
    growth: number;
  };
}

interface DashboardState {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

const initialState: DashboardState = {
  data: null,
  loading: false,
  error: null,
  lastUpdated: null,
};

// Async thunk for fetching dashboard data
export const fetchDashboard = createAsyncThunk(
  'dashboard/fetchDashboard',
  async () => {
    const response = await fetchDashboardData();
    return response;
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    updateActivityData: (state, action: PayloadAction<ChartData>) => {
      if (state.data) {
        state.data.userActivity = action.payload;
        state.lastUpdated = new Date().toISOString();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch dashboard data';
      });
  },
});

export const { clearError, updateActivityData } = dashboardSlice.actions;
export default dashboardSlice.reducer;

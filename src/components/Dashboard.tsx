import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { attendanceService, userService } from '../services/api';
import { AttendanceRecord, AttendanceStats, User, AttendanceFilters } from '../types';
import AttendanceTable from './AttendanceTable';
import AttendanceFiltersComponent from './AttendanceFilters';
import TirednessChart from './TirednessChart';
import StatsCards from './StatsCards';
import { Calendar, Users, TrendingUp, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { isManager } = useAuth();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [stats, setStats] = useState<AttendanceStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0,
    has_next: false,
    has_prev: false
  });

  const [filters, setFilters] = useState<AttendanceFilters>({
    page: 1,
    per_page: 10
  });

  const loadRecords = async () => {
    try {
      setLoading(true);
      const response = await attendanceService.getRecords(filters);
      setRecords(response.records);
      setPagination(response.pagination);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load attendance records');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const statsData = await attendanceService.getStats(filters.start_date, filters.end_date);
      setStats(statsData);
    } catch (err: any) {
      console.error('Failed to load stats:', err);
    }
  };

  const loadUsers = async () => {
    if (!isManager) return;
    
    try {
      const usersData = await userService.getUsers();
      setUsers(usersData);
    } catch (err: any) {
      console.error('Failed to load users:', err);
    }
  };

  useEffect(() => {
    loadRecords();
    loadStats();
    loadUsers();
  }, [filters, isManager]);

  const handleFiltersChange = (newFilters: AttendanceFilters) => {
    setFilters({ ...newFilters, page: 1 });
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };

  if (loading && records.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900">Attendance Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor employee attendance and tiredness levels
        </p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <StatsCards stats={stats} />
      )}

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <AttendanceFiltersComponent
          filters={filters}
          users={users}
          onFiltersChange={handleFiltersChange}
          isManager={isManager}
        />
      </div>

      {/* Tiredness Chart */}
      {stats && stats.daily_stats.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Daily Tiredness Trends</h2>
          </div>
          <TirednessChart data={stats.daily_stats} />
        </div>
      )}

      {/* Attendance Table */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Attendance Records</h2>
          </div>
        </div>
        
        {error && (
          <div className="px-6 py-4">
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          </div>
        )}

        <AttendanceTable
          records={records}
          loading={loading}
          pagination={pagination}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default Dashboard;

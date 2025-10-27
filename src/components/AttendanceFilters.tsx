import React from 'react';
import { AttendanceFilters, User } from '../types';
import { Calendar, User as UserIcon, Filter, X } from 'lucide-react';

interface AttendanceFiltersComponentProps {
  filters: AttendanceFilters;
  users: User[];
  onFiltersChange: (filters: AttendanceFilters) => void;
  isManager: boolean;
}

const AttendanceFiltersComponent: React.FC<AttendanceFiltersComponentProps> = ({
  filters,
  users,
  onFiltersChange,
  isManager
}) => {
  const handleFilterChange = (key: keyof AttendanceFilters, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      page: 1,
      per_page: 10
    });
  };

  const hasActiveFilters = () => {
    return !!(
      filters.start_date ||
      filters.end_date ||
      filters.min_tiredness !== undefined ||
      filters.max_tiredness !== undefined ||
      (isManager && filters.user_id)
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-indigo-600" />
          <h3 className="text-lg font-medium text-gray-900">Filters</h3>
        </div>
        {hasActiveFilters() && (
          <button
            onClick={clearFilters}
            className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4" />
            <span>Clear filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="date"
              value={filters.start_date || ''}
              onChange={(e) => handleFilterChange('start_date', e.target.value || undefined)}
              className="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="date"
              value={filters.end_date || ''}
              onChange={(e) => handleFilterChange('end_date', e.target.value || undefined)}
              className="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
        </div>

        {/* User Filter (Manager only) */}
        {isManager && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={filters.user_id || ''}
                onChange={(e) => handleFilterChange('user_id', e.target.value ? parseInt(e.target.value) : undefined)}
                className="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option value="">All employees</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.username} {user.is_manager && '(Manager)'}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Records per page */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Records per page
          </label>
          <select
            value={filters.per_page || 10}
            onChange={(e) => handleFilterChange('per_page', parseInt(e.target.value))}
            className="w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>

      {/* Tiredness Range */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Min Tiredness Score
          </label>
          <input
            type="number"
            min="0"
            max="1"
            step="0.1"
            value={filters.min_tiredness || ''}
            onChange={(e) => handleFilterChange('min_tiredness', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="0.0"
            className="w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Max Tiredness Score
          </label>
          <input
            type="number"
            min="0"
            max="1"
            step="0.1"
            value={filters.max_tiredness || ''}
            onChange={(e) => handleFilterChange('max_tiredness', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="1.0"
            className="w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
      </div>

      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleFilterChange('min_tiredness', 0.7)}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 hover:bg-red-200"
        >
          High Tiredness (70%+)
        </button>
        <button
          onClick={() => {
            handleFilterChange('min_tiredness', 0.3);
            handleFilterChange('max_tiredness', 0.7);
          }}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
        >
          Medium Tiredness (30-70%)
        </button>
        <button
          onClick={() => handleFilterChange('max_tiredness', 0.3)}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 hover:bg-green-200"
        >
          Low Tiredness (0-30%)
        </button>
        <button
          onClick={() => {
            const today = new Date().toISOString().split('T')[0];
            handleFilterChange('start_date', today);
            handleFilterChange('end_date', today);
          }}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 hover:bg-blue-200"
        >
          Today
        </button>
      </div>
    </div>
  );
};

export default AttendanceFiltersComponent;

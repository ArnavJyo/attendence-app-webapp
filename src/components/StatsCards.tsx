import React from 'react';
import { AttendanceStats } from '../types';
import { Users, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

interface StatsCardsProps {
  stats: AttendanceStats;
}

const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const getTirednessDistribution = () => {
    const total = stats.total_records;
    if (total === 0) return { low: 0, medium: 0, high: 0 };

    return {
      low: Math.round((stats.tiredness_distribution['low (0-0.3)'] / total) * 100),
      medium: Math.round((stats.tiredness_distribution['medium (0.3-0.7)'] / total) * 100),
      high: Math.round((stats.tiredness_distribution['high (0.7-1.0)'] / total) * 100),
    };
  };

  const distribution = getTirednessDistribution();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Records */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-6 w-6 text-gray-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Records
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.total_records}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Average Tiredness */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-6 w-6 text-gray-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Avg Tiredness
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {Math.round(stats.average_tiredness * 100)}%
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Low Tiredness */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-6 w-6 text-green-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Low Tiredness
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {distribution.low}%
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* High Tiredness */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-6 w-6 text-red-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  High Tiredness
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {distribution.high}%
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;

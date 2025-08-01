import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import Card from '../UI/Card';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  change, 
  icon,
  color = 'text-primary-600'
}) => {
  const isPositive = change ? change > 0 : null;
  
  return (
    <Card hover className="transition-all duration-200">
      <div className="flex items-center">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          {change !== undefined && (
            <div className="mt-2 flex items-center">
              {isPositive ? (
                <FiTrendingUp className="text-green-500 w-4 h-4 mr-1" />
              ) : (
                <FiTrendingDown className="text-red-500 w-4 h-4 mr-1" />
              )}
              <span 
                className={`text-sm font-medium ${
                  isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}
              >
                {Math.abs(change)}%
              </span>
              <span className="text-gray-500 dark:text-gray-400 text-sm ml-1">
                vs last month
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className={`flex-shrink-0 ${color}`}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;

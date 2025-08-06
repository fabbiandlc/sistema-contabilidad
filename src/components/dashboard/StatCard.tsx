import { ReactNode } from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  type?: 'income' | 'expense' | 'neutral';
  icon?: ReactNode;
  className?: string;
}

export default function StatCard({ title, value, type = 'neutral', icon, className = '' }: StatCardProps) {
  const getIcon = () => {
    if (icon) return icon;
    
    switch (type) {
      case 'income':
        return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'expense':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <DollarSign className="w-5 h-5 text-blue-500" />;
    }
  };

  const getValueColor = () => {
    switch (type) {
      case 'income':
        return 'text-green-600 dark:text-green-400';
      case 'expense':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-900 dark:text-white';
    }
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className={`text-2xl font-bold ${getValueColor()}`}>
            {typeof value === 'number' ? `$${value.toLocaleString()}` : value}
          </p>
        </div>
        <div className="flex-shrink-0">
          {getIcon()}
        </div>
      </div>
    </div>
  );
} 
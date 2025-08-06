import { Transaction } from '@/lib/storage';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TransactionListProps {
  transactions: Transaction[];
  title: string;
  type: 'income' | 'expense';
  className?: string;
}

export default function TransactionList({ transactions, title, type, className = '' }: TransactionListProps) {
  const formatAmount = (amount: number) => {
    const formatted = amount.toLocaleString();
    return type === 'income' ? `$${formatted}` : `-$${formatted}`;
  };

  const getAmountColor = () => {
    return type === 'income' 
      ? 'text-green-600 dark:text-green-400' 
      : 'text-red-600 dark:text-red-400';
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {title}
      </h3>
      
      <div className="overflow-y-auto max-h-64">
        {transactions.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            No hay transacciones recientes
          </p>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div 
                key={transaction.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {transaction.description}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {format(new Date(transaction.date), 'dd/MM/yyyy', { locale: es })}
                  </p>
                </div>
                <div className="flex-shrink-0 ml-3">
                  <span className={`text-sm font-semibold ${getAmountColor()}`}>
                    {formatAmount(transaction.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 
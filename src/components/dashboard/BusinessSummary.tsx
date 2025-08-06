import { Business, getBusinessIncome } from '@/lib/storage';

interface BusinessSummaryProps {
  businesses: Business[];
  className?: string;
}

export default function BusinessSummary({ businesses, className = '' }: BusinessSummaryProps) {
  const getBusinessTotal = (businessId: string) => {
    return getBusinessIncome(businessId);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Por Negocio
      </h3>
      
      <div className="space-y-3">
        {businesses.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            No hay negocios registrados
          </p>
        ) : (
          businesses.map((business) => {
            const total = getBusinessTotal(business.id);
            return (
              <div 
                key={business.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: business.color }}
                  />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {business.name}
                  </span>
                </div>
                <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                  ${total.toLocaleString()}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
} 
'use client';

import { useState, useEffect } from 'react';
import { getBusinesses, getBusinessIncome, getBusinessExpenses } from '@/lib/storage';
import { Business } from '@/lib/storage';
import Card from '@/components/ui/Card';

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    setBusinesses(getBusinesses());
  }, []);

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Negocios
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gestiona tus diferentes fuentes de ingresos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.length === 0 ? (
            <div className="col-span-full">
              <Card>
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                  No hay negocios registrados
                </p>
              </Card>
            </div>
          ) : (
            businesses.map((business) => {
              const income = getBusinessIncome(business.id);
              const expenses = getBusinessExpenses(business.id);
              const net = income - expenses;

              return (
                <Card key={business.id} className="hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div 
                        className="w-4 h-4 rounded-full mr-3"
                        style={{ backgroundColor: business.color }}
                      />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {business.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Ingresos:</span>
                      <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                        ${income.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Gastos:</span>
                      <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                        ${expenses.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">Neto:</span>
                      <span className={`text-sm font-bold ${
                        net >= 0 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        ${net.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
} 
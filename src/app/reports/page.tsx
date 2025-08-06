'use client';

import { useState, useEffect } from 'react';
import { getTransactions, getBusinesses, getTotalIncome, getTotalExpenses, getNetIncome } from '@/lib/storage';
import { Transaction, Business } from '@/lib/storage';
import Card from '@/components/ui/Card';
import StatCard from '@/components/dashboard/StatCard';

export default function ReportsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    setTransactions(getTransactions());
    setBusinesses(getBusinesses());
  }, []);

  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();
  const netIncome = getNetIncome();

  const monthlyData = () => {
    const months: { [key: string]: { income: number; expenses: number } } = {};
    
    transactions.forEach(transaction => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!months[monthKey]) {
        months[monthKey] = { income: 0, expenses: 0 };
      }
      
      if (transaction.type === 'income') {
        months[monthKey].income += transaction.amount;
      } else {
        months[monthKey].expenses += transaction.amount;
      }
    });
    
    return Object.entries(months)
      .sort(([a], [b]) => b.localeCompare(a))
      .slice(0, 6);
  };

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Informes
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Análisis detallado de tus finanzas
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Ingresos Totales"
            value={totalIncome}
            type="income"
          />
          <StatCard
            title="Gastos Totales"
            value={totalExpenses}
            type="expense"
          />
          <StatCard
            title="Balance Neto"
            value={netIncome}
            type="neutral"
          />
        </div>

        {/* Monthly Breakdown */}
        <Card title="Desglose Mensual">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Mes
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Ingresos
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Gastos
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Neto
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {monthlyData().map(([month, data]) => {
                  const net = data.income - data.expenses;
                  const monthName = new Date(month + '-01').toLocaleDateString('es-ES', { 
                    year: 'numeric', 
                    month: 'long' 
                  });
                  
                  return (
                    <tr key={month}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {monthName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400">
                        ${data.income.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                        ${data.expenses.toLocaleString()}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${
                        net >= 0 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        ${net.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Business Performance */}
        <Card title="Rendimiento por Negocio">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {businesses.map((business) => {
              const income = transactions
                .filter(t => t.businessId === business.name && t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);
              
              const expenses = transactions
                .filter(t => t.businessId === business.name && t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);
              
              const net = income - expenses;
              
              return (
                <div key={business.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center mb-3">
                    <div 
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: business.color }}
                    />
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {business.name}
                    </h4>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Ingresos:</span>
                      <span className="text-green-600 dark:text-green-400">
                        ${income.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Gastos:</span>
                      <span className="text-red-600 dark:text-red-400">
                        ${expenses.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span className="text-gray-900 dark:text-white">Neto:</span>
                      <span className={net >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                        ${net.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
} 
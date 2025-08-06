'use client';

import { useEffect, useState } from 'react';
import StatCard from '@/components/dashboard/StatCard';
import Chart from '@/components/dashboard/Chart';
import BusinessSummary from '@/components/dashboard/BusinessSummary';
import TransactionList from '@/components/dashboard/TransactionList';
import { 
  getTransactions, 
  getBusinesses, 
  getTotalIncome, 
  getTotalExpenses, 
  getNetIncome,
  getIncomeTransactions,
  getExpenseTransactions,
  addBusiness
} from '@/lib/storage';
import { Transaction, Business } from '@/lib/storage';

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load data from localStorage
    const loadData = () => {
      const storedTransactions = getTransactions();
      const storedBusinesses = getBusinesses();
      
      setTransactions(storedTransactions);
      setBusinesses(storedBusinesses);
      
      // Initialize with sample data if empty
      if (storedTransactions.length === 0) {
        initializeSampleData();
      }
      
      setIsLoading(false);
    };

    loadData();
  }, []);

  const initializeSampleData = () => {
    // Add sample businesses
    const sampleBusinesses: Omit<Business, 'id' | 'createdAt'>[] = [
      { name: 'Consultoría', color: '#10B981' },
      { name: 'Ventas de Productos', color: '#3B82F6' },
      { name: 'Servicios', color: '#F59E0B' },
      { name: 'Inversiones', color: '#8B5CF6' },
    ];

    sampleBusinesses.forEach(business => {
      addBusiness(business);
    });

    // Add sample transactions
    const sampleTransactions = [
      {
        type: 'income' as const,
        amount: 1500,
        description: 'Tarifa de Consultoría',
        date: '2023-10-26',
        businessId: sampleBusinesses[0].name,
      },
      {
        type: 'income' as const,
        amount: 300,
        description: 'Venta de Producto #123',
        date: '2023-10-25',
        businessId: sampleBusinesses[1].name,
      },
      {
        type: 'income' as const,
        amount: 750,
        description: 'Pago de Servicio',
        date: '2023-10-24',
        businessId: sampleBusinesses[2].name,
      },
      {
        type: 'income' as const,
        amount: 200,
        description: 'Dividendo de Inversión',
        date: '2023-10-23',
        businessId: sampleBusinesses[3].name,
      },
      {
        type: 'expense' as const,
        amount: 50,
        description: 'Suministros de Oficina',
        date: '2023-10-26',
      },
      {
        type: 'expense' as const,
        amount: 29.99,
        description: 'Suscripción de Software',
        date: '2023-10-25',
      },
      {
        type: 'expense' as const,
        amount: 500,
        description: 'Campaña de Marketing',
        date: '2023-10-24',
      },
      {
        type: 'expense' as const,
        amount: 120,
        description: 'Gastos de Viaje',
        date: '2023-10-23',
      },
    ];

    // Reload data after adding sample data
    setTimeout(() => {
      setTransactions(getTransactions());
      setBusinesses(getBusinesses());
    }, 100);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500 dark:text-gray-400">Cargando...</div>
      </div>
    );
  }

  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();
  const netIncome = getNetIncome();
  const recentIncomeTransactions = getIncomeTransactions().slice(0, 4);
  const recentExpenseTransactions = getExpenseTransactions().slice(0, 4);

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Ingresos"
            value={totalIncome}
            type="income"
          />
          <StatCard
            title="Gastos"
            value={totalExpenses}
            type="expense"
          />
          <StatCard
            title="Ingreso Neto"
            value={netIncome}
            type="neutral"
          />
        </div>

        {/* Chart and Business Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Chart transactions={transactions} />
          </div>
          <div>
            <BusinessSummary businesses={businesses} />
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TransactionList
            transactions={recentIncomeTransactions}
            title="Ingresos Recientes"
            type="income"
          />
          <TransactionList
            transactions={recentExpenseTransactions}
            title="Gastos Recientes"
            type="expense"
          />
        </div>
      </div>
    </div>
  );
}

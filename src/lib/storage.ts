export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
  businessId?: string;
  createdAt: string;
}

export interface Business {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface FinancialData {
  transactions: Transaction[];
  businesses: Business[];
}

// Storage keys
const STORAGE_KEYS = {
  TRANSACTIONS: 'fintrack_transactions',
  BUSINESSES: 'fintrack_businesses',
} as const;

// Generic storage functions
export const getItems = <T>(key: string): T[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Error getting items from ${key}:`, error);
    return [];
  }
};

export const setItems = <T>(key: string, items: T[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (error) {
    console.error(`Error setting items to ${key}:`, error);
  }
};

export const addItem = <T extends { id: string }>(key: string, item: T): void => {
  const items = getItems<T>(key);
  items.push(item);
  setItems(key, items);
};

export const updateItem = <T extends { id: string }>(key: string, id: string, updates: Partial<T>): void => {
  const items = getItems<T>(key);
  const index = items.findIndex(item => item.id === id);
  
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    setItems(key, items);
  }
};

export const deleteItem = <T extends { id: string }>(key: string, id: string): void => {
  const items = getItems<T>(key);
  const filteredItems = items.filter(item => item.id !== id);
  setItems(key, filteredItems);
};

// Transaction specific functions
export const getTransactions = (): Transaction[] => {
  return getItems<Transaction>(STORAGE_KEYS.TRANSACTIONS);
};

export const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt'>): void => {
  const newTransaction: Transaction = {
    ...transaction,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  addItem(STORAGE_KEYS.TRANSACTIONS, newTransaction);
};

export const updateTransaction = (id: string, updates: Partial<Transaction>): void => {
  updateItem(STORAGE_KEYS.TRANSACTIONS, id, updates);
};

export const deleteTransaction = (id: string): void => {
  deleteItem(STORAGE_KEYS.TRANSACTIONS, id);
};

// Business specific functions
export const getBusinesses = (): Business[] => {
  return getItems<Business>(STORAGE_KEYS.BUSINESSES);
};

export const addBusiness = (business: Omit<Business, 'id' | 'createdAt'>): void => {
  const newBusiness: Business = {
    ...business,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  addItem(STORAGE_KEYS.BUSINESSES, newBusiness);
};

export const updateBusiness = (id: string, updates: Partial<Business>): void => {
  updateItem(STORAGE_KEYS.BUSINESSES, id, updates);
};

export const deleteBusiness = (id: string): void => {
  deleteItem(STORAGE_KEYS.BUSINESSES, id);
};

// Utility functions
export const getIncomeTransactions = (): Transaction[] => {
  return getTransactions().filter(t => t.type === 'income');
};

export const getExpenseTransactions = (): Transaction[] => {
  return getTransactions().filter(t => t.type === 'expense');
};

export const getTotalIncome = (): number => {
  return getIncomeTransactions().reduce((sum, t) => sum + t.amount, 0);
};

export const getTotalExpenses = (): number => {
  return getExpenseTransactions().reduce((sum, t) => sum + t.amount, 0);
};

export const getNetIncome = (): number => {
  return getTotalIncome() - getTotalExpenses();
};

export const getTransactionsByBusiness = (businessId: string): Transaction[] => {
  return getTransactions().filter(t => t.businessId === businessId);
};

export const getBusinessIncome = (businessId: string): number => {
  return getTransactionsByBusiness(businessId)
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getBusinessExpenses = (businessId: string): number => {
  return getTransactionsByBusiness(businessId)
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getRecentTransactions = (limit: number = 10): Transaction[] => {
  return getTransactions()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}; 
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

export function useDashboardData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useDashboardData must be used within a DataProvider');
  return ctx;
}

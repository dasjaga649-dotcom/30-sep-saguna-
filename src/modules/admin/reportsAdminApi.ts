import { api } from '../../api';

export const adminReportsAPI = {
  customers: (params: { storeId?: string; startDate?: string; endDate?: string; searchTerm?: string }) =>
    api.get('/reports/admin/customers', { params }),
  topCustomers: (params: { storeId?: string; limit?: number }) =>
    api.get('/reports/admin/top-customers', { params }),
  history: (params: { storeId?: string; customerPhone?: string; customerEmail?: string; customerName?: string }) =>
    api.get('/reports/admin/customer-history', { params })
};

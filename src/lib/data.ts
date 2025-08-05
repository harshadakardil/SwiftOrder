import type { Order, SalesData } from '@/lib/types';

export const mockOrders: Order[] = [
  {
    orderId: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    customerName: 'Alice Johnson',
    orderAmount: 150.75,
    orderDate: '2023-10-26T10:00:00Z',
    invoiceFileUrl: '/invoices/invoice-1.pdf',
  },
  {
    orderId: 'f0e9d8c7-b6a5-4321-fedc-ba9876543210',
    customerName: 'Bob Williams',
    orderAmount: 299.99,
    orderDate: '2023-10-26T11:30:00Z',
    invoiceFileUrl: '/invoices/invoice-2.pdf',
  },
  {
    orderId: '12345678-90ab-cdef-0123-456789abcdef',
    customerName: 'Charlie Brown',
    orderAmount: 45.5,
    orderDate: '2023-10-25T14:15:00Z',
    invoiceFileUrl: '/invoices/invoice-3.pdf',
  },
  {
    orderId: 'fedcba98-7654-3210-fedc-ba9876543210',
    customerName: 'Diana Prince',
    orderAmount: 89.9,
    orderDate: '2023-10-24T09:05:00Z',
    invoiceFileUrl: '/invoices/invoice-4.pdf',
  },
  {
    orderId: 'abcdef12-3456-7890-abcd-ef1234567890',
    customerName: 'Ethan Hunt',
    orderAmount: 550.0,
    orderDate: '2023-10-23T18:45:00Z',
    invoiceFileUrl: '/invoices/invoice-5.pdf',
  },
];

export const mockSalesData: SalesData[] = [
    { month: 'Jan', sales: 4000 },
    { month: 'Feb', sales: 3000 },
    { month: 'Mar', sales: 5000 },
    { month: 'Apr', sales: 4500 },
    { month: 'May', sales: 6000 },
    { month: 'Jun', sales: 5500 },
];

export type Order = {
  orderId: string;
  customerName: string;
  orderAmount: number;
  orderDate: string; // ISO Timestamp
  invoiceFileUrl: string;
};

export type SalesData = {
  month: string;
  sales: number;
};

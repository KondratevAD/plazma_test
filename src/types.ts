export type ItemStatus = 'matched' | 'pending';

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface Order {
  number: string;
  paymentStatus: 'unpaid' | 'paid';
  processedCount: number;
  totalCount: number;
  currency: 'RUB';
  totalKopecks: number;
  payer: {
    name: string;
    inn: string;
    kpp: string;
    address: string;
    email: string;
    isFictional: boolean;
    note: string;
  };
  invoice: {
    number: string;
    filename: string;
    url: string;
    isTraining: boolean;
    note: string;
  };
  items: OrderItem[];
  processingNote: string;
}

export type ScenarioId = 'received' | 'matching' | 'paid_partial' | 'ready' | 'paid_full';
export type PaymentViewStatus = 'not_ready' | 'unpaid' | 'partially_paid' | 'awaiting' | 'paid';

export interface OrderScenario {
  id: ScenarioId;
  label: string;
  title: string;
  statusLabel: string;
  description: string;
  nextAction: string | null;
  activeStep: number;
  items: OrderItem[];
  processedCount: number;
  totalKopecks: number | null;
  paymentStatus: PaymentViewStatus;
  invoice: {
    url: string;
    filename: string;
  } | null;
}

export type FeatureKey =
  | 'clients'
  | 'suppliers'
  | 'products'
  | 'achats'
  | 'bonAchat'
  | 'bonLivraison'
  | 'ventes'
  | 'facturation'
  | 'inventaire'
  | 'alertes'
  | 'recettes'
  | 'parametres'
  | 'promotions'
  | 'sav'
  | 'retours'
  | 'multiEntrepots'
  | 'pos';

export interface Client {
  id: string;
  name: string;
  phone?: string;
  debt: number;
}

export interface Supplier {
  id: string;
  name: string;
  phone?: string;
}

export interface Category {
  id: string;
  name: string;
  status: 'active' | 'inactive';
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string;
  purchasePrice: number;
  salePrice: number;
  tva: number;
  stock: number;
  stockMin: number;
  categoryId?: string;
  status: 'active' | 'inactive';
}

export interface PurchaseLine {
  productId: string;
  qty: number;
  unitPrice: number;
  discount: number;
  tva: number;
}

export interface Purchase {
  id: string;
  number: string;
  date: string;
  supplierId: string;
  status: 'draft' | 'validated' | 'cancelled';
  lines: PurchaseLine[];
  totals: { ht: number; tva: number; ttc: number };
  paymentStatus: 'paid' | 'partial' | 'unpaid';
}

export interface SaleLine {
  productId: string;
  qty: number;
  unitPrice: number;
  discount: number;
  tva: number;
}

export interface Sale {
  id: string;
  number: string;
  date: string;
  clientId: string;
  status: 'draft' | 'validated' | 'cancelled';
  paymentType: 'cash' | 'credit';
  total: number;
  lines: SaleLine[];
}

export interface DeliveryLine {
  productId: string;
  qty: number;
}

export interface Delivery {
  id: string;
  number: string;
  date: string;
  clientId: string;
  status: 'draft' | 'validated' | 'cancelled';
  lines: DeliveryLine[];
  note?: string;
  chauffeur?: string;
  vehicle?: string;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  clientId: string;
  total: number;
  status: 'paid' | 'partial' | 'unpaid';
}

export interface Payment {
  id: string;
  date: string;
  clientId: string;
  amount: number;
  method: 'CASH' | 'CHEQUE' | 'VIREMENT';
}

export interface CashEntry {
  id: string;
  dateTime: string;
  type: 'ENTREE' | 'SORTIE';
  category: 'VENTE' | 'PAIEMENT_CLIENT' | 'DEPENSE' | 'AUTRE';
  amount: number;
  method: 'CASH' | 'CHEQUE' | 'VIREMENT';
  referenceType?: 'SALE' | 'INVOICE' | 'PAYMENT' | null;
  referenceId?: string;
  note?: string;
}

export interface StockMovement {
  id: string;
  date: string;
  type: 'PURCHASE_IN' | 'DELIVERY_OUT' | 'ADJUSTMENT';
  productId: string;
  qty: number;
  reference?: string;
}

export interface Alert {
  id: string;
  date: string;
  type: 'stock' | 'client' | 'system';
  message: string;
  status: 'new' | 'read';
}

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'manager' | 'viewer';
}

export interface AuditLog {
  id: string;
  date: string;
  action: string;
  reference: string;
}

export interface Settings {
  companyName: string;
  address: string;
  ice: string;
  if: string;
  defaultTva: number;
  language: 'fr' | 'ar';
  allowNegativeStock: boolean;
  features: Record<FeatureKey, boolean>;
}

export interface LocalDB {
  clients: Client[];
  suppliers: Supplier[];
  products: Product[];
  categories: Category[];
  purchases: Purchase[];
  deliveries: Delivery[];
  sales: Sale[];
  invoices: Invoice[];
  payments: Payment[];
  recettes: CashEntry[];
  stockMovements: StockMovement[];
  alerts: Alert[];
  settings: Settings;
  users: User[];
  auditLogs: AuditLog[];
}

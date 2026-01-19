import { createRepository } from './baseRepository';
import { Client, Product, Purchase, Delivery, CashEntry, Invoice, Supplier, Sale, Alert } from '@/core/types';

export const clientsRepo = createRepository<Client>('clients');
export const suppliersRepo = createRepository<Supplier>('suppliers');
export const productsRepo = createRepository<Product>('products');
export const purchasesRepo = createRepository<Purchase>('purchases');
export const deliveriesRepo = createRepository<Delivery>('deliveries');
export const invoicesRepo = createRepository<Invoice>('invoices');
export const recettesRepo = createRepository<CashEntry>('recettes');
export const salesRepo = createRepository<Sale>('sales');
export const alertsRepo = createRepository<Alert>('alerts');

import { LocalDB } from '@/core/types';

export const seedData: LocalDB = {
  clients: [
    { id: 'cli-1', name: 'Société Atlas', phone: '0522000001', debt: 1200 },
    { id: 'cli-2', name: 'Marché Essaouira', phone: '0522000002', debt: 0 }
  ],
  suppliers: [
    { id: 'sup-1', name: 'Grossiste Casa', phone: '0522001001' },
    { id: 'sup-2', name: 'Distrib Rabat', phone: '0522001002' }
  ],
  categories: [
    { id: 'cat-1', name: 'Épicerie', status: 'active' },
    { id: 'cat-2', name: 'Boissons', status: 'active' }
  ],
  products: [
    {
      id: 'prd-1',
      name: 'Huile 5L',
      sku: 'HU-5L',
      purchasePrice: 95,
      salePrice: 120,
      tva: 20,
      stock: 40,
      stockMin: 10,
      categoryId: 'cat-1',
      status: 'active'
    },
    {
      id: 'prd-2',
      name: 'Eau 1.5L',
      sku: 'EA-15',
      purchasePrice: 3,
      salePrice: 5,
      tva: 7,
      stock: 200,
      stockMin: 50,
      categoryId: 'cat-2',
      status: 'active'
    }
  ],
  purchases: [
    {
      id: 'ba-1',
      number: 'BA-2024-0001',
      date: '2024-08-01',
      supplierId: 'sup-1',
      status: 'validated',
      lines: [
        { productId: 'prd-1', qty: 20, unitPrice: 95, discount: 0, tva: 20 }
      ],
      totals: { ht: 1900, tva: 380, ttc: 2280 },
      paymentStatus: 'paid'
    }
  ],
  deliveries: [
    {
      id: 'bl-1',
      number: 'BL-2024-0001',
      date: '2024-08-05',
      clientId: 'cli-1',
      status: 'draft',
      lines: [{ productId: 'prd-1', qty: 5 }],
      note: 'Livraison matin',
      chauffeur: 'Youssef',
      vehicle: 'A-12345'
    }
  ],
  sales: [
    {
      id: 'sale-1',
      number: 'VTE-2024-0001',
      date: '2024-08-06',
      clientId: 'cli-1',
      status: 'validated',
      paymentType: 'cash',
      total: 3500,
      lines: [{ productId: 'prd-1', qty: 5, unitPrice: 120, discount: 0, tva: 20 }]
    }
  ],
  invoices: [
    {
      id: 'fac-1',
      number: 'FAC-2024-0001',
      date: '2024-08-05',
      clientId: 'cli-1',
      total: 2400,
      status: 'partial'
    }
  ],
  payments: [
    { id: 'pay-1', date: '2024-08-06', clientId: 'cli-1', amount: 500, method: 'CASH' }
  ],
  recettes: [
    {
      id: 'cash-1',
      dateTime: '2024-08-06T09:00:00',
      type: 'ENTREE',
      category: 'VENTE',
      amount: 3500,
      method: 'CASH',
      referenceType: 'SALE',
      referenceId: 'sale-1',
      note: 'Vente comptoir'
    },
    {
      id: 'cash-2',
      dateTime: '2024-08-06T15:00:00',
      type: 'SORTIE',
      category: 'DEPENSE',
      amount: 450,
      method: 'CASH',
      referenceType: null,
      referenceId: undefined,
      note: 'Frais carburant'
    }
  ],
  stockMovements: [
    { id: 'mov-1', date: '2024-08-01', type: 'PURCHASE_IN', productId: 'prd-1', qty: 20, reference: 'BA-2024-0001' },
    { id: 'mov-2', date: '2024-08-05', type: 'DELIVERY_OUT', productId: 'prd-1', qty: 5, reference: 'BL-2024-0001' }
  ],
  alerts: [
    {
      id: 'alert-1',
      date: '2024-08-06',
      type: 'stock',
      message: 'Stock faible sur Huile 5L',
      status: 'new'
    }
  ],
  settings: {
    companyName: 'GST Market',
    address: 'Casablanca, Maroc',
    ice: '001234567000098',
    if: '12345678',
    defaultTva: 20,
    language: 'fr',
    allowNegativeStock: false,
    features: {
      clients: true,
      suppliers: true,
      products: true,
      achats: true,
      bonAchat: true,
      bonLivraison: true,
      ventes: true,
      facturation: true,
      inventaire: true,
      alertes: true,
      recettes: true,
      parametres: true,
      promotions: false,
      sav: false,
      retours: false,
      multiEntrepots: false,
      pos: false
    }
  },
  users: [{ id: 'user-1', name: 'Admin', role: 'admin' }],
  auditLogs: [
    { id: 'log-1', date: '2024-08-06', action: 'VALIDATE_SALE', reference: 'VTE-2024-0001' }
  ]
};

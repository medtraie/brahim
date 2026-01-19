import { RouteObject } from 'react-router-dom';
import Dashboard from '@/features/dashboard/Dashboard';
import ClientsPage from '@/features/clients/ClientsPage';
import ProductsPage from '@/features/products/ProductsPage';
import PurchasesPage from '@/features/purchases/PurchasesPage';
import DeliveriesPage from '@/features/deliveries/DeliveriesPage';
import RecettesPage from '@/features/recettes/RecettesPage';
import InvoicesPage from '@/features/invoices/InvoicesPage';
import SettingsPage from '@/features/settings/SettingsPage';
import FeatureGuard from '@/features/shared/FeatureGuard';

export const routes: RouteObject[] = [
  { path: '/', element: <Dashboard /> },
  {
    path: '/clients',
    element: (
      <FeatureGuard feature="clients">
        <ClientsPage />
      </FeatureGuard>
    )
  },
  {
    path: '/products',
    element: (
      <FeatureGuard feature="products">
        <ProductsPage />
      </FeatureGuard>
    )
  },
  {
    path: '/achats',
    element: (
      <FeatureGuard feature="bonAchat">
        <PurchasesPage />
      </FeatureGuard>
    )
  },
  {
    path: '/livraisons',
    element: (
      <FeatureGuard feature="bonLivraison">
        <DeliveriesPage />
      </FeatureGuard>
    )
  },
  {
    path: '/factures',
    element: (
      <FeatureGuard feature="facturation">
        <InvoicesPage />
      </FeatureGuard>
    )
  },
  {
    path: '/recettes',
    element: (
      <FeatureGuard feature="recettes">
        <RecettesPage />
      </FeatureGuard>
    )
  },
  { path: '/settings', element: <SettingsPage /> }
];

import { FeatureKey } from '@/core/types';

export interface SidebarItem {
  labelKey: string;
  path: string;
  feature?: FeatureKey;
}

export const sidebarItems: SidebarItem[] = [
  { labelKey: 'dashboard', path: '/' },
  { labelKey: 'clients', path: '/clients', feature: 'clients' },
  { labelKey: 'suppliers', path: '/suppliers', feature: 'suppliers' },
  { labelKey: 'products', path: '/products', feature: 'products' },
  { labelKey: 'bonAchat', path: '/achats', feature: 'bonAchat' },
  { labelKey: 'bonLivraison', path: '/livraisons', feature: 'bonLivraison' },
  { labelKey: 'ventes', path: '/ventes', feature: 'ventes' },
  { labelKey: 'facturation', path: '/factures', feature: 'facturation' },
  { labelKey: 'inventaire', path: '/inventaire', feature: 'inventaire' },
  { labelKey: 'alertes', path: '/alertes', feature: 'alertes' },
  { labelKey: 'recettes', path: '/recettes', feature: 'recettes' },
  { labelKey: 'parametres', path: '/settings', feature: 'parametres' }
];

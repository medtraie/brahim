import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { applyLanguageSettings } from '@/services/i18n/rtl';
import { useAppStore } from '@/store/useAppStore';

const resources = {
  fr: {
    translation: {
      dashboard: 'Tableau de bord',
      clients: 'Clients',
      suppliers: 'Fournisseurs',
      products: 'Produits',
      achats: 'Achats',
      bonAchat: 'Bon d\'Achat',
      bonLivraison: 'Bon de Livraison',
      ventes: 'Ventes',
      facturation: 'Facturation',
      inventaire: 'Inventaire',
      alertes: 'Alertes',
      recettes: 'Recette',
      parametres: 'Paramètres',
      moduleDisabled: 'Module désactivé',
      settings: 'Paramètres',
      language: 'Langue'
    }
  },
  ar: {
    translation: {
      dashboard: 'لوحة التحكم',
      clients: 'العملاء',
      suppliers: 'الموردون',
      products: 'المنتجات',
      achats: 'المشتريات',
      bonAchat: 'سند شراء',
      bonLivraison: 'سند تسليم',
      ventes: 'المبيعات',
      facturation: 'الفوترة',
      inventaire: 'المخزون',
      alertes: 'التنبيهات',
      recettes: 'الصندوق',
      parametres: 'الإعدادات',
      moduleDisabled: 'الوحدة معطلة',
      settings: 'الإعدادات',
      language: 'اللغة'
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'fr',
  fallbackLng: 'fr',
  interpolation: { escapeValue: false }
});

applyLanguageSettings(i18n.language);

useAppStore.subscribe((state) => {
  i18n.changeLanguage(state.settings.language);
  applyLanguageSettings(state.settings.language);
});

export default i18n;

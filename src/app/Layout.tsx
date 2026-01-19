import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { sidebarItems } from './sidebarConfig';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/store/useAppStore';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { t } = useTranslation();
  const features = useAppStore((state) => state.settings.features);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-64 bg-white border-r px-4 py-6 space-y-4">
        <div className="text-xl font-semibold text-slate-900">GST Maroc</div>
        <nav className="space-y-2">
          {sidebarItems
            .filter((item) => (item.feature ? features[item.feature] : true))
            .map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block rounded px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
                  }`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default Layout;

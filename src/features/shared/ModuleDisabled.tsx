import { useTranslation } from 'react-i18next';

const ModuleDisabled = () => {
  const { t } = useTranslation();
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
      <h2 className="text-xl font-semibold text-slate-900">{t('moduleDisabled')}</h2>
      <p className="mt-2 text-sm text-slate-500">
        Activez ce module depuis les paramètres pour accéder aux fonctionnalités.
      </p>
    </div>
  );
};

export default ModuleDisabled;

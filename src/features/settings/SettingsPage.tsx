import { useAppStore } from '@/store/useAppStore';
import Button from '@/components/ui/button';

const SettingsPage = () => {
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);

  const toggleFeature = (feature: keyof typeof settings.features) => {
    updateSettings({
      ...settings,
      features: {
        ...settings.features,
        [feature]: !settings.features[feature]
      }
    });
  };

  const handleLanguage = (lang: 'fr' | 'ar') => {
    updateSettings({ ...settings, language: lang });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Paramètres</h1>
      <section className="rounded-lg border bg-white p-6 space-y-4">
        <h2 className="text-lg font-semibold">Langue</h2>
        <div className="flex gap-2">
          <Button variant={settings.language === 'fr' ? 'primary' : 'secondary'} onClick={() => handleLanguage('fr')}>
            Français
          </Button>
          <Button variant={settings.language === 'ar' ? 'primary' : 'secondary'} onClick={() => handleLanguage('ar')}>
            العربية
          </Button>
        </div>
      </section>
      <section className="rounded-lg border bg-white p-6 space-y-4">
        <h2 className="text-lg font-semibold">Modules & fonctionnalités</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {Object.entries(settings.features).map(([feature, enabled]) => (
            <label key={feature} className="flex items-center justify-between rounded border px-3 py-2 text-sm">
              <span className="capitalize">{feature}</span>
              <input type="checkbox" checked={enabled} onChange={() => toggleFeature(feature)} />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SettingsPage;

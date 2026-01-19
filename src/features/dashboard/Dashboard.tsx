import { useMemo } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppStore } from '@/store/useAppStore';

const Dashboard = () => {
  const db = useAppStore((state) => state.db);

  const kpis = useMemo(() => {
    const stockValue = db.products.reduce((sum, product) => sum + product.stock * product.purchasePrice, 0);
    const ventesMois = 0;
    const achatsMois = db.purchases.reduce((sum, purchase) => sum + purchase.totals.ttc, 0);
    const recettesJour = db.recettes
      .filter((entry) => entry.type === 'ENTREE')
      .reduce((sum, entry) => sum + entry.amount, 0);
    const clientsDette = db.clients.filter((client) => client.debt > 0).length;
    return { stockValue, ventesMois, achatsMois, recettesJour, clientsDette };
  }, [db]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Tableau de bord</h1>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Card>
          <CardHeader>
            <CardTitle>Valeur stock</CardTitle>
          </CardHeader>
          <div className="text-xl font-semibold">{kpis.stockValue.toFixed(2)} MAD</div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ventes mois</CardTitle>
          </CardHeader>
          <div className="text-xl font-semibold">{kpis.ventesMois.toFixed(2)} MAD</div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Achats mois</CardTitle>
          </CardHeader>
          <div className="text-xl font-semibold">{kpis.achatsMois.toFixed(2)} MAD</div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recettes jour</CardTitle>
          </CardHeader>
          <div className="text-xl font-semibold">{kpis.recettesJour.toFixed(2)} MAD</div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Clients en dette</CardTitle>
          </CardHeader>
          <div className="text-xl font-semibold">{kpis.clientsDette}</div>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Alertes</CardTitle>
        </CardHeader>
        <p className="text-sm text-slate-500">
          {db.alerts.length === 0
            ? 'Aucune alerte critique.'
            : `${db.alerts.length} alertes actives.`}
        </p>
      </Card>
    </div>
  );
};

export default Dashboard;

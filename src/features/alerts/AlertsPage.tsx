import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import { Alert } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

const columns: ColumnDef<Alert>[] = [
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'type', header: 'Type' },
  { accessorKey: 'message', header: 'Message' },
  { accessorKey: 'status', header: 'Statut' }
];

const AlertsPage = () => {
  const alerts = useAppStore((state) => state.db.alerts);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Alertes</h1>
      <DataTable data={alerts} columns={columns} globalPlaceholder="Rechercher une alerte" />
    </div>
  );
};

export default AlertsPage;

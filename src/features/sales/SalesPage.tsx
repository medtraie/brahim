import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import { Sale } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

const columns: ColumnDef<Sale>[] = [
  { accessorKey: 'number', header: 'N° Vente' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'clientId', header: 'Client' },
  { accessorKey: 'status', header: 'Statut' },
  { accessorKey: 'paymentType', header: 'Type paiement' },
  { accessorKey: 'total', header: 'Total', cell: ({ row }) => `${row.original.total.toFixed(2)} MAD` }
];

const SalesPage = () => {
  const sales = useAppStore((state) => state.db.sales);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Ventes</h1>
      <DataTable data={sales} columns={columns} globalPlaceholder="Rechercher une vente" />
    </div>
  );
};

export default SalesPage;

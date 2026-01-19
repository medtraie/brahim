import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import { Client } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

const columns: ColumnDef<Client>[] = [
  { accessorKey: 'name', header: 'Client' },
  { accessorKey: 'phone', header: 'Téléphone' },
  {
    accessorKey: 'debt',
    header: 'Dette (MAD)',
    cell: ({ row }) => row.original.debt.toFixed(2)
  }
];

const ClientsPage = () => {
  const clients = useAppStore((state) => state.db.clients);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Clients & Dettes</h1>
      <DataTable data={clients} columns={columns} globalPlaceholder="Rechercher un client" />
    </div>
  );
};

export default ClientsPage;

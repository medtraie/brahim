import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import { Supplier } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

const columns: ColumnDef<Supplier>[] = [
  { accessorKey: 'name', header: 'Fournisseur' },
  { accessorKey: 'phone', header: 'Téléphone' }
];

const SuppliersPage = () => {
  const suppliers = useAppStore((state) => state.db.suppliers);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Fournisseurs</h1>
      <DataTable data={suppliers} columns={columns} globalPlaceholder="Rechercher un fournisseur" />
    </div>
  );
};

export default SuppliersPage;

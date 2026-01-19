import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import { CashEntry } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

const columns: ColumnDef<CashEntry>[] = [
  { accessorKey: 'dateTime', header: 'Date/Heure' },
  { accessorKey: 'type', header: 'Type' },
  { accessorKey: 'category', header: 'Catégorie' },
  { accessorKey: 'amount', header: 'Montant', cell: ({ row }) => `${row.original.amount} MAD` },
  { accessorKey: 'method', header: 'Mode' },
  { accessorKey: 'note', header: 'Note' }
];

const RecettesPage = () => {
  const recettes = useAppStore((state) => state.db.recettes);
  const totalEntree = recettes.filter((r) => r.type === 'ENTREE').reduce((sum, r) => sum + r.amount, 0);
  const totalSortie = recettes.filter((r) => r.type === 'SORTIE').reduce((sum, r) => sum + r.amount, 0);
  const solde = totalEntree - totalSortie;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Caisse / Recettes</h1>
      <div className="rounded-lg border bg-white p-4">
        <div className="text-sm text-slate-500">Solde caisse</div>
        <div className="text-2xl font-semibold">{solde.toFixed(2)} MAD</div>
      </div>
      <DataTable data={recettes} columns={columns} globalPlaceholder="Rechercher une opération" />
    </div>
  );
};

export default RecettesPage;

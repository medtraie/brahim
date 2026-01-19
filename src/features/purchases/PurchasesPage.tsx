import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import Button from '@/components/ui/button';
import { Purchase } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';
import { initPdfMake } from '@/services/pdf/pdfInit';
import { buildBonAchatPdf } from '@/services/pdf/builders/buildBonAchatPdf';

const columns: ColumnDef<Purchase>[] = [
  { accessorKey: 'number', header: 'N° BA' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'status', header: 'Statut' },
  { accessorKey: 'paymentStatus', header: 'Paiement' },
  {
    accessorKey: 'totals.ttc',
    header: 'Total TTC',
    cell: ({ row }) => `${row.original.totals.ttc.toFixed(2)} MAD`
  }
];

const PurchasesPage = () => {
  const purchases = useAppStore((state) => state.db.purchases);
  const settings = useAppStore((state) => state.settings);

  const handlePrint = (purchase: Purchase) => {
    const pdfMake = initPdfMake();
    const doc = buildBonAchatPdf(purchase, settings);
    pdfMake.createPdf(doc).open();
  };

  const handleDownload = (purchase: Purchase) => {
    const pdfMake = initPdfMake();
    const doc = buildBonAchatPdf(purchase, settings);
    pdfMake.createPdf(doc).download(`${purchase.number}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Bons d'Achat (BA)</h1>
        {purchases[0] && (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => handleDownload(purchases[0])}>
              📄 Télécharger PDF
            </Button>
            <Button onClick={() => handlePrint(purchases[0])}>🖨️ Imprimer</Button>
          </div>
        )}
      </div>
      <DataTable data={purchases} columns={columns} globalPlaceholder="Rechercher un BA" />
    </div>
  );
};

export default PurchasesPage;

import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import Button from '@/components/ui/button';
import { Invoice } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';
import { initPdfMake } from '@/services/pdf/pdfInit';
import { buildFacturePdf } from '@/services/pdf/builders/buildFacturePdf';

const columns: ColumnDef<Invoice>[] = [
  { accessorKey: 'number', header: 'N° Facture' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'status', header: 'Statut' },
  { accessorKey: 'total', header: 'Total', cell: ({ row }) => `${row.original.total} MAD` }
];

const InvoicesPage = () => {
  const invoices = useAppStore((state) => state.db.invoices);
  const settings = useAppStore((state) => state.settings);

  const handlePrint = (invoice: Invoice) => {
    const pdfMake = initPdfMake();
    const doc = buildFacturePdf(invoice, settings);
    pdfMake.createPdf(doc).open();
  };

  const handleDownload = (invoice: Invoice) => {
    const pdfMake = initPdfMake();
    const doc = buildFacturePdf(invoice, settings);
    pdfMake.createPdf(doc).download(`${invoice.number}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Facturation</h1>
        {invoices[0] && (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => handleDownload(invoices[0])}>
              📄 Télécharger PDF
            </Button>
            <Button onClick={() => handlePrint(invoices[0])}>🖨️ Imprimer</Button>
          </div>
        )}
      </div>
      <DataTable data={invoices} columns={columns} globalPlaceholder="Rechercher une facture" />
    </div>
  );
};

export default InvoicesPage;

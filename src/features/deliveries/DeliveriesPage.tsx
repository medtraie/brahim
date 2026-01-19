import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import Button from '@/components/ui/button';
import { Delivery } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';
import { initPdfMake } from '@/services/pdf/pdfInit';
import { buildBonLivraisonPdf } from '@/services/pdf/builders/buildBonLivraisonPdf';

const columns: ColumnDef<Delivery>[] = [
  { accessorKey: 'number', header: 'N° BL' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'status', header: 'Statut' },
  { accessorKey: 'note', header: 'Note' }
];

const DeliveriesPage = () => {
  const deliveries = useAppStore((state) => state.db.deliveries);
  const settings = useAppStore((state) => state.settings);

  const handlePrint = (delivery: Delivery) => {
    const pdfMake = initPdfMake();
    const doc = buildBonLivraisonPdf(delivery, settings);
    pdfMake.createPdf(doc).open();
  };

  const handleDownload = (delivery: Delivery) => {
    const pdfMake = initPdfMake();
    const doc = buildBonLivraisonPdf(delivery, settings);
    pdfMake.createPdf(doc).download(`${delivery.number}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Bons de Livraison (BL)</h1>
        {deliveries[0] && (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => handleDownload(deliveries[0])}>
              📄 Télécharger PDF
            </Button>
            <Button onClick={() => handlePrint(deliveries[0])}>🖨️ Imprimer</Button>
          </div>
        )}
      </div>
      <DataTable data={deliveries} columns={columns} globalPlaceholder="Rechercher un BL" />
    </div>
  );
};

export default DeliveriesPage;

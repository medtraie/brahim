import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import { Product, StockMovement } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

const productColumns: ColumnDef<Product>[] = [
  { accessorKey: 'name', header: 'Produit' },
  { accessorKey: 'stock', header: 'Stock' },
  { accessorKey: 'stockMin', header: 'Stock min' }
];

const movementColumns: ColumnDef<StockMovement>[] = [
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'type', header: 'Type' },
  { accessorKey: 'productId', header: 'Produit' },
  { accessorKey: 'qty', header: 'Qté' }
];

const InventoryPage = () => {
  const products = useAppStore((state) => state.db.products);
  const movements = useAppStore((state) => state.db.stockMovements);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Inventaire</h1>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Stock actuel</h2>
        <DataTable data={products} columns={productColumns} globalPlaceholder="Rechercher un produit" />
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Mouvements de stock</h2>
        <DataTable data={movements} columns={movementColumns} globalPlaceholder="Rechercher un mouvement" />
      </section>
    </div>
  );
};

export default InventoryPage;

import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/shared/DataTable';
import { Product } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

const columns: ColumnDef<Product>[] = [
  { accessorKey: 'name', header: 'Produit' },
  { accessorKey: 'sku', header: 'SKU' },
  { accessorKey: 'salePrice', header: 'Prix vente', cell: ({ row }) => `${row.original.salePrice} MAD` },
  { accessorKey: 'stock', header: 'Stock' },
  { accessorKey: 'stockMin', header: 'Stock min' },
  { accessorKey: 'status', header: 'Statut' }
];

const ProductsPage = () => {
  const products = useAppStore((state) => state.db.products);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Produits</h1>
      <DataTable data={products} columns={columns} globalPlaceholder="Rechercher un produit" />
    </div>
  );
};

export default ProductsPage;

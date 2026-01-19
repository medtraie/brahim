import { pdfTheme } from '../theme';

export interface ProductLineRow {
  name: string;
  qty: number;
  unitPrice: number;
  discount: number;
  tva: number;
  total: number;
}

export const buildProductsTable = (rows: ProductLineRow[]) => ({
  table: {
    headerRows: 1,
    widths: ['*', 40, 50, 50, 40, 60],
    body: [
      [
        { text: 'Produit', bold: true, fillColor: pdfTheme.colors.gray },
        { text: 'Qté', bold: true, fillColor: pdfTheme.colors.gray },
        { text: 'PU', bold: true, fillColor: pdfTheme.colors.gray },
        { text: 'Remise', bold: true, fillColor: pdfTheme.colors.gray },
        { text: 'TVA', bold: true, fillColor: pdfTheme.colors.gray },
        { text: 'Total', bold: true, fillColor: pdfTheme.colors.gray }
      ],
      ...rows.map((row, index) => [
        { text: row.name },
        { text: row.qty.toString() },
        { text: row.unitPrice.toFixed(2) },
        { text: `${row.discount}%` },
        { text: `${row.tva}%` },
        { text: row.total.toFixed(2) }
      ])
    ]
  },
  layout: {
    hLineWidth: () => 0.5,
    vLineWidth: () => 0.5,
    hLineColor: () => '#CBD5F5',
    vLineColor: () => '#CBD5F5',
    fillColor: (rowIndex: number) => (rowIndex > 0 && rowIndex % 2 === 0 ? '#F8FAFC' : undefined)
  }
});

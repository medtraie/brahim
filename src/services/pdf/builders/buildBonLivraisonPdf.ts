import { Delivery, Settings } from '@/core/types';
import { buildHeader } from '../components/header';
import { buildCompanyBlock } from '../components/companyBlock';
import { buildDocumentInfoBlock } from '../components/documentInfoBlock';
import { buildProductsTable } from '../components/productsTable';
import { buildTotalsBlock } from '../components/totalsBlock';
import { buildFooter } from '../components/footer';
import { buildQrBlock } from '../components/qrBlock';
import { pdfTheme } from '../theme';

export const buildBonLivraisonPdf = (delivery: Delivery, settings: Settings) => {
  const totals = { ht: 0, tva: 0, ttc: 0 };
  return {
    pageMargins: pdfTheme.margins,
    content: [
      buildHeader('BON DE LIVRAISON'),
      {
        columns: [
          buildCompanyBlock(settings),
          buildDocumentInfoBlock({
            'N° Bon': delivery.number,
            Date: delivery.date
          })
        ],
        margin: [0, 20, 0, 20]
      },
      buildProductsTable(
        delivery.lines.map((line) => ({
          name: line.productId,
          qty: line.qty,
          unitPrice: 0,
          discount: 0,
          tva: 0,
          total: 0
        }))
      ),
      { text: ' ', margin: [0, 10, 0, 0] },
      buildTotalsBlock(totals),
      { text: ' ', margin: [0, 10, 0, 0] },
      buildQrBlock(`BL|${delivery.number}|${delivery.date}`),
      buildFooter()
    ],
    defaultStyle: {
      font: settings.language === 'ar' ? 'Cairo' : 'Roboto',
      alignment: settings.language === 'ar' ? 'right' : 'left'
    }
  };
};

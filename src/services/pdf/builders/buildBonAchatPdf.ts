import { Purchase, Settings } from '@/core/types';
import { buildHeader } from '../components/header';
import { buildCompanyBlock } from '../components/companyBlock';
import { buildDocumentInfoBlock } from '../components/documentInfoBlock';
import { buildProductsTable } from '../components/productsTable';
import { buildTotalsBlock } from '../components/totalsBlock';
import { buildFooter } from '../components/footer';
import { buildQrBlock } from '../components/qrBlock';
import { pdfTheme } from '../theme';

export const buildBonAchatPdf = (purchase: Purchase, settings: Settings) => {
  return {
    pageMargins: pdfTheme.margins,
    content: [
      buildHeader('BON D\'ACHAT'),
      {
        columns: [
          buildCompanyBlock(settings),
          buildDocumentInfoBlock({
            'N° Bon': purchase.number,
            Date: purchase.date
          })
        ],
        margin: [0, 20, 0, 20]
      },
      buildProductsTable(
        purchase.lines.map((line) => ({
          name: line.productId,
          qty: line.qty,
          unitPrice: line.unitPrice,
          discount: line.discount,
          tva: line.tva,
          total: line.qty * line.unitPrice
        }))
      ),
      { text: ' ', margin: [0, 10, 0, 0] },
      buildTotalsBlock(purchase.totals),
      { text: ' ', margin: [0, 10, 0, 0] },
      buildQrBlock(`BA|${purchase.number}|${purchase.totals.ttc}`),
      buildFooter()
    ],
    defaultStyle: {
      font: settings.language === 'ar' ? 'Cairo' : 'Roboto',
      alignment: settings.language === 'ar' ? 'right' : 'left'
    }
  };
};

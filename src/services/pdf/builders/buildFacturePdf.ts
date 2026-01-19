import { Invoice, Settings } from '@/core/types';
import { buildHeader } from '../components/header';
import { buildCompanyBlock } from '../components/companyBlock';
import { buildDocumentInfoBlock } from '../components/documentInfoBlock';
import { buildProductsTable } from '../components/productsTable';
import { buildTotalsBlock } from '../components/totalsBlock';
import { buildFooter } from '../components/footer';
import { buildQrBlock } from '../components/qrBlock';
import { pdfTheme } from '../theme';

export const buildFacturePdf = (invoice: Invoice, settings: Settings) => {
  const totals = { ht: invoice.total, tva: 0, ttc: invoice.total };
  return {
    pageMargins: pdfTheme.margins,
    content: [
      buildHeader('FACTURE'),
      {
        columns: [
          buildCompanyBlock(settings),
          buildDocumentInfoBlock({
            'N° Facture': invoice.number,
            Date: invoice.date
          })
        ],
        margin: [0, 20, 0, 20]
      },
      buildProductsTable([]),
      { text: ' ', margin: [0, 10, 0, 0] },
      buildTotalsBlock(totals),
      { text: ' ', margin: [0, 10, 0, 0] },
      buildQrBlock(`FAC|${invoice.number}|${invoice.total}`),
      buildFooter()
    ],
    defaultStyle: {
      font: settings.language === 'ar' ? 'Cairo' : 'Roboto',
      alignment: settings.language === 'ar' ? 'right' : 'left'
    }
  };
};

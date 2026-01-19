import { pdfTheme } from '../theme';

export const buildHeader = (title: string) => ({
  table: {
    widths: ['*'],
    body: [
      [
        {
          text: title,
          alignment: 'center',
          fontSize: pdfTheme.fontSizes.title,
          bold: true,
          color: 'white',
          margin: [0, 6, 0, 6]
        }
      ]
    ]
  },
  layout: {
    fillColor: () => pdfTheme.colors.primary,
    hLineWidth: () => 0,
    vLineWidth: () => 0
  }
});

import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from './pdfFonts';

export const initPdfMake = () => {
  pdfMake.vfs = pdfFonts.pdfMake?.vfs ?? pdfMake.vfs;
  pdfMake.fonts = {
    Roboto: {
      normal: 'Roboto-Regular.ttf',
      bold: 'Roboto-Medium.ttf',
      italics: 'Roboto-Italic.ttf',
      bolditalics: 'Roboto-MediumItalic.ttf'
    },
    Cairo: {
      normal: 'Cairo-Regular.ttf',
      bold: 'Cairo-Bold.ttf',
      italics: 'Cairo-Regular.ttf',
      bolditalics: 'Cairo-Bold.ttf'
    }
  };
  return pdfMake;
};

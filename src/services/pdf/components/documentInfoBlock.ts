export const buildDocumentInfoBlock = (info: Record<string, string>) => ({
  table: {
    widths: ['*', '*'],
    body: Object.entries(info).map(([label, value]) => [
      { text: label, bold: true, fontSize: 9, color: '#334155' },
      { text: value, fontSize: 9 }
    ])
  },
  layout: 'noBorders'
});

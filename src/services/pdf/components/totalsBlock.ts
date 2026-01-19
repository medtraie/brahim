export const buildTotalsBlock = (totals: { ht: number; tva: number; ttc: number }) => ({
  table: {
    widths: ['*', 80],
    body: [
      ['Sous-total HT', totals.ht.toFixed(2)],
      ['TVA', totals.tva.toFixed(2)],
      [{ text: 'TOTAL TTC', bold: true }, { text: totals.ttc.toFixed(2), bold: true }]
    ]
  },
  layout: 'lightHorizontalLines'
});

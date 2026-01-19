import { Settings } from '@/core/types';

export const buildCompanyBlock = (settings: Settings) => ({
  stack: [
    { text: settings.companyName, bold: true, fontSize: 12 },
    { text: settings.address, fontSize: 9 },
    { text: `ICE: ${settings.ice} | IF: ${settings.if}`, fontSize: 9 }
  ]
});

/**
 * Budget BetterSiquijor configuration — Province of Siquijor.
 * Contract: src/config.ts · Verify against the live API: `npm run check`.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'siquijor',
  kind: 'province',
  name: 'Province of Siquijor',
  shortName: 'Siquijor',
  logo: '/brand/better-siquijor.svg',
  operator: {
    name: 'BetterSiquijor',
    url: 'https://bettersiquijor.vercel.app',
  },
  siteUrl: 'https://budget-bettersiquijor.vercel.app',
  buildYourOwnStrip: false,
  scope: {
    offices: ['Siquijor District Engineering Office'],
    places: [
      {
        label: 'Siquijor',
        q: 'Siquijor',
        region: 'NIR',
      },
    ],
    districts: ['leg:siquijor:lone'],
    exclude: [
      {
        key: 'gaa:18-001|tubacnew siquijorbergado barangay road connecting provincial road and el paraiso in support of the abaca and coconut industries mutia zamboanga del norte  sta 1448  sta 153884',
        reason: 'Names Barangay New Siquijor in Mutia, Zamboanga del Norte, not the Province of Siquijor.',
      },
      {
        key: 'gaa:18-001|tubacnew siquijorbergado barangay road connecting provincial road and el paraiso in support of abaca and coconut industries mutia zamboanga del norte',
        reason: 'Names Barangay New Siquijor in Mutia, Zamboanga del Norte, not the Province of Siquijor.',
      },
      {
        key: 'gaa:18-001|tubac  new siquijor  bergado barangay road connecting provincial road and el paraiso in support of abaca and coconut industries mutia zamboanga del norte',
        reason: 'Names Barangay New Siquijor in Mutia, Zamboanga del Norte, not the Province of Siquijor.',
      },
    ],
  },
  reporting: {
    enabled: false,
  },
});

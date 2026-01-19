# GST Stock Manager (Maroc)

Application de gestion de stock locale (FR/AR + RTL) construite avec React + Vite, TypeScript, TailwindCSS, Zustand, React Router, i18next et pdfmake.

## Démarrage

```bash
npm install
npm run dev
```

## Stockage LocalStorage

Toutes les données sont stockées dans `gst:v1:db` via `src/services/storage/storageService.ts`.

Fonctions disponibles :
- `load` / `save` / `remove` / `resetAll` / `migrateSchema`

## Feature Flags

Les modules sont activables/désactivables depuis **Paramètres**. La sidebar et les routes se mettent à jour immédiatement, et l’accès direct affiche la page *Module désactivé*.

## Ajouter un nouveau module

1. Créer un dossier dans `src/features/<module>`.
2. Ajouter la route dans `src/app/routes.tsx` avec `FeatureGuard`.
3. Ajouter l’entrée dans `src/app/sidebarConfig.ts`.
4. Ajouter le flag dans `settings.features` (seed + types).

## PDF (BL/BA/Facture)

Les PDFs sont générés avec **pdfmake** dans `src/services/pdf/`.

### Polices & RTL

Pour un rendu arabe complet, ajoutez les polices dans `public/fonts/` et configurez `pdfInit.ts`.

Exemple attendu :
- `public/fonts/Cairo-Regular.ttf`
- `public/fonts/Cairo-Bold.ttf`

## Scripts

- `npm run dev` — lancer l’application
- `npm run build` — build de production
- `npm run preview` — preview local

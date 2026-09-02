# GROUPE ALEF BUSINESS SERVICES — Site Web

## Démarrage rapide

### 1. Prérequis
- Node.js 18+ → https://nodejs.org
- pnpm → `npm install -g pnpm`

### 2. Installation
```
pnpm install
```

### 3. Lancer en développement
```
pnpm run dev
```
Ouvrir → http://localhost:3000

### 4. Construire pour la production
```
pnpm run build
```
Les fichiers sont générés dans le dossier `dist/`.

## Structure
```
src/
├── pages/          → Accueil, À propos, Services, Contact
├── components/
│   ├── layout/     → Navbar, Footer
│   ├── icons/      → Icônes SVG des services
│   └── ui/         → Composants d'interface
├── contexts/       → Gestion FR/EN (LanguageContext)
├── lib/
│   └── translations.ts  → Tous les textes FR et EN
└── index.css       → Styles et thème ABS
```

## Personnalisation
- **Textes** : modifier `src/lib/translations.ts`
- **Couleurs** : modifier les variables dans `src/index.css`
- **Contact** : modifier `src/pages/Contact.tsx`

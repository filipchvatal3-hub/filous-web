# Filous je fotograf — web

Osobní portfolio Filip Chvátal — fotografa z Vysočiny.

## 🚀 Rychlé spuštění

```bash
npm install
npm run dev
```

Web poběží na `http://localhost:4321`.

## 📸 Jak přidat fotky

Všechny fotky bydlí v hlavní složce **`portfolio_foto/`** přímo v rootu projektu (vedle složky `src/`).

### Struktura složek

```
filous-web/
├── portfolio_foto/
│   ├── galerie/        ← Hero slideshow nahoře (úvodní baner)
│   ├── travelling/     ← Cestování
│   ├── events/         ← Akce
│   ├── family/         ← Rodinné & párové
│   ├── portraits/      ← Portréty
│   ├── vehicles/       ← Auta & motorky
│   └── other/          ← Ostatní
└── src/
```

### Pojmenování fotek

**Hero slideshow** (`portfolio_foto/galerie/`):
- `galerie_1.jpg`, `galerie_2.jpg`, ... `galerie_6.jpg`

**Kategorie portfolia:**
- `family_1.jpg`, `family_2.jpg`, ..., `family_20.jpg` (a víc)
- `events_1.jpg`, `events_2.jpg`, ...
- `travelling_1.jpg`, ...
- `portraits_1.jpg`, ...
- `vehicles_1.jpg`, ...
- `other_1.jpg`, ...

### Jak to funguje na webu

- **První 4 fotky** z každé kategorie (`*_1` až `*_4`) se zobrazí jako **náhled** na hlavní stránce
- **Všechny ostatní** (`*_5+`) se zobrazí na samostatné stránce galerie po kliknutí na **"Zobrazit celou galerii"**
- **Hero slideshow** zobrazí všech 6 fotek z `galerie/` po sobě, automatické přepínání každých 5s

### Tipy

- Klidně full quality - Astro fotky sám zoptimalizuje
- Pojmenování čísly zaručí správné pořadí
- Funguje přirozené řazení (`family_2` před `family_10`)
- Podporované formáty: `.jpg`, `.jpeg`, `.png`, `.webp`

## 📝 Úprava textů a kontaktů

- **Texty** — `src/data/site.js`
- **Hlavní stránka** — `src/pages/index.astro`
- **Styly** — `src/styles/global.css`

## 📦 Build pro produkci

```bash
npm run build
```

Vygeneruje optimalizovaný web do `dist/`.

## 🌐 Nasazení na Vercel

1. Účet na [vercel.com](https://vercel.com) (přihlášení přes GitHub)
2. Nahraj projekt na GitHub
3. Vercel sám pozná Astro a nasadí

## 📨 Formulář

Používá [FormSubmit.co](https://formsubmit.co) (zdarma).
- Při prvním odeslání ti přijde aktivační e-mail — potvrď ho
- Od té doby ti chodí poptávky na **filipchvatal3@gmail.com**
- Po odeslání uvidí uživatel hezkou poděkovací stránku

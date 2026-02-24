# AR Marker – zjednodušený prototyp

Ionic + Angular aplikace, která používá kameru a při detekci AR markeru (Hiro) zobrazí hlášku **detekováno**.

## Jak spustit

```bash
cd app
npm install
ionic serve
```

V prohlížeči otevřete `http://localhost:8100`. **Kamera vyžaduje HTTPS nebo localhost** – na `localhost` to funguje.

## Jak testovat detekci

1. Použijte **Hiro marker** – vytiskněte nebo zobrazte na druhém zařízení:
   - [AR.js Hiro marker (PNG)](https://raw.githubusercontent.com/AR-js-org/AR.js/master/data/images/hiro.png)
   - Nebo vyhledejte „AR.js Hiro marker“ a vytiskněte černobílý obrázek.

2. Povolte přístup ke kameře v prohlížeči.

3. Naměřte kamerou na marker – při detekci se uprostřed obrazovky zobrazí zelené **detekováno**.

## Technologie

- **Ionic 8** + **Angular 20** + **Capacitor**
- **A-Frame** + **AR.js** (načtené z CDN v `src/index.html`)
- Marker: preset `hiro`; události `markerFound` / `markerLost` → přepínání hlášky

## Mobil (Android / iOS)

Pro test na telefonu:

```bash
ionic build
npx cap add android   # nebo: npx cap add ios
npx cap sync
npx cap open android # nebo: npx cap open ios
```

Na reálném zařízení je potřeba **HTTPS** (nebo development build s povolenou kamerou).

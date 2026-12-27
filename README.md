# Kashtbhanjan Bags – Manufacturing Cost Calculator

A mobile-first, offline-capable Progressive Web App (PWA) for calculating manufacturing costs of saree packaging bags.

## Features

- **Bag Type Selection**: Choose between Plastic Bag and Plastic-Non Woven Bag
- **Plastic Bag**: PVC1 and PVC2 layers with separate inputs
- **Plastic-Non Woven Bag**: PVC and Non-Woven layers
- **Real-time Calculations**: Instant updates as you type
- **Chain, Piping, Runner, and Labour Cost sections**
- **Calculation History**: Save, load, and delete calculations using LocalStorage
- **Copy & Share Results**: Copy cost breakdown or share via Web Share API
- **PWA Support**: Install on Android, works offline after first load
- **Online/Offline Status Indicator**

## Tech Stack

- React 18 with Vite
- JavaScript
- Tailwind CSS
- Lucide React icons
- vite-plugin-pwa for PWA functionality
- LocalStorage for persistence

## Installation

1. Ensure you have Node.js installed (v18+ recommended).
2. Install dependencies:

```bash
npm install
```

## Development

Run the development server:

```bash
npm run dev
```

Open the shown URL in your browser (usually http://localhost:5173).

## Production Build

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

The `dist` folder contains the static site. Deploy to any static hosting service:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use `dist` as the publish directory
- **Cloudflare Pages**: Point to the `dist` folder

## Installing on Android

1. Open the website in Chrome on your Android phone.
2. Tap the three-dot menu → "Install app" or "Add to Home screen".
3. The app will be installed and work offline after the first load.

## Testing Offline Functionality

1. Deploy the app to a hosting provider.
2. Visit the URL once while online.
3. Turn off internet access.
4. Refresh the page — the app should still load and work.

## Project Structure

```
kashtbhanjan-calculator/
├── public/
│   ├── icons/          # PWA icons (192px, 512px, maskable)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BagTypeSelector.jsx
│   │   ├── PVC1Section.jsx
│   │   ├── PVC2Section.jsx
│   │   ├── PVCSection.jsx
│   │   ├── NonWovenSection.jsx
│   │   ├── ChainSection.jsx
│   │   ├── PipingSection.jsx
│   │   ├── RunnerSection.jsx
│   │   ├── LabourSection.jsx
│   │   ├── CostSummary.jsx
│   │   ├── HistorySection.jsx
│   │   ├── InstallPrompt.jsx
│   │   ├── Header.jsx
│   │   └── ui.jsx
│   ├── hooks/
│   │   └── useOnlineStatus.js
│   ├── utils/
│   │   ├── calculations.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Calculation Formulas

### PVC Cost (all PVC layers)
```
Cost = (Input 1 × Input 2 × Thickness ÷ 119) × Rate
```

### Chain Cost
```
Step 1 = 6600 ÷ Chain Input
Chain Cost = 420 ÷ Step 1
```

### Piping Cost
```
Piping Cost = 0.0184615385 × Piping Input
```

### Runner Cost
```
Runner Cost = Quantity × Price Per Runner
```
- Normal: ₹0.18 per runner
- Color: ₹0.50 per runner

### Total Manufacturing Cost
```
Total = PVC Costs + Chain Cost + Piping Cost + Runner Cost + Labour Charge
```

## License

Private project for Kashtbhanjan Bags.

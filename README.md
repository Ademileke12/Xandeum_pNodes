# Xandeum pNode Analytics Platform

A real-time analytics dashboard for monitoring Xandeum's distributed storage network. Built with React, TypeScript, and Vite, featuring a glassmorphism/HUD design aesthetic for visualizing pNode health, performance, and network topology.

## What This Does

This dashboard provides comprehensive monitoring for Xandeum's pNode infrastructure:

- **Network Overview** — Real-time metrics showing total active pNodes, network health score, storage capacity, and gossip activity
- **pNode Grid** — Sortable, filterable table of all discovered pNodes with key performance indicators
- **Live Activity Feed** — Real-time stream of network events (node joins/leaves, version updates, storage changes)
- **Node Detail Panel** — Deep-dive metrics for individual pNodes including historical uptime, peer connections, and storage breakdown
- **Auto-refresh** — Dashboard automatically polls and updates every 10-15 seconds

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling with glassmorphism effects
- **Framer Motion** for smooth animations
- **ShadCN UI** components
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Deploy to Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Vite and configure the build settings
4. Click "Deploy"

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

1. Push your code to a Git repository
2. Connect your repository on [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Click "Deploy"

Or use the Netlify CLI:

```bash
npm i -g netlify-cli
netlify deploy --prod
```

### Other Platforms

The built `dist` folder can be deployed to any static hosting service:
- GitHub Pages
- Cloudflare Pages
- AWS S3 + CloudFront
- Firebase Hosting

## Project Structure

```
src/
├── components/
│   ├── dashboard/       # Dashboard-specific components
│   │   ├── Dashboard.tsx
│   │   ├── MetricCard.tsx
│   │   ├── PNodeTable.tsx
│   │   ├── ActivityFeed.tsx
│   │   ├── NodeDetailPanel.tsx
│   │   ├── SearchBar.tsx
│   │   └── StatusBadge.tsx
│   └── ui/              # Reusable ShadCN UI components
├── lib/
│   ├── mock-data.ts     # Mock data generator for development
│   └── utils.ts         # Utility functions
├── types/
│   └── pnode.ts         # TypeScript type definitions
└── App.tsx              # Main app component
```

## Customization

### Connecting Real pRPC Endpoints

Currently, the dashboard uses mock data. To connect to real Xandeum pRPC endpoints:

1. Update `src/lib/mock-data.ts` to fetch from your pRPC API
2. Replace `generateMockNodes()` and `generateMockEvents()` with actual API calls
3. Add environment variables for API endpoints in `.env`:

```env
VITE_PRPC_ENDPOINT=https://your-prpc-endpoint.com
```

### Styling

The design uses a glassmorphism aesthetic with:
- Dark gradient background (`#0a0e1a` → `#050810`)
- Electric cyan accents (`#00d4ff`)
- Neon status colors (green, amber, pink)
- Frosted glass panels with backdrop blur

Modify colors in `tailwind.config.js` and component styles to match your brand.

## License

MIT

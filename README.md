# AgriSense

AgriSense is a responsive smart-farm monitoring dashboard for viewing field conditions, soil moisture, weather, and irrigation status. The interface includes an interactive irrigation demo and sensor summaries for multiple farm zones.

## Live App

[https://agrisense-mu.vercel.app](https://agrisense-mu.vercel.app)

## Features

- Soil moisture, air temperature, humidity, and light intensity monitoring
- Soil moisture trend chart with daily and extended period controls
- Irrigation status and a demo start/stop control
- Field condition and sensor network summaries
- Field insights and irrigation recommendations
- Responsive desktop and mobile navigation

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide React
- Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 18 or newer
- pnpm

### Installation

```bash
git clone https://github.com/Sakshi-2006/agrisense.git
cd agrisense
pnpm install
```

### Development

```bash
pnpm dev
```

Open `http://localhost:3000` in a browser.

### Production Build

```bash
pnpm build
pnpm start
```

## Project Structure

```text
app/
  layout.tsx       # Root layout and metadata
  page.tsx         # Dashboard entry page
  globals.css      # Global styles and responsive layout
components/
  farm-dashboard.tsx  # Dashboard UI and irrigation demo state
  ui/             # Reusable interface components
public/           # Images and icons
```

## Demo Behavior

The irrigation control is a front-end demonstration. It updates the dashboard state but is not connected to an ESP32 or physical irrigation hardware.

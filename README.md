# Fomi — AI Content Generation Web Page

Frontend technical assessment implementation for **Tarum** ([Fomi.art](https://fomi.art)) — a responsive AI image and video generation interface built with Next.js.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** JavaScript
- **Styling:** Tailwind CSS v4 + CSS Modules
- **Icons:** Lucide React
- **Images:** `next/image` with remote optimization

## Features

- Pixel-accurate layout matching the provided design mockup
- Fully responsive layout (320px → large desktop)
- Reusable component architecture
- Dummy REST API for generated content and history
- Dark mode toggle with persisted preference
- Smooth transitions (accordions, hover states, loading skeletons)
- Accessibility basics (semantic HTML, ARIA labels, focus states, alt text)

## Project Structure

```
fomi/
├── app/
│   ├── api/
│   │   ├── generate/route.js   # POST — returns dummy images/videos
│   │   └── history/route.js    # GET — returns history thumbnails
│   ├── globals.css               # Design tokens & theme variables
│   ├── layout.js
│   └── page.js
├── components/
│   ├── ControlPanel/             # Prompt input, settings, accordions
│   ├── GeneratePage/             # Main page layout orchestrator
│   ├── HistoryBar/               # Horizontal scrollable history
│   ├── Navbar/                   # Top navigation & theme toggle
│   ├── ResultsGrid/              # Generated content grid
│   ├── ThemeProvider.js          # Dark/light mode context
│   └── ui/                       # Button, Dropdown, TabToggle, Accordion
└── lib/
    └── constants.js              # Sample data & config
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone <your-repo-url>
cd fomi
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## API Endpoints

### `GET /api/history`

Returns scrollable history thumbnails.

### `POST /api/generate`

Request body:

```json
{
  "prompt": "Your prompt text",
  "type": "image",
  "count": 4,
  "aspectRatio": "1:1",
  "model": "Flux Pro"
}
```

Set `"type": "video"` to receive sample video results.

## Responsiveness

| Breakpoint | Layout |
|------------|--------|
| Mobile (320px+) | Single-column grid, stacked sidebar, touch-scroll history |
| Tablet (480px+) | 2-column results grid |
| Desktop (1024px+) | Sidebar + 4-column grid, sticky control panel |
| Large (1280px+) | Expanded spacing and sidebar width |

Tested at 320px, 375px, 768px, 1024px, and 1440px viewports.

## Design Decisions

- **CSS Modules + Tailwind:** Tailwind handles base imports; CSS Modules keep component styles scoped and maintainable per assessment requirements.
- **CSS custom properties:** Light/dark themes share one token system for consistent colors and easy toggling.
- **Client/server split:** Page shell is server-rendered; interactive panels use client components only where state is needed.
- **Grid layout:** Results mirror the mockup — 4 images on row 1, prompt card + 3 images on row 2.

## License

Built as a technical assessment submission for Tarum.

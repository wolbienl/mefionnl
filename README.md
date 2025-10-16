# Mefion Instrumentmakerij Website

Een ultra-premium website voor Mefion Instrumentmakerij - gespecialiseerd in fijnmechanische toelevering en high-tech precisiewerk.

## 🚀 Features

- **Modern Tech Stack**: React 18 + TypeScript + Vite
- **Vloeiende Animaties**: Framer Motion voor premium user experience
- **Responsive Design**: Mobile-first approach met alle breakpoints
- **Performance Optimized**: Code splitting, lazy loading, en optimized assets
- **Accessibility**: WCAG AA compliant
- **SEO Optimized**: Meta tags en semantische HTML

## 📦 Tech Stack

- **Framework**: React 18 met TypeScript
- **Styling**: Tailwind CSS 3
- **Animaties**: Framer Motion
- **Build Tool**: Vite
- **Fonts**: Google Fonts (Sora, Inter, JetBrains Mono)

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- NPM 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Scripts

- `npm run dev` - Start development server op http://localhost:5173
- `npm run build` - Build productie versie
- `npm run preview` - Preview productie build lokaal
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Navigation
│   ├── ui/              # Reusable UI components
│   └── sections/        # Homepage sections
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── index.css           # Global styles & Tailwind
```

## 🎨 Design System

### Colors

- **Primary**: #f14729 (Mefion signature oranje-rood)
- **Accent Blue**: #0066cc
- **Accent Green**: #00a86b
- **Gray Scale**: Van #0a0a0a tot #ffffff

### Typography

- **Headings**: Sora
- **Body**: Inter
- **Monospace**: JetBrains Mono

## 🌟 Components

### Layout Components
- `Header` - Sticky header met blur backdrop en scroll progress
- `Footer` - Company info en links
- `Navigation` - Desktop en mobile menu met animaties

### UI Components
- `AnimatedSection` - Scroll-triggered animations
- `ParallaxImage` - Parallax scroll effects
- `MagneticButton` - Interactive hover effects
- `RevealText` - Word-by-word text reveals

### Section Components
- `Hero` - Full viewport hero met parallax
- `Expertise` - 3D tilt cards met expertise
- `Production` - Horizontal scroll gallery
- `Technology` - Animated counters en circular progress
- `CTA` - Call-to-action section
- `Contact` - Form met validatie en animations

## 🔧 Custom Hooks

- `useScrollProgress` - Track scroll percentage
- `useIntersection` - Intersection Observer wrapper
- `useParallax` - Parallax scroll effects
- `useMagneticHover` - Magnetic button effects

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px+
- Wide: 1280px+

## 🚀 Performance

- Lazy loading van images
- Code splitting per route
- Optimized animations (CSS transforms)
- Debounced scroll events
- Preloaded critical fonts

## 📄 License

© 2025 Mefion Instrumentmakerij. Alle rechten voorbehouden.

## 🤝 Contact

Voor vragen of support, neem contact op via info@mefion.nl

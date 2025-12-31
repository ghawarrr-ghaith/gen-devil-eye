<div align="center">


# Hypnotic Gaze (Control Devil Visualization)

[![React](https://img.shields.io/badge/React-18-blue?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-3.8-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

> A procedural SVG generator inspired by the hypnotic eyes of the Control Devil (Makima) from Chainsaw Man.

</div>

<br />

## 👁️ Overview

**Hypnotic Gaze** is a web application that procedurally generates vector-based eye patterns. It offers a standalone, mathematically driven SVG generation engine that creates concentric ring patterns, radial gradients, and unique iris designs without relying on external art assets.

The application serves as both a fan art generator and a technical demonstration of procedural 2D graphics in React.

## ✨ Features

- **Procedural Generation**: Pure SVG manipulation using mathematical models (no raster images).
- **Extensive Customization**:
  - **23+ Iris Colors**: From classic Golden to Cosmic Violet.
  - **20+ Unique Patterns**: Including Spiral, Gear, Circuit, Void, and more.
- **Real-Time Preview**: Instant updates as you modify settings.
- **High-Fidelity Export**: Download generated eyes as scalable SVG files.
- **Immersive UI**:
  - **Fullscreen Mode**: View patterns in a distraction-free overlay.
  - **History Gallery**: Automatically saves your recent creations during the session.
  - **Responsive Dashboard**: Optimized layout that eliminates page scrolling.

## 🛠️ Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS (with custom utility classes)
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Graphics**: Native SVG (Scalable Vector Graphics)

## 📂 Project Structure

The project follows a modular architecture, specifically separating the rendering engine from the UI.

```
src/
├── components/          # UI Components
│   ├── Controls.tsx     # Configuration panel with live previews
│   ├── Gallery.tsx      # History strip
│   └── ImageDisplay.tsx # Main visualizer and fullscreen modal
├── utils/
│   └── svgGenerator/    # Procedural Generation Engine
│       ├── index.ts     # Main entry point
│       ├── palettes.ts  # Color definitions
│       ├── patterns.ts  # Pattern configuration logic
│       └── renderers.ts # SVG geometry generation
├── types/               # TS Interfaces
└── App.tsx              # Main Layout
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/gen-devil-eye.git
   cd gen-devil-eye
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Design Philosophy

The UI is designed with a "Rich Aesthetics" approach:
- **Dark Mode First**: Optimized for viewing vibrant light patterns.
- **Glassmorphism**: Translucent panels and backdrops.
- **Golden Accents**: Thematic consistency with the "Control" concept.
- **Motion**: Smooth transitions and hover effects for a premium feel.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  <sub>Generated with ❤️ by Antigravity</sub>
</div>

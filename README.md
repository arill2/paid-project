# Livinmille - Modern Minimalist E-Commerce

<p align="center">
  A high-end minimalist t-shirt brand web application. It features a sophisticated dark theme, interactive product viewing, and seamless integration with Shopee for checkout.
</p>

## ✨ Features

- **Sophisticated Dark UI**: A refined aesthetic using deep blacks, zinc grays, and premium typography (Serif/Sans pairings).
- **Interactive Hero Slider**: Homepage with a full-screen experience and custom navigation.
- **Dynamic Navbar**: Auto-hiding navigation that responds to scroll direction for an immersive experience.
- **Smart Product Grid**: Preview products with an automatic "front-to-back" image swap on hover.
- **Advanced Product Detail**: 
  - Dynamic image zooming functionality on cursor move.
  - Responsive layout with sticky product information.
  - Integrated "Buy on Shopee" workflow.
- **Responsive Design**: Optimized for everything from mobile devices to ultra-wide desktops.

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js and npm (or pnpm/yarn) installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd paid_project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## 🗺️ Application Flow

1. **Home Page (`/`)**:
   - High-impact visual slider showcasing collections.
   - Interactive navigation controls.
2. **Shop Page (`/t-shirts`)**:
   - Accessible via the "SHOP" menu.
   - Displays all available T-shirts in a minimalist grid.
   - Hover over any item to see its back view automatically.
3. **Product Detail Page (`/product/:id`)**:
   - Detailed view of the selected garment.
   - Move your cursor over the image to inspect textures and prints with the zoom engine.
   - Select size and click "Buy on Shopee" to proceed to checkout.

## 📁 Project Structure

```text
src/
├── components/   # Reusable UI components (Navbar, Slider, Zoom, Cards)
├── pages/        # Main application views (Home, Shop, Detail)
├── lib/          # Utility functions like `cn` for Tailwind class merging
├── constants.ts  # Centralized product data and configuration
public/           # Storage for static assets and product images
```

## 🛠️ Technology Stack

- **React 19**: Modern UI library.
- **Vite**: Ultra-fast build tool and dev server.
- **Tailwind CSS 4**: Utility-first styling with modern features.
- **Motion (Framer)**: Smooth animations and transitions.
- **React Router**: Client-side navigation.
- **Lucide React**: Premium icon set.

---
<p align="center">
  Developed by AI Studio Build.
</p>

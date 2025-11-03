# 🏬 Shopping District - 3D Virtual Mall

An immersive 3D shopping experience featuring three interactive stores: Electronics, Men's Clothing, and Women's Clothing. Built with Next.js, Three.js, and React Three Fiber.

## ✨ Features

- **Immersive 3D Street View**: Navigate through a beautifully lit virtual shopping boulevard
- **Three Unique Stores**:
  - 🔌 **Electronics Store**: Modern tech showcase with laptops, phones, tablets, headphones, and smartwatches
  - 👔 **Men's Store**: Sophisticated clothing boutique with mannequins, clothing racks, and shoe displays
  - 👗 **Women's Store**: Elegant boutique with dresses, accessories, jewelry, and mirrors
- **Interactive Navigation**: Click on any store entrance to explore the interior
- **Dynamic Lighting**: Atmospheric lighting with store-specific color themes
- **Smooth Animations**: Rotating products and smooth camera transitions
- **Responsive Design**: Works across different screen sizes

## 🎨 Design Highlights

### Street Scene
- Large boulevard with three distinct storefronts
- Street lamps with warm lighting
- Interactive glowing portals at store entrances
- Background buildings for depth
- Color-coded stores (Cyan for Electronics, Amber for Men's, Pink for Women's)

### Electronics Store
- Cyan/blue tech aesthetic
- 3D product displays on pedestals
- Rotating gadgets (laptops, phones, tablets, headphones, watches)
- Neon accent lighting
- Modern minimalist design

### Men's Store
- Warm amber/gold tones
- Wooden floor with sophisticated atmosphere
- Mannequins in different outfits (suits, casual, sportswear)
- Clothing racks with hanging garments
- Shoe display shelves

### Women's Store
- Pink/magenta luxury aesthetic
- Marble-effect floor with checkered pattern
- Elegant mannequins in dresses
- Accessory displays (bags and jewelry)
- Full-length mirrors
- Decorative ceiling lights

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd shopping-street
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 🎮 How to Use

1. **Street View**: Start on the main street with three stores visible
2. **Navigate**: Use your mouse to orbit the camera (drag to rotate, scroll to zoom)
3. **Enter Stores**: Click on any store entrance (glowing doorway) to enter
4. **Explore**: Inside each store, you can orbit the camera to view products from different angles
5. **Return**: Click the "Back to Street" button in the top-left to return to the main street

## 🛠️ Technology Stack

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Three.js**: 3D graphics library
- **React Three Fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers for R3F
- **Tailwind CSS**: Utility-first CSS framework

## 📁 Project Structure

```
shopping-street/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page with navigation state
│   └── globals.css         # Global styles
├── components/
│   ├── ShoppingStreet.tsx  # Main 3D canvas component
│   ├── StreetScene.tsx     # Street view with three stores
│   └── stores/
│       ├── ElectronicsStore.tsx  # Electronics store interior
│       ├── MensStore.tsx         # Men's clothing store interior
│       └── WomensStore.tsx       # Women's clothing store interior
└── package.json
```

## 🎯 Key Components

### ShoppingStreet
Main canvas component that manages the 3D scene and camera controls.

### StreetScene
The main boulevard view with three interactive store buildings, street lamps, and atmospheric lighting.

### Store Components
Each store has its own component with:
- Custom 3D models for products/displays
- Store-specific lighting and color schemes
- Animated elements (rotating products, floating items)
- Interactive elements

## 🌟 Future Enhancements

- Add product information panels
- Implement shopping cart functionality
- Add more product varieties
- Include sound effects and background music
- Add VR support
- Implement multiplayer features
- Add seasonal decorations

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and add your own stores or features!

---

**Enjoy your virtual shopping experience! 🛍️**

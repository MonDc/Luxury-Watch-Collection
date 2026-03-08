# ⌚ Luxury Watch Collection SPA

A visually luxurious, fully responsive single-page application showcasing a premium collection of luxury watches. Built with **React**, **TypeScript**, and **styled-components** for an elegant, accessible, and performant user experience.

## ✨ Features

- **✅ Elegant Design**: Premium color palette (black, gold, silver, deep blue) with serif typography
- **✅ Fully Responsive**: Grid layout on desktop, swipeable carousel on mobile
- **✅ Interactive Components**: Smooth animations, hover effects, and transitions
- **✅ Rich Filtering**: Filter by brand, material, collection, and price range
- **✅ Sorting Options**: Sort by popularity, price, and release date
- **✅ Favorites System**: Add/remove watches from favorites
- **✅ Detailed Modal**: View comprehensive watch information
- **✅ Accessibility**: ARIA labels, keyboard navigation, focus management
- **✅ Loading States**: Animated skeleton loaders
- **✅ API Ready**: Easy backend integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
luxury-watch-collection/
├── src/
│   ├── components/
│   │   ├── WatchCard.tsx
│   │   ├── WatchModal.tsx
│   │   ├── Carousel.tsx
│   │   ├── FilterBar.tsx
│   │   ├── SortBar.tsx
│   │   └── SkeletonLoader.tsx
│   ├── data/
│   │   └── watches.json
│   ├── App.tsx
│   ├── theme.ts
│   ├── GlobalStyles.ts
│   └── index.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Design Features

### Color Palette
- **Background**: Deep Navy (#11151C)
- **Card**: Charcoal (#161925)
- **Gold**: #FFD700 (Accent)
- **Silver**: #DCDCDC (Text)
- **Blue**: #14213D (Accent)

### Typography
- **Primary**: Cormorant Garamond (serif) - Luxury feel
- **Secondary**: Montserrat (sans-serif) - Modern, clean

### Animations
- Smooth card hover effects
- Modal fade-in animations
- Loading skeleton shimmer
- Favorite toggle with rotation
- Carousel slide transitions

## 📊 Data Structure

```typescript
{
  id: number;
  brand: string;
  model: string;
  image: string;
  price: number;
  features: {
    movement: string;      // Automatic/Quartz
    material: string;      // Gold/Steel/etc
    waterResistance: string;
    releaseDate: string;   // YYYY-MM-DD
    collection: string;
  };
  popularity: number;      // 1-100
  description: string;
}
```

## 🔌 API Integration

To connect to a backend API, replace the JSON import in `App.tsx`:

```typescript
const [watchesData, setWatchesData] = useState<Watch[]>([]);

useEffect(() => {
  fetch('/api/watches')
    .then(res => res.json())
    .then(data => setWatchesData(data));
}, []);
```

## ♿ Accessibility

- ✅ ARIA labels on all interactive elements
- ✅ Keyboard navigation (Tab, Enter, ESC)
- ✅ Focus management in modals
- ✅ Semantic HTML structure
- ✅ Descriptive alt text for images
- ✅ WCAG AA color contrast

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (Carousel)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px (Grid)

## 🎯 Components Overview

### WatchCard
Individual watch display with hover animations and favorite toggle.

### WatchModal
Detailed view modal with full watch information.

### Carousel
Mobile-friendly carousel with navigation controls.

### FilterBar
Dynamic filters for brand, material, collection, and price.

### SortBar
Sort by popularity, price, or release date.

### SkeletonLoader
Animated loading placeholders.

## 🚀 Performance

- **Lazy Loading**: Images use `loading="lazy"`
- **Memoization**: Filtered/sorted watches cached
- **CSS-in-JS**: Optimized styled-components
- **Fast Dev**: Vite for instant HMR
- **Production Build**: Minified and optimized

## 🎭 UX Enhancements

- Loading skeleton animations
- Empty state messages
- Smooth transitions (200-420ms)
- Visual feedback on interactions
- Micro-interactions (star rotation, card lift)

## 🔮 Future Enhancements

- Wishlist persistence (localStorage/backend)
- Image gallery in modal
- Advanced search
- User reviews and ratings
- Watch comparison tool
- Dark/light theme toggle
- Internationalization (i18n)
- Price alerts

## 📄 License

MIT License - Free for personal and commercial use

## 💬 Support

For issues or questions, please open a GitHub issue.

---

**Made with ❤️ for luxury watch enthusiasts**# Luxury-Watch-Collection

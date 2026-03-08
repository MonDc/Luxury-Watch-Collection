import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Main App Component
 * Manages the state and layout of the luxury watch collection application
 * Handles filtering, sorting, favorites, and modal interactions
 */
import { useState, useMemo, useEffect } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import watchesData from './data/watches.json';
import { theme } from './theme';
import { GlobalStyles } from './GlobalStyles';
import FilterBar from './components/FilterBar';
import SortBar from './components/SortBar';
import WatchCard from './components/WatchCard';
import WatchModal from './components/WatchModal';
import Carousel from './components/Carousel';
import SkeletonLoader from './components/SkeletonLoader';
const AppWrapper = styled.div `
  max-width: 1300px;
  margin: 0 auto;
  padding: 32px 12px 72px 12px;

  @media (max-width: 768px) {
    padding: 24px 8px 60px 8px;
  }
`;
const Header = styled.header `
  text-align: center;
  margin-bottom: 12px;
  padding: 24px 0;
  border-bottom: 2px solid ${({ theme }) => theme.colors.gold + '22'};

  h1 {
    letter-spacing: 3px;
    font-family: ${({ theme }) => theme.fonts.primary};
    color: ${({ theme }) => theme.colors.gold};
    font-weight: 400;
    font-size: 2.5em;
    margin: 0;

    @media (max-width: 768px) {
      font-size: 1.8em;
      letter-spacing: 2px;
    }
  }

  p {
    color: ${({ theme }) => theme.colors.silver};
    margin: 8px 0 0 0;
    opacity: 0.8;
  }
`;
const Grid = styled.div `
  display: grid;
  grid-template-columns: ${({ isMobile }) => isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))'};
  gap: 36px;
  margin-top: 36px;

  @media (max-width: 768px) {
    gap: 24px;
    margin-top: 24px;
  }
`;
const EmptyState = styled.div `
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.colors.silver};

  p {
    font-size: 1.2em;
    margin: 0;
  }
`;
/**
 * Main application component
 * Orchestrates filtering, sorting, favorites, and modal state
 */
const App = () => {
    const [selectedWatch, setSelectedWatch] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [filters, setFilters] = useState({});
    const [sort, setSort] = useState("popularity");
    const [loading, setLoading] = useState(false);
    // Detect mobile viewport
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    // Filter and sort watches
    const filteredWatches = useMemo(() => {
        let watches = [...watchesData];
        // Apply filters
        if (filters.brand) {
            watches = watches.filter(w => w.brand === filters.brand);
        }
        if (filters.material) {
            watches = watches.filter(w => w.features.material === filters.material);
        }
        if (filters.collection) {
            watches = watches.filter(w => w.features.collection === filters.collection);
        }
        if (filters.minPrice !== undefined) {
            watches = watches.filter(w => w.price >= filters.minPrice);
        }
        if (filters.maxPrice !== undefined) {
            watches = watches.filter(w => w.price <= filters.maxPrice);
        }
        // Apply sorting
        switch (sort) {
            case "price-asc":
                watches.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                watches.sort((a, b) => b.price - a.price);
                break;
            case "popularity":
                watches.sort((a, b) => b.popularity - a.popularity);
                break;
            case "release":
                watches.sort((a, b) => new Date(b.features.releaseDate).getTime() -
                    new Date(a.features.releaseDate).getTime());
                break;
        }
        return watches;
    }, [filters, sort]);
    // Loading state animation
    useEffect(() => {
        setLoading(true);
        const timeout = setTimeout(() => setLoading(false), 600);
        return () => clearTimeout(timeout);
    }, [filters, sort]);
    // Toggle favorite status for a watch
    const toggleFavorite = (id) => {
        setFavorites(favs => favs.includes(id)
            ? favs.filter(f => f !== id)
            : [...favs, id]);
    };
    return (_jsxs(ThemeProvider, { theme: theme, children: [_jsx(GlobalStyles, {}), _jsxs(AppWrapper, { children: [_jsxs(Header, { children: [_jsx("h1", { children: "\u231A Luxury Watch Gallery" }), _jsx("p", { children: "Discover the finest timepieces from the world's most prestigious brands" })] }), _jsx(FilterBar, { watches: watchesData, filters: filters, onChange: setFilters }), _jsx(SortBar, { sort: sort, onChange: setSort }), loading ? (_jsx(SkeletonLoader, { count: isMobile ? 1 : 4 })) : filteredWatches.length === 0 ? (_jsxs(EmptyState, { children: [_jsx("p", { children: "No watches found matching your criteria." }), _jsx("p", { style: { fontSize: '0.9em', marginTop: '8px', opacity: 0.7 }, children: "Try adjusting your filters or search parameters." })] })) : isMobile ? (_jsx(Carousel, { items: filteredWatches, renderItem: w => (_jsx(WatchCard, { watch: w, onView: () => setSelectedWatch(w), onFavorite: () => toggleFavorite(w.id), isFavorite: favorites.includes(w.id) }, w.id)) })) : (_jsx(Grid, { isMobile: isMobile, role: "list", "aria-label": "Luxury watches collection", children: filteredWatches.map(w => (_jsx(WatchCard, { watch: w, onView: () => setSelectedWatch(w), onFavorite: () => toggleFavorite(w.id), isFavorite: favorites.includes(w.id) }, w.id))) })), selectedWatch && (_jsx(WatchModal, { watch: selectedWatch, onClose: () => setSelectedWatch(null), isFavorite: favorites.includes(selectedWatch.id), onFavorite: () => toggleFavorite(selectedWatch.id) }))] })] }));
};
export default App;

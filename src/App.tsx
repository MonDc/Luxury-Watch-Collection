/**
 * Main App Component
 * Manages the state and layout of the luxury watch collection application
 * Handles filtering, sorting, favorites, and modal interactions
 */
import React, { useState, useMemo, useEffect } from 'react';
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

// Type definition for watch object
interface Watch {
  id: number;
  brand: string;
  model: string;
  image: string;
  price: number;
  features: {
    movement: string;
    material: string;
    waterResistance: string;
    releaseDate: string;
    collection: string;
  };
  popularity: number;
  description: string;
}

const AppWrapper = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 32px 12px 72px 12px;

  @media (max-width: 768px) {
    padding: 24px 8px 60px 8px;
  }
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 12px;
  padding: 24px 0;
  border-bottom: 2px solid ${({theme}) => theme.colors.gold + '22'};

  h1 {
    letter-spacing: 3px;
    font-family: ${({theme}) => theme.fonts.primary};
    color: ${({theme}) => theme.colors.gold};
    font-weight: 400;
    font-size: 2.5em;
    margin: 0;

    @media (max-width: 768px) {
      font-size: 1.8em;
      letter-spacing: 2px;
    }
  }

  p {
    color: ${({theme}) => theme.colors.silver};
    margin: 8px 0 0 0;
    opacity: 0.8;
  }
`;

const Grid = styled.div<{isMobile: boolean}>`
  display: grid;
  grid-template-columns: ${({isMobile}) =>
    isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))'};
  gap: 36px;
  margin-top: 36px;

  @media (max-width: 768px) {
    gap: 24px;
    margin-top: 24px;
  }
`;

const EmptyState = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
  color: ${({theme}) => theme.colors.silver};

  p {
    font-size: 1.2em;
    margin: 0;
  }
`;

interface FilterState {
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  material?: string;
  collection?: string;
}

type SortType = "price-asc" | "price-desc" | "popularity" | "release";

/**
 * Main application component
 * Orchestrates filtering, sorting, favorites, and modal state
 */
const App: React.FC = () => {
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [filters, setFilters] = useState<FilterState>({});
  const [sort, setSort] = useState<SortType>("popularity");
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
    let watches = [...(watchesData as Watch[])];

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
      watches = watches.filter(w => w.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      watches = watches.filter(w => w.price <= filters.maxPrice!);
    }

    // Apply sorting
    switch(sort) {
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
        watches.sort((a, b) =>
          new Date(b.features.releaseDate).getTime() -
          new Date(a.features.releaseDate).getTime()
        );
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
  const toggleFavorite = (id: number) => {
    setFavorites(favs =>
      favs.includes(id)
        ? favs.filter(f => f !== id)
        : [...favs, id]
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AppWrapper>
        <Header>
          <h1>⌚ Luxury Watch Gallery</h1>
          <p>Discover the finest timepieces from the world's most prestigious brands</p>
        </Header>

        <FilterBar
          watches={watchesData as Watch[]}
          filters={filters}
          onChange={setFilters}
        />

        <SortBar sort={sort} onChange={setSort} />

        {loading ? (
          <SkeletonLoader count={isMobile ? 1 : 4} />
        ) : filteredWatches.length === 0 ? (
          <EmptyState>
            <p>No watches found matching your criteria.</p>
            <p style={{fontSize: '0.9em', marginTop: '8px', opacity: 0.7}}>
              Try adjusting your filters or search parameters.
            </p>
          </EmptyState>
        ) : isMobile ? (
          <Carousel
            items={filteredWatches}
            renderItem={w => (
              <WatchCard
                key={w.id}
                watch={w}
                onView={() => setSelectedWatch(w)}
                onFavorite={() => toggleFavorite(w.id)}
                isFavorite={favorites.includes(w.id)}
              />
            )}
          />
        ) : (
          <Grid isMobile={isMobile} role="list" aria-label="Luxury watches collection">
            {filteredWatches.map(w => (
              <WatchCard
                key={w.id}
                watch={w}
                onView={() => setSelectedWatch(w)}
                onFavorite={() => toggleFavorite(w.id)}
                isFavorite={favorites.includes(w.id)}
              />
            ))}
          </Grid>
        )}

        {selectedWatch && (
          <WatchModal
            watch={selectedWatch}
            onClose={() => setSelectedWatch(null)}
            isFavorite={favorites.includes(selectedWatch.id)}
            onFavorite={() => toggleFavorite(selectedWatch.id)}
          />
        )}
      </AppWrapper>
    </ThemeProvider>
  );
};

export default App;
/**
 * FilterBar Component
 * Provides filtering controls for brand, material, collection, and price range
 * Dynamically generates options from available watches
 */
import React from 'react';
import styled from 'styled-components';

const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 18px 32px;
  margin: 28px 0 6px 0;
  align-items: center;
  background: ${({theme}) => theme.colors.card};
  border-radius: 16px;
  padding: 20px 18px;
  box-shadow: 0 2px 16px -8px ${({theme}) => theme.colors.gold + '44'};

  @media (max-width: 768px) {
    gap: 12px 16px;
    padding: 16px 12px;
    font-size: 0.95em;
  }
`;

const Select = styled.select`
  font-size: 1em;
  padding: 8px 16px;
  font-family: ${({theme}) => theme.fonts.secondary};
  border: 1.5px solid ${({theme}) => theme.colors.gold + 'CC'};
  border-radius: 8px;
  background: ${({theme}) => theme.colors.card + 'E6'};
  color: ${({theme}) => theme.colors.gold};
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({theme}) => theme.colors.silver};
  }

  &:focus {
    outline: 2px dashed ${({theme}) => theme.colors.gold};
    outline-offset: 2px;
  }

  option {
    background: ${({theme}) => theme.colors.card};
    color: ${({theme}) => theme.colors.gold};
  }
`;

const PriceInput = styled.input`
  font-size: 1em;
  padding: 8px 12px;
  border: 1.5px solid ${({theme}) => theme.colors.gold + 'CC'};
  border-radius: 8px;
  background: ${({theme}) => theme.colors.card + 'E6'};
  color: ${({theme}) => theme.colors.text};
  font-family: ${({theme}) => theme.fonts.secondary};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({theme}) => theme.colors.silver};
  }

  &:focus {
    outline: 2px dashed ${({theme}) => theme.colors.gold};
    outline-offset: 2px;
    border-color: ${({theme}) => theme.colors.gold};
  }

  &::placeholder {
    color: ${({theme}) => theme.colors.silver + '66'};
  }
`;

const Label = styled.label`
  font-weight: 500;
  margin-right: 8px;
  color: ${({theme}) => theme.colors.silver};
  white-space: nowrap;
`;

function getUniqueValues(arr: string[]): string[] {
  return Array.from(new Set(arr.filter(i => i))).sort();
}

const getMaterials = (watches: any[]) => getUniqueValues(watches.map(w => w.features.material));
const getBrands = (watches: any[]) => getUniqueValues(watches.map(w => w.brand));
const getCollections = (watches: any[]) => getUniqueValues(watches.map(w => w.features.collection));

interface FilterBarProps {
  watches: any[];
  filters: {
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    material?: string;
    collection?: string;
  };
  onChange: (filters: any) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({watches, filters, onChange}) => {
  const handleFilterChange = (filterKey: string, value: any) => {
    onChange({
      ...filters,
      [filterKey]: value || undefined
    });
  };

  return (
    <Bar role="region" aria-label="Filter watches">
      <Label htmlFor="brand">Brand</Label>
      <Select
        id="brand"
        value={filters.brand || ''}
        onChange={e => handleFilterChange('brand', e.target.value)}
        aria-label="Filter by brand"
      >
        <option value="">All Brands</option>
        {getBrands(watches).map(b => (
          <option key={b} value={b}>{b}</option>
        ))}
      </Select>

      <Label htmlFor="material">Material</Label>
      <Select
        id="material"
        value={filters.material || ''}
        onChange={e => handleFilterChange('material', e.target.value)}
        aria-label="Filter by material"
      >
        <option value="">All Materials</option>
        {getMaterials(watches).map(m => (
          <option key={m} value={m}>{m}</option>
        ))}
      </Select>

      <Label htmlFor="collection">Collection</Label>
      <Select
        id="collection"
        value={filters.collection || ''}
        onChange={e => handleFilterChange('collection', e.target.value)}
        aria-label="Filter by collection"
      >
        <option value="">All Collections</option>
        {getCollections(watches).map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </Select>

      <Label htmlFor="minPrice">Price Range</Label>
      <PriceInput
        id="minPrice"
        type="number"
        placeholder="Min"
        min={0}
        value={filters.minPrice || ''}
        onChange={e => handleFilterChange('minPrice', e.target.value ? +e.target.value : undefined)}
        aria-label="Filter by minimum price"
        style={{width: 80}}
      />

      <span style={{color: '#DCDCDC'}}>-</span>

      <PriceInput
        id="maxPrice"
        type="number"
        placeholder="Max"
        min={0}
        value={filters.maxPrice || ''}
        onChange={e => handleFilterChange('maxPrice', e.target.value ? +e.target.value : undefined)}
        aria-label="Filter by maximum price"
        style={{width: 80}}
      />
    </Bar>
  );
};

export default FilterBar;
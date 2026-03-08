/**
 * SortBar Component
 * Provides sorting controls for watch collection
 * Supports sorting by popularity, price, and release date
 */
import React from 'react';
import styled from 'styled-components';

const Bar = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 14px;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
    margin-bottom: 12px;
    font-size: 0.95em;
  }
`;

const Label = styled.label`
  color: ${({theme}) => theme.colors.accent};
  font-weight: 500;
  white-space: nowrap;
`;

const Select = styled.select`
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 1em;
  border: 1.5px solid ${({theme}) => theme.colors.gold + 'CC'};
  background: ${({theme}) => theme.colors.card + 'E6'};
  color: ${({theme}) => theme.colors.gold};
  font-family: ${({theme}) => theme.fonts.secondary};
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

type SortType = "price-asc" | "price-desc" | "popularity" | "release";

interface SortBarProps {
  sort: SortType;
  onChange: (sort: SortType) => void;
}

const SortBar: React.FC<SortBarProps> = ({sort, onChange}) => (
  <Bar role="region" aria-label="Sort watches">
    <Label htmlFor="sort">Sort by:</Label>
    <Select
      id="sort"
      value={sort}
      onChange={e => onChange(e.target.value as SortType)}
      aria-label="Sort watches by"
    >
      <option value="popularity">Most Popular</option>
      <option value="price-asc">Price (Low → High)</option>
      <option value="price-desc">Price (High → Low)</option>
      <option value="release">Newest Release</option>
    </Select>
  </Bar>
);

export default SortBar;
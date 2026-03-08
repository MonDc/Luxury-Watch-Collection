import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styled from 'styled-components';
const Bar = styled.div `
  display: flex;
  flex-wrap: wrap;
  gap: 18px 32px;
  margin: 28px 0 6px 0;
  align-items: center;
  background: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 20px 18px;
  box-shadow: 0 2px 16px -8px ${({ theme }) => theme.colors.gold + '44'};

  @media (max-width: 768px) {
    gap: 12px 16px;
    padding: 16px 12px;
    font-size: 0.95em;
  }
`;
const Select = styled.select `
  font-size: 1em;
  padding: 8px 16px;
  font-family: ${({ theme }) => theme.fonts.secondary};
  border: 1.5px solid ${({ theme }) => theme.colors.gold + 'CC'};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.card + 'E6'};
  color: ${({ theme }) => theme.colors.gold};
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.silver};
  }

  &:focus {
    outline: 2px dashed ${({ theme }) => theme.colors.gold};
    outline-offset: 2px;
  }

  option {
    background: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.gold};
  }
`;
const PriceInput = styled.input `
  font-size: 1em;
  padding: 8px 12px;
  border: 1.5px solid ${({ theme }) => theme.colors.gold + 'CC'};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.card + 'E6'};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.secondary};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.silver};
  }

  &:focus {
    outline: 2px dashed ${({ theme }) => theme.colors.gold};
    outline-offset: 2px;
    border-color: ${({ theme }) => theme.colors.gold};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.silver + '66'};
  }
`;
const Label = styled.label `
  font-weight: 500;
  margin-right: 8px;
  color: ${({ theme }) => theme.colors.silver};
  white-space: nowrap;
`;
function getUniqueValues(arr) {
    return Array.from(new Set(arr.filter(i => i))).sort();
}
const getMaterials = (watches) => getUniqueValues(watches.map(w => w.features.material));
const getBrands = (watches) => getUniqueValues(watches.map(w => w.brand));
const getCollections = (watches) => getUniqueValues(watches.map(w => w.features.collection));
const FilterBar = ({ watches, filters, onChange }) => {
    const handleFilterChange = (filterKey, value) => {
        onChange({
            ...filters,
            [filterKey]: value || undefined
        });
    };
    return (_jsxs(Bar, { role: "region", "aria-label": "Filter watches", children: [_jsx(Label, { htmlFor: "brand", children: "Brand" }), _jsxs(Select, { id: "brand", value: filters.brand || '', onChange: e => handleFilterChange('brand', e.target.value), "aria-label": "Filter by brand", children: [_jsx("option", { value: "", children: "All Brands" }), getBrands(watches).map(b => (_jsx("option", { value: b, children: b }, b)))] }), _jsx(Label, { htmlFor: "material", children: "Material" }), _jsxs(Select, { id: "material", value: filters.material || '', onChange: e => handleFilterChange('material', e.target.value), "aria-label": "Filter by material", children: [_jsx("option", { value: "", children: "All Materials" }), getMaterials(watches).map(m => (_jsx("option", { value: m, children: m }, m)))] }), _jsx(Label, { htmlFor: "collection", children: "Collection" }), _jsxs(Select, { id: "collection", value: filters.collection || '', onChange: e => handleFilterChange('collection', e.target.value), "aria-label": "Filter by collection", children: [_jsx("option", { value: "", children: "All Collections" }), getCollections(watches).map(c => (_jsx("option", { value: c, children: c }, c)))] }), _jsx(Label, { htmlFor: "minPrice", children: "Price Range" }), _jsx(PriceInput, { id: "minPrice", type: "number", placeholder: "Min", min: 0, value: filters.minPrice || '', onChange: e => handleFilterChange('minPrice', e.target.value ? +e.target.value : undefined), "aria-label": "Filter by minimum price", style: { width: 80 } }), _jsx("span", { style: { color: '#DCDCDC' }, children: "-" }), _jsx(PriceInput, { id: "maxPrice", type: "number", placeholder: "Max", min: 0, value: filters.maxPrice || '', onChange: e => handleFilterChange('maxPrice', e.target.value ? +e.target.value : undefined), "aria-label": "Filter by maximum price", style: { width: 80 } })] }));
};
export default FilterBar;

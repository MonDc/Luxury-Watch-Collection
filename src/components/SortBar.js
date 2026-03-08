import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styled from 'styled-components';
const Bar = styled.div `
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
const Label = styled.label `
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 500;
  white-space: nowrap;
`;
const Select = styled.select `
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 1em;
  border: 1.5px solid ${({ theme }) => theme.colors.gold + 'CC'};
  background: ${({ theme }) => theme.colors.card + 'E6'};
  color: ${({ theme }) => theme.colors.gold};
  font-family: ${({ theme }) => theme.fonts.secondary};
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
const SortBar = ({ sort, onChange }) => (_jsxs(Bar, { role: "region", "aria-label": "Sort watches", children: [_jsx(Label, { htmlFor: "sort", children: "Sort by:" }), _jsxs(Select, { id: "sort", value: sort, onChange: e => onChange(e.target.value), "aria-label": "Sort watches by", children: [_jsx("option", { value: "popularity", children: "Most Popular" }), _jsx("option", { value: "price-asc", children: "Price (Low \u2192 High)" }), _jsx("option", { value: "price-desc", children: "Price (High \u2192 Low)" }), _jsx("option", { value: "release", children: "Newest Release" })] })] }));
export default SortBar;

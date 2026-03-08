import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styled from 'styled-components';
const Card = styled.div `
  background: ${({ theme }) => theme.colors.card};
  border-radius: 20px;
  padding: 18px 18px 22px 18px;
  box-shadow: 0 12px 46px -18px ${({ theme }) => theme.colors.shadow};
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  position: relative;
  overflow: hidden;
  cursor: pointer;

  &:hover, &:focus-within {
    box-shadow: 0 24px 80px -16px ${({ theme }) => theme.colors.gold + '99'};
    transform: translateY(-2px) scale(1.025);
  }

  &:focus {
    outline: 2px dashed ${({ theme }) => theme.colors.gold};
    outline-offset: 4px;
  }
`;
const Image = styled.img `
  width: 100%; 
  aspect-ratio: 1/1; 
  object-fit: contain;
  display: block;
  border-radius: 16px;
  background: linear-gradient(
    130deg,
    ${({ theme }) => theme.colors.silver + '11'},
    ${({ theme }) => theme.colors.gold + '05'} 95%
  );
  margin-bottom: 16px;
  box-shadow: 0 4px 24px -8px ${({ theme }) => theme.colors.gold + '50'};
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.08);
  }
`;
const Title = styled.h2 `
  margin: 0 0 5px 0;
  color: ${({ theme }) => theme.colors.gold};
  font-size: 1.25rem;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: 500;
  letter-spacing: 1px;
`;
const Price = styled.span `
  color: ${({ theme }) => theme.colors.accent};
  font-size: 1.1rem;
  font-weight: bold;
  letter-spacing: 1px;
  margin-bottom: 14px;
  display: block;
`;
const Features = styled.div `
  font-size: 0.95em;
  color: ${({ theme }) => theme.colors.silver};
  display: flex;
  flex-wrap: wrap;
  gap: 5px 16px;
  margin-bottom: 10px;
  opacity: 0.85;

  span {
    white-space: nowrap;
  }

  b {
    color: ${({ theme }) => theme.colors.gold};
    font-weight: 600;
  }
`;
const Button = styled.button `
  border: none;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.gold},
    ${({ theme }) => theme.colors.blue + 'A2'} 95%
  );
  border-radius: 12px;
  color: #111;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-weight: 500;
  padding: 10px 24px;
  margin-top: 10px;
  cursor: pointer;
  font-size: 1.07em;
  box-shadow: 0 2px 10px -6px ${({ theme }) => theme.colors.gold + '99'};
  transition: background 0.24s ease, color 0.24s ease, transform 0.2s ease;

  &:hover, &:focus {
    background: ${({ theme }) => theme.colors.gold};
    color: ${({ theme }) => theme.colors.blue};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.blue};
  }
`;
const Favorite = styled.button `
  background: none;
  border: none;
  cursor: pointer;
  position: absolute;
  top: 24px;
  right: 16px;
  font-size: 1.8rem;
  transition: transform 0.25s ease;
  color: ${({ active, theme }) => active ? theme.colors.gold : theme.colors.silver + '99'};
  z-index: 2;
  padding: 4px;

  &:hover {
    transform: scale(1.2) rotate(-24deg);
  }

  &:focus {
    outline: 2px dashed ${({ theme }) => theme.colors.gold};
    outline-offset: 2px;
  }

  &:active {
    transform: scale(1.1) rotate(-18deg);
  }
`;
/**
 * Renders a watch card with image, details, and interactive elements
 */
const WatchCard = ({ watch, onView, onFavorite, isFavorite }) => (_jsxs(Card, { tabIndex: 0, "aria-label": `${watch.brand} ${watch.model}, priced at $${watch.price.toLocaleString()}`, role: "listitem", children: [_jsx(Favorite, { active: isFavorite, "aria-pressed": isFavorite, "aria-label": isFavorite ? "Remove from favorites" : "Add to favorites", onClick: e => {
                e.stopPropagation();
                onFavorite();
            }, tabIndex: 0, title: isFavorite ? "Remove from favorites" : "Add to favorites", children: isFavorite ? "★" : "☆" }), _jsx(Image, { src: watch.image, alt: `${watch.brand} ${watch.model} luxury watch`, loading: "lazy" }), _jsxs(Title, { children: [watch.brand, _jsx("span", { style: { fontWeight: 300, color: "#BCA06A", marginLeft: '0.5em' }, children: watch.model })] }), _jsxs(Price, { children: ["$", watch.price.toLocaleString()] }), _jsxs(Features, { children: [_jsxs("span", { children: [_jsx("b", { children: "Movement:" }), " ", watch.features.movement] }), _jsxs("span", { children: [_jsx("b", { children: "Material:" }), " ", watch.features.material] }), _jsxs("span", { children: [_jsx("b", { children: "WR:" }), " ", watch.features.waterResistance] })] }), _jsx(Button, { onClick: onView, "aria-label": `View details for ${watch.brand} ${watch.model}`, children: "View Details" })] }));
export default WatchCard;

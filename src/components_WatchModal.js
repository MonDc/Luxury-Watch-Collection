import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * WatchModal Component
 * Displays detailed information about a selected watch in a modal overlay
 * Includes escape key handling and focus management for accessibility
 */
import { useEffect, useRef } from 'react';
import styled from 'styled-components';
const Overlay = styled.div `
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(10, 15, 30, 0.84);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.38s ease;
  backdrop-filter: blur(4px);

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;
const Modal = styled.div `
  background: linear-gradient(
    100deg,
    ${({ theme }) => theme.colors.card} 90%,
    ${({ theme }) => theme.colors.gold + '09'} 100%
  );
  border-radius: 36px;
  box-shadow: 0 16px 60px -24px ${({ theme }) => theme.colors.gold + 'DD'};
  max-width: 525px;
  width: 95vw;
  max-height: 90vh;
  padding: 36px 32px;
  position: relative;
  animation: popupIn 0.33s cubic-bezier(0.8, 0.1, 0.3, 1.2);
  display: flex;
  flex-direction: column;
  gap: 18px;
  overflow-y: auto;

  @keyframes popupIn {
    from {
      transform: scale(0.8) translateY(60px);
      opacity: 0;
    }
    to {
      transform: none;
      opacity: 1;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
    border-radius: 24px;
    padding: 24px 20px;
    gap: 12px;
  }
`;
const Close = styled.button `
  position: absolute;
  top: 18px;
  right: 24px;
  background: none;
  border: none;
  font-size: 2em;
  color: ${({ theme }) => theme.colors.silver};
  cursor: pointer;
  transition: color 0.2s ease;
  padding: 4px 8px;
  line-height: 1;

  &:hover {
    color: ${({ theme }) => theme.colors.gold};
  }

  &:focus {
    outline: 2px dashed ${({ theme }) => theme.colors.gold};
    outline-offset: 2px;
  }
`;
const MainImage = styled.img `
  width: 78%;
  margin: 0 auto;
  display: block;
  border-radius: 20px;
  background: ${({ theme }) => theme.colors.blue + '15'};
  box-shadow: 0 2px 36px -10px ${({ theme }) => theme.colors.gold + '66'};

  @media (max-width: 768px) {
    width: 85%;
  }
`;
const Content = styled.div `
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 1.08em;
  margin-top: 12px;

  h2 {
    margin: 0 0 16px 0;
    font-size: 1.5em;
    color: ${({ theme }) => theme.colors.gold};
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;
const Label = styled.strong `
  color: ${({ theme }) => theme.colors.gold};
  font-family: inherit;
  font-weight: 600;
`;
const Row = styled.div `
  margin: 8px 0;
  line-height: 1.6;
`;
const Description = styled.p `
  margin-top: 18px;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.silver};
  opacity: 0.9;
`;
const Favorite = styled.button `
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.45em;
  color: ${({ active, theme }) => active ? theme.colors.gold : theme.colors.silver + '99'};
  transition: transform 0.21s ease;
  padding: 4px;
  line-height: 1;

  &:hover {
    transform: scale(1.18) rotate(-13deg);
  }

  &:focus {
    outline: 2px dashed ${({ theme }) => theme.colors.gold};
    outline-offset: 2px;
  }

  &:active {
    transform: scale(1.1) rotate(-8deg);
  }
`;
/**
 * Renders a detailed modal view of a watch
 * Handles keyboard navigation and focus management
 */
const WatchModal = ({ watch, onClose, isFavorite, onFavorite }) => {
    const closeBtnRef = useRef(null);
    // Focus management and keyboard handling
    useEffect(() => {
        closeBtnRef.current?.focus();
        const handleKey = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);
    return (_jsx(Overlay, { role: "dialog", "aria-modal": "true", tabIndex: -1, onClick: onClose, "aria-labelledby": `modal-title-${watch.id}`, children: _jsxs(Modal, { onClick: e => e.stopPropagation(), children: [_jsx(Close, { ref: closeBtnRef, onClick: onClose, "aria-label": "Close modal (Press ESC)", title: "Close (ESC)", children: "\u00D7" }), _jsx(MainImage, { src: watch.image, alt: `${watch.brand} ${watch.model} luxury watch` }), _jsxs(Content, { children: [_jsxs("h2", { id: `modal-title-${watch.id}`, children: [watch.brand, _jsx("span", { style: { fontWeight: 400, color: "#BCA06A" }, children: watch.model }), _jsx(Favorite, { onClick: onFavorite, "aria-pressed": isFavorite, active: isFavorite, "aria-label": isFavorite ? "Remove from favorites" : "Add to favorites", tabIndex: 0, title: isFavorite ? "Remove from favorites" : "Add to favorites", children: isFavorite ? "★" : "☆" })] }), _jsxs(Row, { children: [_jsx(Label, { children: "Price:" }), " $", watch.price.toLocaleString()] }), _jsxs(Row, { children: [_jsx(Label, { children: "Movement:" }), " ", watch.features.movement] }), _jsxs(Row, { children: [_jsx(Label, { children: "Material:" }), " ", watch.features.material] }), _jsxs(Row, { children: [_jsx(Label, { children: "Water Resistance:" }), " ", watch.features.waterResistance] }), _jsxs(Row, { children: [_jsx(Label, { children: "Collection:" }), " ", watch.features.collection] }), _jsxs(Row, { children: [_jsx(Label, { children: "Released:" }), " ", watch.features.releaseDate] }), _jsx(Description, { children: watch.description })] })] }) }));
};
export default WatchModal;

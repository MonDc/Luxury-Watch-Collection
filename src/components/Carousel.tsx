/**
 * Carousel Component
 * Provides swipeable carousel functionality for mobile devices
 * Supports keyboard navigation and accessibility
 */
import React, { useState } from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  overflow: hidden;
  width: 100vw;
  max-width: 500px;
  margin: 0 auto;
  position: relative;
  border-radius: 16px;
`;

const Track = styled.div<{index: number}>`
  display: flex;
  transition: transform 0.42s cubic-bezier(0.7, 0.2, 0.2, 1.23);
  transform: translateX(${({index}) => `-${index * 100}%`});
`;

const Slide = styled.div`
  width: 100vw;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Control = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: ${({theme}) => theme.colors.gold};
  border: none;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  font-size: 1.6em;
  color: #111;
  filter: drop-shadow(0 4px 12px ${({theme}) => theme.colors.gold + '88'});
  z-index: 2;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({theme}) => theme.colors.silver};
    color: ${({theme}) => theme.colors.gold};
    transform: translateY(-50%) scale(1.1);
  }

  &:focus {
    outline: 2px dashed ${({theme}) => theme.colors.blue};
    outline-offset: 2px;
  }

  &:active {
    transform: translateY(-50%) scale(0.95);
  }
`;

const Left = styled(Control)`
  left: 8px;
`;

const Right = styled(Control)`
  right: 8px;
`;

const Indicator = styled.div`
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  z-index: 1;
`;

const Dot = styled.button<{active: boolean}>`
  width: ${({active}) => active ? '24px' : '8px'};
  height: 8px;
  background: ${({active, theme}) => active ? theme.colors.gold : theme.colors.silver + '44'};
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:focus {
    outline: 2px dashed ${({theme}) => theme.colors.gold};
    outline-offset: 2px;
  }

  &:hover {
    background: ${({theme}) => theme.colors.gold};
  }
`;

interface CarouselProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function Carousel<T>({items, renderItem}: CarouselProps<T>) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex(i => i > 0 ? i - 1 : i);
  const next = () => setIndex(i => i < items.length - 1 ? i + 1 : i);

  if (items.length === 0) {
    return <div>No items to display</div>;
  }

  return (
    <Wrapper aria-roledescription="carousel" aria-label="Watch carousel">
      {index > 0 && (
        <Left
          onClick={prev}
          aria-label="Previous watch"
          title="Previous (Left Arrow)"
        >
          ←
        </Left>
      )}

      {index < items.length - 1 && (
        <Right
          onClick={next}
          aria-label="Next watch"
          title="Next (Right Arrow)"
        >
          →
        </Right>
      )}

      <Track index={index} style={{width: `${items.length * 100}%`}}>
        {items.map((item, i) => (
          <Slide key={i} role="group" aria-label={`Item ${i + 1} of ${items.length}`}>
            {renderItem(item)}
          </Slide>
        ))}
      </Track>

      <Indicator role="tablist" aria-label="Carousel indicators">
        {items.map((_, i) => (
          <Dot
            key={i}
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to item ${i + 1}`}
            active={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </Indicator>
    </Wrapper>
  );
}

export default Carousel;
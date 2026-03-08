/**
 * SkeletonLoader Component
 * Displays animated skeleton placeholders while data is loading
 * Improves perceived performance and user experience
 */
import React from 'react';
import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% {
    background-position: -300px 0;
  }
  100% {
    background-position: 300px 0;
  }
`;

const SkeletonPlaceholder = styled.div`
  background: #222 linear-gradient(
    90deg,
    #222 35%,
    #393B41 50%,
    #222 65%
  );
  background-size: 600px 100%;
  animation: ${shimmer} 1.25s linear infinite;
  border-radius: 20px;
  margin-bottom: 22px;
  min-height: 400px;
`;

interface SkeletonLoaderProps {
  count: number;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({count}) => (
  <>
    {Array(count).fill(0).map((_, i) => (
      <SkeletonPlaceholder
        key={i}
        role="status"
        aria-label="Loading watch card"
      />
    ))}
  </>
);

export default SkeletonLoader;
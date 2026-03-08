import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import styled, { keyframes } from 'styled-components';
const shimmer = keyframes `
  0% {
    background-position: -300px 0;
  }
  100% {
    background-position: 300px 0;
  }
`;
const SkeletonPlaceholder = styled.div `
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
const SkeletonLoader = ({ count }) => (_jsx(_Fragment, { children: Array(count).fill(0).map((_, i) => (_jsx(SkeletonPlaceholder, { role: "status", "aria-label": "Loading watch card" }, i))) }));
export default SkeletonLoader;

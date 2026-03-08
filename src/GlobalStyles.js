/**
 * Global styling for the entire application
 * Sets up base styles, colors, and typography
 */
import { createGlobalStyle } from 'styled-components';
export const GlobalStyles = createGlobalStyle `
  body {
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.primary};
    margin: 0;
    padding: 0;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  * {
    box-sizing: border-box;
  }

  *::before,
  *::after {
    box-sizing: border-box;
  }

  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.background};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.gold};
    border-radius: 5px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.silver};
  }

  ::selection {
    background: ${({ theme }) => theme.colors.gold};
    color: #11151C;
  }

  a {
    color: ${({ theme }) => theme.colors.gold};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  button {
    font-family: inherit;
  }

  input, select {
    font-family: ${({ theme }) => theme.fonts.secondary};
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.primary};
  }

  p {
    margin: 0;
  }
`;

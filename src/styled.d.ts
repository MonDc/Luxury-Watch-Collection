import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      background: string;
      card: string;
      gold: string;
      silver: string;
      blue: string;
      text: string;
      accent: string;
      shadow: string;
    };
    fonts: {
      primary: string;
      secondary: string;
    };
    breakpoints: {
      mobile: number;
      tablet: number;
      desktop: number;
    };
  }
}
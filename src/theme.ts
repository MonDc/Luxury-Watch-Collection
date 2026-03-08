/**
 * Theme configuration for the luxury watch application
 * Contains color palette, typography, and design tokens
 */
export const theme = {
  colors: {
    background: "#11151C",      // Deep navy background
    card: "#161925",            // Card background
    gold: "#FFD700",            // Accent gold
    silver: "#DCDCDC",          // Light silver
    blue: "#14213D",            // Deep blue
    text: "#ECECEC",            // Primary text
    accent: "#A67C52",          // Warm accent for prices
    shadow: "rgba(30,30,40,0.12)", // Subtle shadow
  },
  fonts: {
    primary: "'Cormorant Garamond', serif",    // Luxury serif
    secondary: "'Montserrat', sans-serif",     // Clean sans-serif
  },
  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
  }
}
import { alpha, createTheme } from '@mui/material/styles';

const headingFont = '"Playfair Display", Georgia, "Times New Roman", serif';
const bodyFont = '"Karla", "Segoe UI", Roboto, Arial, sans-serif';

const theme = createTheme({
  palette: {
    primary: {
      light: '#E07A4F',
      main: '#B4441B',
      dark: '#8A3214',
      contrastText: '#FFFFFF',
    },
    secondary: {
      light: '#7A9A57',
      main: '#4D6B2F',
      dark: '#36501F',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#B42318',
    },
    background: {
      default: '#FFF8F0',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2B211C',
      secondary: '#6B5D54',
    },
    divider: '#EADFD3',
  },

  shape: {
    borderRadius: 12,
  },

  spacing: 8,

  typography: {
    fontFamily: bodyFont,
    fontSize: 16,
    h1: { fontFamily: headingFont, fontWeight: 700, fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 1.15 },
    h2: { fontFamily: headingFont, fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: 1.2 },
    h3: { fontFamily: headingFont, fontWeight: 700, fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', lineHeight: 1.25 },
    h4: { fontFamily: headingFont, fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.3 },
    h5: { fontFamily: headingFont, fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.35 },
    h6: { fontFamily: headingFont, fontWeight: 600, fontSize: '1.1rem', lineHeight: 1.4 },
    subtitle1: { fontWeight: 600, lineHeight: 1.5 },
    body1: { fontSize: '1rem', lineHeight: 1.65 },
    body2: { fontSize: '0.9375rem', lineHeight: 1.6 },
    button: { fontWeight: 700, textTransform: 'none', letterSpacing: 0.2 },
    overline: { fontWeight: 700, letterSpacing: 1.5 },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          WebkitFontSmoothing: 'antialiased',
        },
        ':focus-visible': {
          outline: '3px solid #B4441B',
          outlineOffset: 2,
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },

    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 16,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: `0 1px 2px ${alpha(theme.palette.text.primary, 0.06)}`,
          transition: 'transform 200ms ease-out, box-shadow 200ms ease-out',
        }),
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          minHeight: 44,
          paddingInline: 20,
        },
        sizeLarge: {
          minHeight: 52,
          paddingInline: 28,
          fontSize: '1.05rem',
        },
      },
    },

    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: 'inherit',
      },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: alpha(theme.palette.background.default, 0.92),
          backdropFilter: 'blur(8px)',
          borderBottom: `1px solid ${theme.palette.divider}`,
          color: theme.palette.text.primary,
        }),
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 999,
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 12,
          backgroundColor: theme.palette.background.paper,
        }),
      },
    },
  },
});

export default theme;

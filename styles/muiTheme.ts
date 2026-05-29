'use client'
import { createTheme } from '@mui/material/styles'
import { tokens, fontStack } from './tokens'

// Re-export tokens for any client component that imports from here.
// NOTE: server components must import from '@/styles/tokens' directly —
// reading props off a 'use client' module from the server is not allowed.
export { tokens }

const font = fontStack

const theme = createTheme({
  palette: {
    mode: 'light',
    primary:    { main: tokens.primary, light: '#374151', dark: '#000000', contrastText: tokens.textOnDark },
    secondary:  { main: tokens.textSecondary, contrastText: tokens.textOnDark },
    background: { default: tokens.background, paper: tokens.surface },
    text:       { primary: tokens.textPrimary, secondary: tokens.textSecondary, disabled: tokens.textDisabled },
    success:    { main: tokens.success },
    error:      { main: tokens.error },
    warning:    { main: tokens.warning },
    info:       { main: tokens.info },
    divider:    tokens.border,
  },

  typography: {
    fontFamily: font,
    h1: { fontFamily: font, fontSize: 'clamp(56px, 9vw, 96px)', fontWeight: 300, lineHeight: 1.0,  letterSpacing: '-0.05em' },
    h2: { fontFamily: font, fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 300, lineHeight: 1.05, letterSpacing: '-0.04em' },
    h3: { fontFamily: font, fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 400, lineHeight: 1.1,  letterSpacing: '-0.03em' },
    h4: { fontFamily: font, fontSize: '24px', fontWeight: 500, lineHeight: 1.3, letterSpacing: '-0.01em' },
    h5: { fontFamily: font, fontSize: '20px', fontWeight: 500, lineHeight: 1.4 },
    h6: { fontFamily: font, fontSize: '16px', fontWeight: 500, lineHeight: 1.5 },
    body1:    { fontFamily: font, fontSize: '18px', fontWeight: 400, lineHeight: '28px' },
    body2:    { fontFamily: font, fontSize: '14px', fontWeight: 400, lineHeight: '20px' },
    button:   { fontFamily: font, textTransform: 'none', fontWeight: 500, fontSize: '14px', letterSpacing: '0' },
    caption:  { fontFamily: font, fontSize: '12px', color: tokens.textMuted, lineHeight: '16px' },
    overline: { fontFamily: font, fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: tokens.textSecondary, lineHeight: '14px' },
  },

  spacing: 4,
  shape: { borderRadius: 0 },

  components: {
    MuiCssBaseline: {
      styleOverrides: `
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          background-color: ${tokens.background};
          color: ${tokens.textPrimary};
          font-family: ${font};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          overflow-x: hidden;
        }
        a { color: inherit; text-decoration: none; }
        img, video { max-width: 100%; height: auto; display: block; }
        :focus-visible { outline: 2px solid ${tokens.primary}; outline-offset: 3px; }
        ::selection { background-color: rgba(17,24,39,0.18); color: ${tokens.textPrimary}; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: ${tokens.background}; }
        ::-webkit-scrollbar-thumb { background: ${tokens.borderStrong}; }
        ::-webkit-scrollbar-thumb:hover { background: ${tokens.textMuted}; }
      `,
    },

    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          fontFamily: font,
          textTransform: 'none',
          borderRadius: 0,
          fontWeight: 500,
          fontSize: '14px',
          padding: '14px 22px',
          minHeight: '46px',
          transition: 'background-color 200ms ease, color 200ms ease, border-color 200ms ease, opacity 200ms ease',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        contained: {
          backgroundColor: tokens.surfaceDark,
          color: tokens.textOnDark,
          '&:hover': { backgroundColor: '#000000', boxShadow: 'none' },
        },
        outlined: {
          borderWidth: '1px',
          borderColor: tokens.borderStrong,
          color: tokens.textPrimary,
          backgroundColor: 'transparent',
          '&:hover': { borderColor: tokens.primary, backgroundColor: 'rgba(17,24,39,0.04)' },
        },
        text: {
          color: tokens.textSecondary,
          padding: 0,
          minHeight: 'auto',
          '&:hover': { backgroundColor: 'transparent', color: tokens.primary },
        },
        sizeLarge: { padding: '16px 28px', fontSize: '15px', minHeight: '52px' },
        sizeSmall: { padding: '8px 14px', fontSize: '12px', minHeight: '34px' },
      },
    },

    MuiTextField: { defaultProps: { variant: 'outlined' } },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          fontFamily: font,
          backgroundColor: tokens.surface,
          borderRadius: 0,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: tokens.borderStrong },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: tokens.textSecondary },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: tokens.primary, borderWidth: '1px' },
        },
        input: {
          fontFamily: font, color: tokens.textPrimary, padding: '14px 16px', fontSize: '14px',
          '&::placeholder': { color: tokens.textDisabled, opacity: 1 },
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: font,
          color: tokens.textMuted,
          fontSize: '14px',
          '&.Mui-focused': { color: tokens.primary },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.surface,
          borderRadius: 0,
          border: `1px solid ${tokens.border}`,
          backgroundImage: 'none',
          boxShadow: 'none',
        },
      },
    },

    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.primary,
          color: tokens.textOnDark,
          fontWeight: 600,
          fontFamily: font,
          borderRadius: 0,
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: font,
          backgroundColor: 'rgba(17,24,39,0.04)',
          color: tokens.textSecondary,
          borderRadius: 0,
          fontSize: '12px',
          fontWeight: 400,
          height: '26px',
          border: `1px solid ${tokens.border}`,
        },
        colorPrimary: { backgroundColor: tokens.tertiaryDim, color: tokens.tertiary, borderColor: 'rgba(234,88,12,0.18)' },
      },
    },

    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none', backgroundColor: tokens.surface, borderRadius: 0 } },
    },

    MuiDialog: {
      styleOverrides: {
        paper: { backgroundColor: tokens.surface, borderRadius: 0, border: `1px solid ${tokens.border}` },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: font,
          borderColor: tokens.border,
          color: tokens.textSecondary,
          fontSize: '14px',
          padding: '14px 16px',
        },
        head: {
          fontWeight: 500,
          fontSize: '11px',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          backgroundColor: 'rgba(17,24,39,0.02)',
          color: tokens.textMuted,
        },
      },
    },

    MuiTableRow: {
      styleOverrides: { root: { '&:hover': { backgroundColor: 'rgba(17,24,39,0.02)' } } },
    },

    MuiTabs: {
      styleOverrides: { indicator: { backgroundColor: tokens.primary, height: 1 } },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: font,
          textTransform: 'none',
          fontSize: '14px',
          fontWeight: 400,
          color: tokens.textMuted,
          '&.Mui-selected': { color: tokens.primary, fontWeight: 500 },
        },
      },
    },

    MuiDivider:  { styleOverrides: { root: { borderColor: tokens.border } } },
    MuiSkeleton: { styleOverrides: { root: { backgroundColor: 'rgba(17,24,39,0.06)', borderRadius: 0 } } },
    MuiAlert:    { styleOverrides: { root: { fontFamily: font, borderRadius: 0, fontSize: '14px' } } },
    MuiMenu:     { styleOverrides: { paper: { backgroundColor: tokens.surface, border: `1px solid ${tokens.border}`, borderRadius: 0 } } },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: font,
          fontSize: '14px',
          color: tokens.textSecondary,
          '&:hover': { backgroundColor: 'rgba(17,24,39,0.04)' },
          '&.Mui-selected': { backgroundColor: 'rgba(17,24,39,0.06)', color: tokens.primary },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          '&.Mui-checked': { color: tokens.primary, '& + .MuiSwitch-track': { backgroundColor: tokens.primary } },
        },
      },
    },
    MuiBreadcrumbs: { styleOverrides: { separator: { color: tokens.textDisabled } } },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: font,
          backgroundColor: tokens.surfaceDark,
          color: tokens.textOnDark,
          fontSize: '12px',
          borderRadius: 0,
        },
        arrow: { color: tokens.surfaceDark },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          color: tokens.textSecondary,
          '&:hover': { backgroundColor: 'rgba(17,24,39,0.04)', color: tokens.primary },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: { root: { boxShadow: 'none', borderRadius: 0 } },
    },
    MuiDrawer: {
      styleOverrides: { paper: { borderRadius: 0 } },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
      },
    },
  },
})

export default theme

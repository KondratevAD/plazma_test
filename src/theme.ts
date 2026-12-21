import { alpha, createTheme } from '@mui/material/styles';

const primary = '#ff0719';
const border = '#eaecf0';

export const theme = createTheme({
  palette: {
    primary: { main: primary, dark: '#c20514', light: '#fff1f2', contrastText: '#ffffff' },
    success: { main: '#079455', dark: '#067647', light: '#ecfdf3' },
    warning: { main: '#dc6803', dark: '#b54708', light: '#fffaeb' },
    info: { main: '#1570ef', dark: '#175cd3', light: '#eff8ff' },
    text: { primary: '#101828', secondary: '#475467', disabled: '#98a2b3' },
    divider: border,
    background: { default: '#f9fafb', paper: '#ffffff' },
    grey: {
      50: '#f9fafb', 100: '#f2f4f7', 200: '#eaecf0',
      300: '#d0d5dd', 400: '#98a2b3', 500: '#667085', 600: '#475467',
      700: '#344054', 800: '#182230', 900: '#101828',
    },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Inter Variable", Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
    h1: { fontSize: 30, lineHeight: 1.25, fontWeight: 650, letterSpacing: '-0.025em' },
    h2: { fontSize: 22, lineHeight: 1.35, fontWeight: 650, letterSpacing: '-0.015em' },
    h3: { fontSize: 18, lineHeight: 1.45, fontWeight: 600 },
    subtitle1: { fontSize: 16, lineHeight: 1.5, fontWeight: 600 },
    subtitle2: { fontSize: 14, lineHeight: 1.45, fontWeight: 600 },
    body1: { fontSize: 15, lineHeight: 1.55 },
    body2: { fontSize: 14, lineHeight: 1.5 },
    caption: { fontSize: 12, lineHeight: 1.5 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: 14 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: '#f9fafb' },
        '*:focus-visible': {
          outline: 'none',
          boxShadow: `0 0 0 4px ${alpha(primary, 0.18)}`,
        },
      },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined', elevation: 0 },
      styleOverrides: {
        root: { borderRadius: 14, borderColor: border, boxShadow: '0 1px 2px rgba(16, 24, 40, 0.04)' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { minHeight: 42, borderRadius: 8, padding: '10px 16px', whiteSpace: 'nowrap' },
        outlined: {
          borderColor: '#d0d5dd', color: '#344054', backgroundColor: '#ffffff',
          '&:hover': { borderColor: '#d0d5dd', backgroundColor: '#f9fafb' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { height: 26, borderRadius: 999, fontSize: 12, fontWeight: 600 },
        label: { paddingLeft: 9, paddingRight: 9 },
        colorPrimary: { backgroundColor: '#fff1f2', color: '#b10817' },
        colorSuccess: { backgroundColor: '#ecfdf3', color: '#067647' },
        colorWarning: { backgroundColor: '#fffaeb', color: '#b54708' },
        colorDefault: { backgroundColor: '#f2f4f7', color: '#475467' },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: { '& .MuiTableCell-head': {
          backgroundColor: '#f9fafb', color: '#475467', fontSize: 12,
          fontWeight: 600, borderBottom: `1px solid ${border}`,
        } },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: `1px solid ${border}`, padding: '18px 16px', fontSize: 14 },
      },
    },
    MuiTableRow: {
      styleOverrides: { root: { '&:last-child .MuiTableCell': { borderBottom: 0 } } },
    },
    MuiSelect: {
      styleOverrides: { root: { backgroundColor: '#ffffff' } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d0d5dd' },
          '&.Mui-focused': { boxShadow: `0 0 0 4px ${alpha(primary, 0.14)}` },
        },
      },
    },
    MuiLink: {
      styleOverrides: { root: { color: '#d10818', fontWeight: 600, textUnderlineOffset: 3 } },
    },
  },
});

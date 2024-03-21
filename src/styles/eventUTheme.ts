import { createTheme } from '@mui/material';

export type DUCommonColor =
  | 'black100'
  | 'white'
  | 'black90'
  | 'black80'
  | 'black70'
  | 'black60'
  | 'black50'
  | 'black40'
  | 'black30'
  | 'black20'
  | 'black10'
  | 'black8'
  | 'black6'
  | 'black4'
  | 'black2';
export type EventUColor =
  | 'red'
  | 'green'
  | 'blue'
  | 'brand5'
  | 'brand20'
  | 'brand40'
  | 'brand50'
  | 'brand70'
  | 'brandBlue'
  | 'brandYellow';

declare module '@mui/material/styles' {
  interface Palette {
    red: Palette['primary'];
    green: Palette['primary'];
    blue: Palette['primary'];
    brand5: Palette['primary'];
    brand20: Palette['primary'];
    brand40: Palette['primary'];
    brand50: Palette['primary'];
    brand70: Palette['primary'];
    brandBlue: Palette['primary'];
    brandYellow: Palette['primary'];
  }
  interface PaletteOptions {
    red?: PaletteOptions['primary'];
    green?: PaletteOptions['primary'];
    blue?: PaletteOptions['primary'];
    brand5?: PaletteOptions['primary'];
    brand20?: PaletteOptions['primary'];
    brand40?: PaletteOptions['primary'];
    brand50?: PaletteOptions['primary'];
    brand70?: PaletteOptions['primary'];
    brandBlue?: PaletteOptions['primary'];
    brandYellow?: PaletteOptions['primary'];
  }
}
const theme = createTheme({});

const eventUTheme = createTheme(theme, {
  palette: {
    red: {
      main: '#F2373E',
      dark: '#D01D21',
      contrastText: '#FFFFFF',
    },
    brand5: {
      main: '#F8F3FD',
      dark: '#E4CFF9',
      contrastText: '#000000',
    },
    brand20: {
      main: '#E4CFF9',
      dark: '#C99FF3',
      contrastText: '#000000',
    },
    brand40: {
      main: '#C99FF3',
      dark: '#A573E9',
      contrastText: '#000000',
    },
    brand50: {
      main: '#7910E1',
      dark: '#550B9E',
      contrastText: '#FFFFFF',
    },
    brand70: {
      main: '#550B9E',
      dark: '#3C0A6A',
      contrastText: '#FFFFFF',
    },
    brandBlue: {
      main: '#5BEFE7',
      dark: '#3ED7C7',
      contrastText: '#000000',
    },
    brandYellow: {
      main: '#FFC247',
      dark: '#FFA000',
      contrastText: '#000000',
    },
  },
});
export default eventUTheme;

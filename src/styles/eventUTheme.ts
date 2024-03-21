import { createTheme, PaletteColor } from '@mui/material';

declare module '@mui/material/styles' {
  interface Palette {
    brand: PaletteColor;
  }
  interface PaletteOptions {
    brand: PaletteColorOptions;
  }
  interface PaletteColorOptions {
    red?: string;
    green?: string;
    blue?: string;
    brand5?: string;
    brand20?: string;
    brand40?: string;
    brand50?: string;
    brand70?: string;
    brandBlue?: string;
    brandYellow?: string;
  }
}
const theme = createTheme({});

const eventuTheme = createTheme(theme, {
  palette: {
    brand: theme.palette.augmentColor({
      name: 'brand',
      color: {
        red: '#F2373E',
        green: '#00A256',
        blue: '#00A3FF',
        brand5: '#F8F3FD',
        brand20: '#E4CFF9',
        brand50: '#7910E1',
        brand40: '#C99FF3',
        brand70: '#550B9E',
        brandBlue: '#5BEFE7',
        brandYellow: '#FFC247',
      },
    }),
  },
});
export default eventuTheme;

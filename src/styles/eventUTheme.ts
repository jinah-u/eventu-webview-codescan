import { createTheme } from '@mui/material';

/* mui theme style argumentation */
declare module '@mui/material/styles' {
  /* Palette argumentation */
  interface Palette {
    black100: Palette['primary'];
    black90: Palette['primary'];
    black80: Palette['primary'];
    black70: Palette['primary'];
    black60: Palette['primary'];
    black50: Palette['primary'];
    black40: Palette['primary'];
    black30: Palette['primary'];
    black20: Palette['primary'];
    black10: Palette['primary'];
    black8: Palette['primary'];
    black6: Palette['primary'];
    black4: Palette['primary'];
    black2: Palette['primary'];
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
  /* color setup, PaletteOptions argumentation */
  interface PaletteOptions {
    black100?: PaletteOptions['primary'];
    black90?: PaletteOptions['primary'];
    black80?: PaletteOptions['primary'];
    black70?: PaletteOptions['primary'];
    black60?: PaletteOptions['primary'];
    black50?: PaletteOptions['primary'];
    black40?: PaletteOptions['primary'];
    black30?: PaletteOptions['primary'];
    black20?: PaletteOptions['primary'];
    black10?: PaletteOptions['primary'];
    black8?: PaletteOptions['primary'];
    black6?: PaletteOptions['primary'];
    black4?: PaletteOptions['primary'];
    black2?: PaletteOptions['primary'];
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
  /* TypographyVariants argumentation */
  interface TypographyVariants {
    display1: React.CSSProperties;
    display2: React.CSSProperties;
    heading1: React.CSSProperties;
    heading2: React.CSSProperties;
    heading2B: React.CSSProperties;
    heading3: React.CSSProperties;
    heading3B: React.CSSProperties;
    subheading: React.CSSProperties;
    subheadingB: React.CSSProperties;
    body1: React.CSSProperties;
    body1B: React.CSSProperties;
    body2: React.CSSProperties;
    body2B: React.CSSProperties;
    body2M: React.CSSProperties;
    body3: React.CSSProperties;
    body3B: React.CSSProperties;
    body3M: React.CSSProperties;
    description: React.CSSProperties;
    descriptionB: React.CSSProperties;
    number1: React.CSSProperties;
    number1B: React.CSSProperties;
    number2: React.CSSProperties;
    number2B: React.CSSProperties;
    number3: React.CSSProperties;
    number3B: React.CSSProperties;
    number3ST: React.CSSProperties;
    number4: React.CSSProperties;
    number4B: React.CSSProperties;
    number4ST: React.CSSProperties;
    number5: React.CSSProperties;
    number5B: React.CSSProperties;
    number5ST: React.CSSProperties;
  }
  /*
   *  TypographyVariantsOptions argumentation
   */
  interface TypographyVariantsOptions {
    display1?: React.CSSProperties;
    display2?: React.CSSProperties;
    heading1?: React.CSSProperties;
    heading2?: React.CSSProperties;
    heading2B?: React.CSSProperties;
    heading3?: React.CSSProperties;
    heading3B?: React.CSSProperties;
    subheading?: React.CSSProperties;
    subheadingB?: React.CSSProperties;
    body1?: React.CSSProperties;
    body1M?: React.CSSProperties;
    body1B?: React.CSSProperties;
    body2?: React.CSSProperties;
    body2B?: React.CSSProperties;
    body2M?: React.CSSProperties;
    body3?: React.CSSProperties;
    body3B?: React.CSSProperties;
    body3M?: React.CSSProperties;
    description?: React.CSSProperties;
    descriptionB?: React.CSSProperties;
    number1?: React.CSSProperties;
    number1B?: React.CSSProperties;
    number2?: React.CSSProperties;
    number2B?: React.CSSProperties;
    number3?: React.CSSProperties;
    number3B?: React.CSSProperties;
    number3ST?: React.CSSProperties;
    number4?: React.CSSProperties;
    number4B?: React.CSSProperties;
    number4ST?: React.CSSProperties;
    number5?: React.CSSProperties;
    number5B?: React.CSSProperties;
    number5ST?: React.CSSProperties;
  }
  /* BreakpointOverrides argumentation */
  interface BreakpointOverrides {
    // xl 미사용 처리
    xl: false;
  }
}
/*
 * 타이포그래피 설정 typescript
 * typography interface에 추가 (argumentation)
 */
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    display1: true;
    display2: true;
    heading1: true;
    heading2: true;
    heading2B: true;
    heading3: true;
    heading3B: true;
    subheading: true;
    subheadingB: true;
    body1: true;
    body1B: true;
    body1M: true;
    body2: true;
    body2B: true;
    body2M: true;
    body3: true;
    body3B: true;
    body3M: true;
    description: true;
    descriptionB: true;
    number1: true;
    number1B: true;
    number2: true;
    number2B: true;
    number3: true;
    number3B: true;
    number3ST: true;
    number4: true;
    number4B: true;
    number4ST: true;
    number5: true;
    number5B: true;
    number5ST: true;
  }
}
declare module '@mui/material/IconButton' {}
/*
 * eventU 테마 설정
 * breakpoints: 화면분기점 설정
 * typography: 폰트 설정
 * components: 컴포넌트 설정
 * palette: 색상 설정
 */
const eventUTheme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: '12px',
          '&.Mui-focused': {
            '&.Mui-OutlineInput-notchedOutline': { borderColor: theme.palette.brand50.main },
          },
        }),
      },
    },
    MuiInputBase: {
      styleOverrides: {},
    },
    // 버튼 컴포넌트 설정
    MuiButtonBase: {
      defaultProps: {
        disableRipple: false,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minWidth: 0,
        },
        disabled: {
          color: '#B3B3B3',
          backgroundColor: '#E6E6E6',
        },
        disableElevation: true,
      },
    },
    // list item 컴포넌트 설정
    MuiListItem: {
      styleOverrides: {
        root: {
          gap: '10px',
        },
      },
    },
    // 타이포그래피 컴포넌트 설정
    MuiTypography: {
      defaultProps: {
        // variant mapping html tag
        variantMapping: {
          display1: 'h1',
          display2: 'h2',
          heading1: 'h1',
          heading2: 'h2',
          heading2B: 'h2',
          heading3: 'h3',
          heading3B: 'h3',
          subheading: 'h4',
          subheadingB: 'h4',
          body1: 'p',
          body1B: 'p',
          body1M: 'p',
          body2: 'p',
          body2B: 'p',
          body2M: 'p',
          body3: 'p',
          body3B: 'p',
          body3M: 'p',
          description: 'p',
          descriptionB: 'p',
          number1: 'p',
          number1B: 'p',
          number2: 'p',
          number2B: 'p',
          number3: 'p',
          number3B: 'p',
          number3ST: 'p',
          number4: 'p',
          number4B: 'p',
          number4ST: 'p',
          number5: 'p',
          number5B: 'p',
          number5ST: 'p',
        },
      },
    },
  },
  // 화면분기점 기준
  breakpoints: {
    values: {
      xs: 0,
      sm: 320,
      md: 430,
      lg: 884,
    },
  },
  // 폰트 설정
  typography: {
    display1: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '40px',
      fontWeight: 700,
    },
    display2: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '32px',
      fontWeight: 700,
    },
    heading1: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '28px',
      fontWeight: 700,
    },
    heading2: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '24px',
      fontWeight: 400,
    },
    heading2B: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '24px',
      fontWeight: 700,
    },
    heading3: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '20px',
      fontWeight: 400,
    },
    heading3B: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '20px',
      fontWeight: 700,
    },
    subheading: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '18px',
      fontWeight: 400,
    },
    subheadingB: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '18px',
      fontWeight: 700,
    },
    body1: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '16px',
      fontWeight: 400,
    },
    body1B: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '16px',
      fontWeight: 700,
    },
    body1M: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '16px',
      fontWeight: 500,
    },
    body2: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '14px',
      fontWeight: 400,
    },
    body2B: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '14px',
      fontWeight: 700,
    },
    body2M: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '14px',
      fontWeight: 500,
    },
    body3: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '12px',
      fontWeight: 400,
    },
    body3B: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '12px',
      fontWeight: 700,
    },
    body3M: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '12px',
      fontWeight: 500,
    },
    description: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '10px',
      fontWeight: 400,
    },
    descriptionB: {
      fontFamily: 'Noto Sans KR, sans-serif',
      fontSize: '10px',
      fontWeight: 700,
    },
    number1: {
      fontSize: '18px',
      fontWeight: 400,
    },
    number1B: {
      fontSize: '18px',
      fontWeight: 700,
    },
    number2: {
      fontSize: '16px',
      fontWeight: 400,
    },
    number2B: {
      fontSize: '16px',
      fontWeight: 700,
    },
    number3: {
      fontSize: '14px',
      fontWeight: 400,
    },
    number3B: {
      fontSize: '14px',
      fontWeight: 700,
    },
    number3ST: {
      fontSize: '14px',
      fontWeight: 400,
      textDecoration: 'line-through',
    },
    number4: {
      fontSize: '12px',
      fontWeight: 400,
    },
    number4B: {
      fontSize: '12px',
      fontWeight: 700,
    },
    number4ST: {
      fontSize: '12px',
      fontWeight: 400,
      textDecoration: 'line-through',
    },
    number5: {
      fontSize: '10px',
      fontWeight: 400,
    },
    number5B: {
      fontSize: '10px',
      fontWeight: 700,
    },
    number5ST: {
      fontSize: '10px',
      fontWeight: 400,
      textDecoration: 'line-through',
    },
  },
  // 색상 설정
  palette: {
    black100: {
      main: '#000000',
      contrastText: '#ffffff',
    },
    black90: {
      main: '#1A1A1A',
      contrastText: '#ffffff',
    },
    black80: {
      main: '#333333',
      contrastText: '#ffffff',
    },
    black70: {
      main: '#4D4D4D',
      contrastText: '#ffffff',
    },
    black60: {
      main: '#666666',
      contrastText: '#ffffff',
    },
    black50: {
      main: '#808080',
      contrastText: '#ffffff',
    },
    black40: {
      main: '#999999',
      contrastText: '#ffffff',
    },
    black30: {
      main: '#B3B3B3',
      contrastText: '#000000',
    },
    black20: {
      main: '#CCCCCC',
      contrastText: '#000000',
    },
    black10: {
      main: '#E6E6E6',
      contrastText: '#000000',
    },
    black8: {
      main: '#EBEBEB',
      contrastText: '#000000',
    },
    black6: {
      main: '#F0F0F0',
      contrastText: '#000000',
    },
    black4: {
      main: '#F5F5F5',
      contrastText: '#000000',
    },
    black2: {
      main: '#FAFAFA',
      contrastText: '#000000',
    },
    red: {
      main: '#F2373E',
      contrastText: '#ffffff',
    },
    blue: {
      main: '#00A3FF',
      contrastText: '#ffffff',
    },
    green: {
      main: '#00A256',
      contrastText: '#ffffff',
    },
    brand5: {
      main: '#F8F3FD',
      contrastText: '#000000',
    },
    brand20: {
      main: '#E4CFF9',
      contrastText: '#000000',
    },
    brand40: {
      main: '#C99FF3',
      contrastText: '#ffffff',
    },
    brand50: {
      main: '#7910E1',
      dark: '#550B9E',
      contrastText: '#ffffff',
    },
    brand70: {
      main: '#550B9E',
      contrastText: '#ffffff',
    },
    brandBlue: {
      main: '#5BEFE7',
      contrastText: '#000000',
    },
    brandYellow: {
      main: '#FFC247',
      contrastText: '#000000',
    },
  },
});
export default eventUTheme;

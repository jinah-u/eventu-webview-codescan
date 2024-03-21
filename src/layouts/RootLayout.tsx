import { Button, ThemeProvider } from '@mui/material';
import { PropsWithChildren } from 'react';
import eventuTheme from '../styles/eventUTheme';

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <div>
      <ThemeProvider theme={eventuTheme}>
        <Button color="brand">test</Button>
      </ThemeProvider>
      {children}
    </div>
  );
};
export default RootLayout;

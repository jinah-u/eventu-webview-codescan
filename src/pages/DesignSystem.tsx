import { List, ListItem, Button, ThemeProvider } from '@mui/material';
import eventuTheme from '../styles/eventUTheme';

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    red: true;
    brand5: true;
    brand20: true;
  }
}

const DesignSystem = () => {
  return (
    <div>
      <ThemeProvider theme={eventuTheme}>
        <List>
          <ListItem>
            <Button color="brand5" variant="contained">
              test
            </Button>
          </ListItem>
        </List>
      </ThemeProvider>
    </div>
  );
};
export default DesignSystem;

import { createTheme } from '@mui/material/styles';

const chapmanTheme = createTheme({
  palette: {
    primary: {
      main: '#A50034', // Chapman Red
      light: '#B8334D',
      dark: '#8C002C',
    },
    secondary: {
      main: '#231F20', // Chapman Black
      light: '#393536',
      dark: '#1A1718',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F5F5F5',
    },
    text: {
      primary: '#231F20',
      secondary: '#333333',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h3: {
      fontWeight: 700,
      fontSize: '2rem',
      color: '#A50034',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      color: '#A50034',
    },
    body1: {
      fontSize: '1rem',
      color: '#333333',
    },
    button: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          textTransform: 'none',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
  },
});

export default chapmanTheme;
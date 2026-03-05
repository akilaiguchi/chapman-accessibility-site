import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import Slide from '@mui/material/Slide';

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger({ target: window ? window : undefined });
  return (
    <Slide appear={false} direction="up" in={!trigger}>
      {children}
    </Slide>
  );
}

const Footer = () => {
  const theme = useTheme();

  return (
    <HideOnScroll>
      <div>
        <Box
          component="footer"
          py={2}
          textAlign="center"
          bgcolor={theme.palette.background.paper}
          position="fixed"
          bottom={0}
          left={0}
          right={0}
          borderTop={`1px solid ${theme.palette.divider}`}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontFamily: 'Roboto, Arial, sans-serif',
              fontWeight: 300,
              fontSize: '0.875rem',
              letterSpacing: '0.01em',
              '&:hover': {
                color: theme.palette.primary.main
              }
            }}
          >
            Contact Info: iguchi@chapman.edu
          </Typography>
        </Box>
      </div>
    </HideOnScroll>
  );
};

export default Footer;
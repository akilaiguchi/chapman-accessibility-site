import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MapComponent from '../components/MapComponent';
import Footer from '../components/Footer';
import { Button, Container, Typography, Box, Alert } from '@mui/material';

const Home = () => {
  const [selectedMarker, setSelectedMarker] = useState(null);
  const navigate = useNavigate();

  const handleMarkerConfirm = (marker, navigateNow = false) => {
    setSelectedMarker(marker);

    // Only navigate immediately if specifically requested
    if (navigateNow) {
      navigate('/report', {
        state: {
          lat: marker.lat,
          lng: marker.lng
        }
      });
    }
  };

  return (
    <Container maxWidth="md">
      <Box textAlign="center" mt={5} mb={5}>
        <Typography variant="h3" gutterBottom>
          Welcome to Chapman Accessibility Reporting Site
        </Typography>
        <Typography variant="body1" paragraph>
          Find and report accessibility issues on campus to make Chapman University more accessible for everyone.
        </Typography>
        {!selectedMarker && (
          <Alert severity="info" sx={{ mt: 2, mb: 2 }}>
            Click on the map to select a location for your accessibility issue report
          </Alert>
        )}
      </Box>

      <MapComponent onConfirm={handleMarkerConfirm} />

      <Box textAlign="center" mt={4}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            if (selectedMarker) {
              navigate('/report', {
                state: {
                  lat: selectedMarker.lat,
                  lng: selectedMarker.lng
                }
              });
            } else {
              navigate('/report');
            }
          }}
          disabled={!selectedMarker}
        >
          Report Issue at Selected Location
        </Button>

        {!selectedMarker && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Please select a location on the map first
          </Typography>
        )}
      </Box>
      <Footer />
    </Container>
  );
};

export default Home;
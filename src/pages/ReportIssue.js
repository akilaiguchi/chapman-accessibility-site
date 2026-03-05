import React, { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  Snackbar,
  Paper,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const ReportIssue = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [issue, setIssue] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [severity, setSeverity] = useState("success");
  const [typeID, setTypeID] = useState(1); // Default to TypeID 1

  // Get coordinates from location state, or use null if they weren't provided
  const { lat, lng } = location.state || {};

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if we have coordinates
    if (!lat || !lng) {
      setSnackbarMessage('Please select a location on the map first');
      setSeverity('warning');
      setOpenSnackbar(true);
      return;
    }

    const reportData = {
      UserID: 2,
      Latitude: lat,
      Longitude: lng,
      TypeID: typeID,
      SiteID: 2,
      Description: issue,
    };

    try {
      const res = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportData),
      });

      if (res.ok) {
        setSnackbarMessage('Thank you for reporting the issue');
        setSeverity('success');
        setIssue(""); // Clear the form after successful submission

        // Redirect to home page after successful submission (optional)
        setTimeout(() => {
          navigate('/');
        }, 3000);
      } else {
        setSnackbarMessage('Failed to report issue. Please try again.');
        setSeverity('error');
      }
    } catch (error) {
      console.error('Error reporting issue:', error);
      setSnackbarMessage('Failed to report issue. Please try again.');
      setSeverity('error');
    }

    setOpenSnackbar(true);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const handleTypeChange = (event) => {
    setTypeID(parseInt(event.target.value));
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5} mb={5}>
        <Typography variant="h4" gutterBottom>
          Report an Accessibility Issue
        </Typography>

        {lat && lng ? (
          <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              Selected Location:
            </Typography>
            <Typography variant="body2">
              Latitude: {lat.toFixed(4)}, Longitude: {lng.toFixed(4)}
            </Typography>
          </Paper>
        ) : (
          <Alert severity="warning" sx={{ mb: 3 }}>
            No location selected. Please go back to the map and select a location.
            <Box textAlign="center" mt={1}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => navigate('/')}
              >
                Back to Map
              </Button>
            </Box>
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <FormControl component="fieldset" sx={{ mt: 2, mb: 2, width: '100%' }}>
            <FormLabel component="legend">Issue Type</FormLabel>
            <RadioGroup
              aria-label="issue type"
              name="issueType"
              value={typeID}
              onChange={handleTypeChange}
              row
            >
              <FormControlLabel
                value={1}
                control={<Radio />}
                label="Accessibility Issue"
              />
              <FormControlLabel
                value={2}
                control={<Radio />}
                label="Accessibility Feature"
              />
            </RadioGroup>
          </FormControl>

          <TextField
            label="Describe the issue"
            multiline
            rows={4}
            fullWidth
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            variant="outlined"
            margin="normal"
            required
          />
          <Box textAlign="center" mt={2}>
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={!issue.trim() || !lat || !lng}
            >
              Submit
            </Button>
          </Box>
        </form>
      </Box>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={severity}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
      <Footer />
    </Container>
  );
};

export default ReportIssue;
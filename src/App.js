// File: src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@emotion/react';
import Home from './pages/Home';
import ReportIssue from './pages/ReportIssue';
import CssBaseline from '@mui/material/CssBaseline';
import chapmanTheme from './theme';
import SideTab from './components/SideTab';
// import Users from './components/Users';

function App() {
  return (
    <ThemeProvider theme={chapmanTheme}>
      <Router>
        <CssBaseline />
        <div className="App">
          <SideTab />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/report" element={<ReportIssue />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import HomePage from './components/HomePage';
import Header from './components/Header';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ProfilePage from './components/ProfilePage';
import SearchResultsPage from './components/SearchResultsPage';
import TravellerDetailsPage from './components/TravellerDetailsPage';
import PaymentPage from './components/PaymentPage';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

// Custom layout component to use useLocation
function MainLayout() {
  const location = useLocation();

  return (
    <>
      <Header />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search-results" element={<SearchResultsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/traveller-details" element={<TravellerDetailsPage />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
      </LocalizationProvider>

      {/* ✅ Show Footer only on Home Page */}
      {location.pathname === '/' && <Footer />}
    </>
  );
}

export default App;
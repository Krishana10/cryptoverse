import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserProfileScreen from './pages/user-profile-screen';
import LoginScreen from './pages/login-screen';
import DashboardScreen from './pages/dashboard-screen';
import RegisterScreen from './pages/register-screen';
import CoinDetailScreen from './pages/coin-detail-screen';
import SearchResultsScreen from './pages/search-results-screen';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CoinDetailScreen />} />
        <Route path="/user-profile-screen" element={<UserProfileScreen />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/dashboard-screen" element={<DashboardScreen />} />
        <Route path="/register-screen" element={<RegisterScreen />} />
        <Route path="/coin-detail-screen" element={<CoinDetailScreen />} />
        <Route path="/search-results-screen" element={<SearchResultsScreen />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SidebarNavigation from '../../components/ui/SidebarNavigation';
import NavigationHeader from '../../components/ui/NavigationHeader';
import Breadcrumb from './components/Breadcrumb';
import CoinHeader from './components/CoinHeader';
import PriceChart from './components/PriceChart';
import CoinStatistics from './components/CoinStatistics';
import ExternalLinks from './components/ExternalLinks';
import CoinDescription from './components/CoinDescription';

import Button from '../../components/ui/Button';

const CoinDetailScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [coinData, setCoinData] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Mock user data
  const mockUser = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  };

  // Mock coin data
  const mockCoinData = {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=100&h=100&fit=crop',
    price: '43,250.00',
    priceChange24h: 2.45,
    priceChange7d: 2.8,
    priceChange30d: 12.5,
    rank: 1,
    marketCap: '$825.4B',
    volume24h: '$18.2B',
    circulatingSupply: '19.8M',
    totalSupply: '21M',
    allTimeHigh: '$69,045',
    allTimeLow: '$67.81',
    athChange: '-37.4%',
    atlChange: '+63,642%',
    marketDominance: '42.8%',
    fullyDilutedValuation: '$908.2B',
    website: 'https://bitcoin.org',
    whitepaper: 'https://bitcoin.org/bitcoin.pdf',
    github: 'https://github.com/bitcoin/bitcoin',
    reddit: 'https://reddit.com/r/Bitcoin',
    twitter: 'https://twitter.com/bitcoin',
    telegram: 'https://t.me/bitcoin',
    discord: 'https://discord.gg/bitcoin',
    youtube: 'https://youtube.com/bitcoin',
    linkedin: 'https://linkedin.com/company/bitcoin',
    medium: 'https://medium.com/@bitcoin',
    tags: ['Cryptocurrency', 'Digital Currency', 'Blockchain', 'Peer-to-Peer', 'Store of Value', 'Decentralized']
  };

  useEffect(() => {
    // Simulate API call to fetch coin data
    const fetchCoinData = async () => {
      setIsLoading(true);
      
      // Get coin ID from location state or URL params
      const coinId = location.state?.coinId || 'bitcoin';
      
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Set mock data
        setCoinData(mockCoinData);
      } catch (error) {
        console.error('Error fetching coin data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCoinData();
  }, [location.state]);

  const handleSearch = (query) => {
    navigate('/search-results-screen', { state: { searchQuery: query } });
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement?.classList?.toggle('dark');
  };

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleBackNavigation = () => {
    navigate(-1);
  };

  const handleAddToWatchlist = () => {
    // Mock watchlist functionality
    console.log('Added to watchlist:', coinData?.name);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <SidebarNavigation 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />
      {/* Main Content Area */}
      <div className={`transition-all duration-300 ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}`}>
        {/* Navigation Header */}
        <NavigationHeader
          user={mockUser}
          onSearch={handleSearch}
          onToggleDarkMode={handleToggleDarkMode}
          isDarkMode={isDarkMode}
        />

        {/* Page Content */}
        <main className="pt-16 p-6 space-y-6">
          {/* Back Button and Breadcrumb */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                iconName="ArrowLeft"
                iconPosition="left"
                onClick={handleBackNavigation}
              >
                Back
              </Button>
              <Breadcrumb coin={coinData} isLoading={isLoading} />
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Heart"
                iconPosition="left"
                onClick={handleAddToWatchlist}
              >
                Add to Watchlist
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Bell"
                iconPosition="left"
              >
                Set Alert
              </Button>
            </div>
          </div>

          {/* Coin Header */}
          <CoinHeader coin={coinData} isLoading={isLoading} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Chart and Description */}
            <div className="xl:col-span-2 space-y-6">
              <PriceChart coinId={coinData?.id} isLoading={isLoading} />
              <CoinDescription coin={coinData} isLoading={isLoading} />
            </div>

            {/* Right Column - Statistics and Links */}
            <div className="space-y-6">
              <CoinStatistics coin={coinData} isLoading={isLoading} />
              <ExternalLinks coin={coinData} isLoading={isLoading} />
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground font-inter">Market Analysis</h2>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-xs text-success font-mono">Live Data</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-success mb-1">Bullish</div>
                <div className="text-sm text-muted-foreground">Market Sentiment</div>
                <div className="text-xs text-muted-foreground mt-1">Based on technical indicators</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">8.5/10</div>
                <div className="text-sm text-muted-foreground">Fear & Greed Index</div>
                <div className="text-xs text-muted-foreground mt-1">Extreme Greed</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-warning mb-1">High</div>
                <div className="text-sm text-muted-foreground">Volatility</div>
                <div className="text-xs text-muted-foreground mt-1">30-day average</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center py-8 border-t border-border">
            <div className="text-sm text-muted-foreground">
              <p className="mb-2">
                Data provided by CoinGecko API • Last updated: {new Date()?.toLocaleString()}
              </p>
              <p>
                © {new Date()?.getFullYear()} Cryptoverse. All rights reserved.
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default CoinDetailScreen;
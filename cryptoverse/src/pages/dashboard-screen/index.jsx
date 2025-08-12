import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SidebarNavigation from '../../components/ui/SidebarNavigation';
import NavigationHeader from '../../components/ui/NavigationHeader';
import GlobalStatsCard from './components/GlobalStatsCard';
import CryptoGrid from './components/CryptoGrid';
import FilterBar from './components/FilterBar';
import QuickActions from './components/QuickActions';
import WatchlistModal from './components/WatchlistModal';
import Icon from '../../components/AppIcon';

const DashboardScreen = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sortBy, setSortBy] = useState('rank');
  const [viewMode, setViewMode] = useState('grid');
  const [watchlist, setWatchlist] = useState([]);
  const [isWatchlistModalOpen, setIsWatchlistModalOpen] = useState(false);

  // Mock user data
  const mockUser = {
    id: 1,
    name: "Alex Johnson",
    email: "alex.johnson@cryptoverse.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  };

  // Mock global statistics
  const [globalStats, setGlobalStats] = useState({
    totalMarketCap: 2847392847392,
    totalVolume24h: 89473829473,
    marketDominance: 42.3,
    activeCryptocurrencies: 13847
  });

  // Mock cryptocurrency data
  const [cryptos, setCryptos] = useState([
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      rank: 1,
      price: 43250.00,
      change24h: 2.45,
      marketCap: 847392847392,
      volume24h: 28473829473,
      supply: 19750000,
      image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=100&h=100&fit=crop'
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      rank: 2,
      price: 2650.00,
      change24h: -1.23,
      marketCap: 318473829473,
      volume24h: 15847392847,
      supply: 120280000,
      image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop'
    },
    {
      id: 'cardano',
      name: 'Cardano',
      symbol: 'ADA',
      rank: 3,
      price: 0.45,
      change24h: 5.67,
      marketCap: 15847392847,
      volume24h: 1847392847,
      supply: 35000000000,
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=100&h=100&fit=crop'
    },
    {
      id: 'solana',
      name: 'Solana',
      symbol: 'SOL',
      rank: 4,
      price: 98.50,
      change24h: 3.21,
      marketCap: 42847392847,
      volume24h: 3847392847,
      supply: 435000000,
      image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=100&h=100&fit=crop'
    },
    {
      id: 'polkadot',
      name: 'Polkadot',
      symbol: 'DOT',
      rank: 5,
      price: 7.25,
      change24h: -2.15,
      marketCap: 8847392847,
      volume24h: 847392847,
      supply: 1220000000,
      image: 'https://images.unsplash.com/photo-1640826844110-c7c2b6b5e2e5?w=100&h=100&fit=crop'
    },
    {
      id: 'chainlink',
      name: 'Chainlink',
      symbol: 'LINK',
      rank: 6,
      price: 14.80,
      change24h: 1.89,
      marketCap: 8247392847,
      volume24h: 647392847,
      supply: 557000000,
      image: 'https://images.unsplash.com/photo-1640826844110-c7c2b6b5e2e5?w=100&h=100&fit=crop'
    },
    {
      id: 'litecoin',
      name: 'Litecoin',
      symbol: 'LTC',
      rank: 7,
      price: 72.30,
      change24h: 0.95,
      marketCap: 5347392847,
      volume24h: 447392847,
      supply: 74000000,
      image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop'
    },
    {
      id: 'polygon',
      name: 'Polygon',
      symbol: 'MATIC',
      rank: 8,
      price: 0.85,
      change24h: 4.32,
      marketCap: 7847392847,
      volume24h: 847392847,
      supply: 9220000000,
      image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=100&h=100&fit=crop'
    },
    {
      id: 'avalanche',
      name: 'Avalanche',
      symbol: 'AVAX',
      rank: 9,
      price: 36.75,
      change24h: -0.87,
      marketCap: 13847392847,
      volume24h: 1247392847,
      supply: 377000000,
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=100&h=100&fit=crop'
    }
  ]);

  // Load watchlist from localStorage
  useEffect(() => {
    const savedWatchlist = localStorage.getItem('cryptoWatchlist');
    if (savedWatchlist) {
      setWatchlist(JSON.parse(savedWatchlist));
    }

    // Load dark mode preference from localStorage
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) {
      setIsDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Apply dark mode to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement?.classList?.add('dark');
    } else {
      document.documentElement?.classList?.remove('dark');
    }
    // Save dark mode preference to localStorage
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Save watchlist to localStorage
  useEffect(() => {
    localStorage.setItem('cryptoWatchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  // Initial data loading
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsLoading(false);
    };

    loadInitialData();
  }, []);

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleRefresh(true);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async (isAutoRefresh = false) => {
    if (!isAutoRefresh) {
      setIsRefreshing(true);
    }
    
    // Simulate API call with slight price variations
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setCryptos(prevCryptos => 
      prevCryptos?.map(crypto => ({
        ...crypto,
        price: crypto.price * (1 + (Math.random() - 0.5) * 0.02),
        change24h: crypto.change24h + (Math.random() - 0.5) * 2
      }))
    );

    setGlobalStats(prev => ({
      ...prev,
      totalMarketCap: prev?.totalMarketCap * (1 + (Math.random() - 0.5) * 0.01),
      totalVolume24h: prev?.totalVolume24h * (1 + (Math.random() - 0.5) * 0.05)
    }));

    if (!isAutoRefresh) {
      setIsRefreshing(false);
    }
  };

  const handleSearch = (query) => {
    navigate('/search-results-screen', { state: { searchQuery: query } });
  };

  const handleAddToWatchlist = (crypto) => {
    setWatchlist(prev => {
      const isAlreadyInWatchlist = prev?.some(item => item?.id === crypto.id);
      if (isAlreadyInWatchlist) {
        return prev?.filter(item => item?.id !== crypto.id);
      } else {
        return [...prev, crypto];
      }
    });
  };

  const handleRemoveFromWatchlist = (crypto) => {
    setWatchlist(prev => prev?.filter(item => item?.id !== crypto.id));
  };

  const sortedCryptos = [...cryptos]?.sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return b?.price - a?.price;
      case 'change24h':
        return b?.change24h - a?.change24h;
      case 'volume24h':
        return b?.volume24h - a?.volume24h;
      case 'name':
        return a?.name?.localeCompare(b?.name);
      default:
        return a?.rank - b?.rank;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <SidebarNavigation
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      {/* Navigation Header */}
      <NavigationHeader
        user={mockUser}
        onSearch={handleSearch}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        isDarkMode={isDarkMode}
        className={`transition-all duration-300 ${isSidebarCollapsed ? 'md:left-20' : 'md:left-64'}`}
      />
      {/* Main Content */}
      <main className={`
        transition-all duration-300 pt-16
        ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}
      `}>
        <div className="p-6">
          {/* Global Statistics */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground font-inter">
                  Market Overview
                </h1>
                <p className="text-muted-foreground font-inter">
                  Real-time cryptocurrency market data and insights
                </p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground font-mono">
                <Icon name="Clock" size={16} className="text-accent" />
                <span>Updated: {new Date()?.toLocaleTimeString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <GlobalStatsCard
                title="Total Market Cap"
                value={globalStats?.totalMarketCap}
                change="+2.45%"
                changeType="positive"
                icon="TrendingUp"
                isLoading={isLoading}
              />
              <GlobalStatsCard
                title="24h Trading Volume"
                value={globalStats?.totalVolume24h}
                change="+8.32%"
                changeType="positive"
                icon="BarChart3"
                isLoading={isLoading}
              />
              <GlobalStatsCard
                title="BTC Dominance"
                value={`${globalStats?.marketDominance}%`}
                change="-0.15%"
                changeType="negative"
                icon="PieChart"
                isLoading={isLoading}
              />
              <GlobalStatsCard
                title="Active Cryptocurrencies"
                value={globalStats?.activeCryptocurrencies?.toLocaleString()}
                change="+12"
                changeType="positive"
                icon="Coins"
                isLoading={isLoading}
              />
            </div>
          </section>

          {/* Quick Actions */}
          <QuickActions
            onOpenWatchlist={() => setIsWatchlistModalOpen(true)}
            watchlistCount={watchlist?.length}
          />

          {/* Top Cryptocurrencies */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-foreground font-inter">
                  Top Cryptocurrencies
                </h2>
                <p className="text-muted-foreground font-inter">
                  Market leaders by market capitalization
                </p>
              </div>
            </div>

            <FilterBar
              sortBy={sortBy}
              setSortBy={setSortBy}
              viewMode={viewMode}
              setViewMode={setViewMode}
              onRefresh={handleRefresh}
              isRefreshing={isRefreshing}
            />

            <CryptoGrid
              cryptos={sortedCryptos}
              viewMode={viewMode}
              onAddToWatchlist={handleAddToWatchlist}
              watchlist={watchlist}
              isLoading={isLoading}
            />
          </section>
        </div>
      </main>
      {/* Watchlist Modal */}
      <WatchlistModal
        isOpen={isWatchlistModalOpen}
        onClose={() => setIsWatchlistModalOpen(false)}
        watchlist={watchlist}
        onRemoveFromWatchlist={handleRemoveFromWatchlist}
      />
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full gradient-crypto shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 z-50"
        title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <Icon 
          name={isDarkMode ? 'Sun' : 'Moon'} 
          size={24} 
          color="white" 
          strokeWidth={2}
        />
      </button>
    </div>
  );
};

export default DashboardScreen;
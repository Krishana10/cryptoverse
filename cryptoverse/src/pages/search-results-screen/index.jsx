import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SidebarNavigation from '../../components/ui/SidebarNavigation';
import NavigationHeader from '../../components/ui/NavigationHeader';
import FilterPanel from './components/FilterPanel';
import SearchHeader from './components/SearchHeader';
import SearchResultCard from './components/SearchResultCard';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const SearchResultsScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [watchlist, setWatchlist] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMoreResults, setHasMoreResults] = useState(true);
  const [totalResults, setTotalResults] = useState(0);
  
  // Filter state
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: { min: '', max: '' },
    marketCapRange: { min: '', max: '' },
    sortBy: 'relevance'
  });

  // Mock user data
  const mockUser = {
    id: 1,
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  };

  // Mock cryptocurrency data
  const mockCryptoData = [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=100&h=100&fit=crop',
      price: 43250.00,
      change24h: 2.45,
      marketCap: 847500000000,
      volume24h: 28500000000,
      rank: 1,
      category: 'Layer 1',
      supply: 19750000
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop',
      price: 2650.00,
      change24h: 1.82,
      marketCap: 318750000000,
      volume24h: 15200000000,
      rank: 2,
      category: 'Smart Contract',
      supply: 120280000
    },
    {
      id: 'cardano',
      name: 'Cardano',
      symbol: 'ADA',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=100&h=100&fit=crop',
      price: 0.45,
      change24h: 5.67,
      marketCap: 15750000000,
      volume24h: 890000000,
      rank: 8,
      category: 'Smart Contract',
      supply: 35000000000
    },
    {
      id: 'solana',
      name: 'Solana',
      symbol: 'SOL',
      image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=100&h=100&fit=crop',
      price: 98.50,
      change24h: 3.21,
      marketCap: 42850000000,
      volume24h: 2100000000,
      rank: 5,
      category: 'Layer 1',
      supply: 435000000
    },
    {
      id: 'polkadot',
      name: 'Polkadot',
      symbol: 'DOT',
      image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop',
      price: 7.25,
      change24h: -1.45,
      marketCap: 9250000000,
      volume24h: 450000000,
      rank: 12,
      category: 'Interoperability',
      supply: 1275000000
    },
    {
      id: 'chainlink',
      name: 'Chainlink',
      symbol: 'LINK',
      image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=100&h=100&fit=crop',
      price: 14.80,
      change24h: 4.32,
      marketCap: 8450000000,
      volume24h: 680000000,
      rank: 15,
      category: 'Oracle',
      supply: 571000000
    },
    {
      id: 'litecoin',
      name: 'Litecoin',
      symbol: 'LTC',
      image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=100&h=100&fit=crop',
      price: 72.30,
      change24h: -0.85,
      marketCap: 5350000000,
      volume24h: 420000000,
      rank: 18,
      category: 'Currency',
      supply: 74000000
    },
    {
      id: 'polygon',
      name: 'Polygon',
      symbol: 'MATIC',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=100&h=100&fit=crop',
      price: 0.85,
      change24h: 2.15,
      marketCap: 7850000000,
      volume24h: 380000000,
      rank: 14,
      category: 'Layer 2',
      supply: 9240000000
    },
    {
      id: 'avalanche',
      name: 'Avalanche',
      symbol: 'AVAX',
      image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=100&h=100&fit=crop',
      price: 36.75,
      change24h: 6.42,
      marketCap: 13450000000,
      volume24h: 750000000,
      rank: 10,
      category: 'Layer 1',
      supply: 366000000
    }
  ];

  const recentSearches = ['Bitcoin', 'Ethereum', 'DeFi', 'NFT tokens'];
  const trendingCoins = mockCryptoData?.slice(0, 4);

  // Initialize search from URL params or navigation state
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const query = urlParams?.get('q') || location.state?.searchQuery || '';
    
    if (query) {
      setSearchQuery(query);
      performSearch(query);
    } else {
      setIsInitialLoad(false);
      setSearchResults(mockCryptoData);
      setTotalResults(mockCryptoData?.length);
    }
  }, [location]);

  // Perform search with debouncing
  const performSearch = useCallback(async (query, newFilters = filters, page = 1) => {
    setIsLoading(true);
    if (page === 1) {
      setIsInitialLoad(true);
    }

    // Simulate API call
    setTimeout(() => {
      let results = [...mockCryptoData];

      // Filter by search query
      if (query) {
        results = results?.filter(coin =>
          coin?.name?.toLowerCase()?.includes(query?.toLowerCase()) ||
          coin?.symbol?.toLowerCase()?.includes(query?.toLowerCase()) ||
          coin?.category?.toLowerCase()?.includes(query?.toLowerCase())
        );
      }

      // Apply category filters
      if (newFilters?.categories?.length > 0) {
        results = results?.filter(coin =>
          newFilters?.categories?.some(category =>
            coin?.category?.toLowerCase()?.includes(category?.toLowerCase())
          )
        );
      }

      // Apply price range filter
      if (newFilters?.priceRange?.min || newFilters?.priceRange?.max) {
        results = results?.filter(coin => {
          const price = coin?.price;
          const min = parseFloat(newFilters?.priceRange?.min) || 0;
          const max = parseFloat(newFilters?.priceRange?.max) || Infinity;
          return price >= min && price <= max;
        });
      }

      // Apply market cap range filter
      if (newFilters?.marketCapRange?.min || newFilters?.marketCapRange?.max) {
        results = results?.filter(coin => {
          const marketCap = coin?.marketCap;
          const min = parseFloat(newFilters?.marketCapRange?.min) || 0;
          const max = parseFloat(newFilters?.marketCapRange?.max) || Infinity;
          return marketCap >= min && marketCap <= max;
        });
      }

      // Apply sorting
      switch (newFilters?.sortBy) {
        case 'price_asc':
          results?.sort((a, b) => a?.price - b?.price);
          break;
        case 'price_desc':
          results?.sort((a, b) => b?.price - a?.price);
          break;
        case 'market_cap_desc':
          results?.sort((a, b) => b?.marketCap - a?.marketCap);
          break;
        case 'volume_desc':
          results?.sort((a, b) => b?.volume24h - a?.volume24h);
          break;
        case 'change_desc':
          results?.sort((a, b) => b?.change24h - a?.change24h);
          break;
        default:
          // Keep original order for relevance
          break;
      }

      if (page === 1) {
        setSearchResults(results);
      } else {
        setSearchResults(prev => [...prev, ...results?.slice((page - 1) * 20, page * 20)]);
      }
      
      setTotalResults(results?.length);
      setHasMoreResults(results?.length > page * 20);
      setIsLoading(false);
      setIsInitialLoad(false);
    }, 800);
  }, [filters]);

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
    performSearch(query, filters, 1);
    
    // Update URL
    const newUrl = query ? `/search-results-screen?q=${encodeURIComponent(query)}` : '/search-results-screen';
    window.history?.replaceState(null, '', newUrl);
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    performSearch(searchQuery, newFilters, 1);
  };

  // Handle load more
  const handleLoadMore = () => {
    if (!isLoading && hasMoreResults) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      performSearch(searchQuery, filters, nextPage);
    }
  };

  // Handle watchlist
  const handleAddToWatchlist = (coinId) => {
    setWatchlist(prev => 
      prev?.includes(coinId) 
        ? prev?.filter(id => id !== coinId)
        : [...prev, coinId]
    );
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
    setSearchResults(mockCryptoData);
    setTotalResults(mockCryptoData?.length);
    window.history?.replaceState(null, '', '/search-results-screen');
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.categories?.length > 0) count++;
    if (filters?.priceRange?.min || filters?.priceRange?.max) count++;
    if (filters?.marketCapRange?.min || filters?.marketCapRange?.max) count++;
    if (filters?.sortBy !== 'relevance') count++;
    return count;
  };

  // Handle infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement?.scrollTop
        >= document.documentElement?.offsetHeight - 1000
      ) {
        handleLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading, hasMoreResults, currentPage]);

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
        {/* Search Header */}
        <SearchHeader
          searchQuery={searchQuery}
          resultsCount={totalResults}
          onSearch={handleSearch}
          onToggleFilters={() => setIsFiltersOpen(!isFiltersOpen)}
          isFiltersOpen={isFiltersOpen}
          activeFiltersCount={getActiveFiltersCount()}
        />

        <div className="flex">
          {/* Filter Panel */}
          <div className={`
            transition-all duration-300 lg:block
            ${isFiltersOpen ? 'lg:w-80' : 'lg:w-0 lg:overflow-hidden'}
          `}>
            <FilterPanel
              isOpen={isFiltersOpen}
              onClose={() => setIsFiltersOpen(false)}
              filters={filters}
              onFiltersChange={handleFiltersChange}
              className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]"
            />
          </div>

          {/* Results Content */}
          <div className={`
            flex-1 transition-all duration-300
            ${isFiltersOpen ? 'lg:ml-6' : ''}
          `}>
            <div className="p-4 lg:p-6">
              {/* Loading State */}
              {isInitialLoad && (
                <LoadingState
                  isInitialLoad={true}
                  loadingText="Searching cryptocurrencies..."
                />
              )}

              {/* Empty State */}
              {!isInitialLoad && !isLoading && searchResults?.length === 0 && (
                <EmptyState
                  searchQuery={searchQuery}
                  onClearSearch={handleClearSearch}
                  onSuggestionClick={handleSearch}
                />
              )}

              {/* Search Suggestions */}
              {!searchQuery && !isInitialLoad && searchResults?.length > 0 && (
                <div className="mb-6">
                  <SearchSuggestions
                    suggestions={[]}
                    recentSearches={recentSearches}
                    trendingCoins={trendingCoins}
                    onSuggestionClick={handleSearch}
                  />
                </div>
              )}

              {/* Results Grid */}
              {!isInitialLoad && searchResults?.length > 0 && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                    {searchResults?.map((coin) => (
                      <SearchResultCard
                        key={coin?.id}
                        coin={coin}
                        onAddToWatchlist={handleAddToWatchlist}
                        isInWatchlist={watchlist?.includes(coin?.id)}
                      />
                    ))}
                  </div>

                  {/* Load More / Loading More */}
                  {hasMoreResults && (
                    <div className="flex justify-center">
                      {isLoading ? (
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                          <span className="text-sm font-inter">Loading more results...</span>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          iconName="ChevronDown"
                          iconPosition="right"
                          onClick={handleLoadMore}
                        >
                          Load More Results
                        </Button>
                      )}
                    </div>
                  )}

                  {/* End of Results */}
                  {!hasMoreResults && searchResults?.length > 20 && (
                    <div className="text-center py-8">
                      <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                        <Icon name="CheckCircle" size={16} />
                        <span className="text-sm font-inter">
                          You've reached the end of results
                        </span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-elevation-3 hover:scale-110 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 z-50"
        title="Scroll to top"
      >
        <Icon name="ArrowUp" size={20} className="mx-auto" />
      </button>
    </div>
  );
};

export default SearchResultsScreen;
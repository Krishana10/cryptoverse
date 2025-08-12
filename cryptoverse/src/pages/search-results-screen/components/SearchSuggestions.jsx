import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SearchSuggestions = ({ 
  suggestions = [], 
  recentSearches = [], 
  trendingCoins = [],
  onSuggestionClick = () => {},
  className = '' 
}) => {
  const navigate = useNavigate();

  const handleSuggestionClick = (suggestion) => {
    onSuggestionClick(suggestion?.name);
    navigate('/coin-detail-screen', { state: { coinId: suggestion?.id } });
  };

  const handleRecentSearchClick = (search) => {
    onSuggestionClick(search);
  };

  const handleTrendingClick = (coin) => {
    onSuggestionClick(coin?.name);
    navigate('/coin-detail-screen', { state: { coinId: coin?.id } });
  };

  if (suggestions?.length === 0 && recentSearches?.length === 0 && trendingCoins?.length === 0) {
    return null;
  }

  return (
    <div className={`bg-popover border border-border rounded-lg shadow-elevation-3 glass ${className}`}>
      {/* Search Suggestions */}
      {suggestions?.length > 0 && (
        <div className="p-4 border-b border-border">
          <h4 className="text-sm font-medium text-popover-foreground mb-3 font-inter">
            Search Results
          </h4>
          <div className="space-y-2">
            {suggestions?.map((suggestion) => (
              <button
                key={suggestion?.id}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-muted transition-colors duration-200 focus:outline-none focus:bg-muted"
              >
                <Image
                  src={suggestion?.image}
                  alt={suggestion?.name}
                  className="w-8 h-8 rounded-full"
                />
                <div className="flex-1 text-left">
                  <div className="font-medium text-popover-foreground font-inter">
                    {suggestion?.name}
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">
                    {suggestion?.symbol} • ${suggestion?.price?.toFixed(2)}
                  </div>
                </div>
                <Icon name="ArrowUpRight" size={16} className="text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Recent Searches */}
      {recentSearches?.length > 0 && (
        <div className="p-4 border-b border-border">
          <h4 className="text-sm font-medium text-popover-foreground mb-3 font-inter flex items-center space-x-2">
            <Icon name="Clock" size={16} />
            <span>Recent Searches</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {recentSearches?.map((search, index) => (
              <button
                key={index}
                onClick={() => handleRecentSearchClick(search)}
                className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-colors duration-200 font-inter"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Trending Coins */}
      {trendingCoins?.length > 0 && (
        <div className="p-4">
          <h4 className="text-sm font-medium text-popover-foreground mb-3 font-inter flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span>Trending Now</span>
          </h4>
          <div className="space-y-2">
            {trendingCoins?.map((coin) => (
              <button
                key={coin?.id}
                onClick={() => handleTrendingClick(coin)}
                className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-muted transition-colors duration-200 focus:outline-none focus:bg-muted"
              >
                <Image
                  src={coin?.image}
                  alt={coin?.name}
                  className="w-6 h-6 rounded-full"
                />
                <div className="flex-1 text-left">
                  <div className="text-sm font-medium text-popover-foreground font-inter">
                    {coin?.name}
                  </div>
                </div>
                <div className={`
                  text-xs font-mono
                  ${coin?.change24h >= 0 ? 'text-success' : 'text-destructive'}
                `}>
                  {coin?.change24h >= 0 ? '+' : ''}{coin?.change24h?.toFixed(1)}%
                </div>
                <Icon name="TrendingUp" size={14} className="text-success" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchSuggestions;
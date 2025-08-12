import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const EmptyState = ({ 
  searchQuery = '', 
  onClearSearch = () => {},
  onSuggestionClick = () => {},
  className = '' 
}) => {
  const navigate = useNavigate();

  const trendingAlternatives = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: '/assets/images/bitcoin.png', change: 2.45 },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: '/assets/images/ethereum.png', change: 1.82 },
    { id: 'cardano', name: 'Cardano', symbol: 'ADA', image: '/assets/images/cardano.png', change: 5.67 },
    { id: 'solana', name: 'Solana', symbol: 'SOL', image: '/assets/images/solana.png', change: 3.21 }
  ];

  const searchSuggestions = [
    'Bitcoin', 'Ethereum', 'DeFi tokens', 'NFT coins', 'Gaming tokens', 'Layer 2 solutions'
  ];

  const handleAlternativeClick = (coin) => {
    onSuggestionClick(coin?.name);
    navigate('/coin-detail-screen', { state: { coinId: coin?.id } });
  };

  const handleSuggestionClick = (suggestion) => {
    onSuggestionClick(suggestion);
  };

  return (
    <div className={`flex flex-col items-center justify-center py-16 px-4 ${className}`}>
      {/* Empty State Icon */}
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name="Search" size={48} className="text-muted-foreground" />
      </div>
      {/* Main Message */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2 font-inter">
          {searchQuery ? 'No results found' : 'Start your search'}
        </h2>
        <p className="text-muted-foreground font-inter max-w-md">
          {searchQuery ? (
            <>
              We couldn't find any cryptocurrencies matching "<span className="font-medium text-foreground">{searchQuery}</span>". 
              Try adjusting your search or explore trending alternatives below.
            </>
          ) : (
            'Search for cryptocurrencies, exchanges, or markets to discover investment opportunities.'
          )}
        </p>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {searchQuery && (
          <Button
            variant="outline"
            iconName="X"
            iconPosition="left"
            onClick={onClearSearch}
          >
            Clear Search
          </Button>
        )}
        <Button
          variant="default"
          iconName="TrendingUp"
          iconPosition="left"
          onClick={() => navigate('/dashboard-screen')}
        >
          View Dashboard
        </Button>
      </div>
      {/* Search Suggestions */}
      {!searchQuery && (
        <div className="w-full max-w-2xl mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4 text-center font-inter">
            Popular Searches
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {searchSuggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-colors duration-200 font-inter"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Trending Alternatives */}
      <div className="w-full max-w-2xl">
        <h3 className="text-lg font-semibold text-foreground mb-4 text-center font-inter flex items-center justify-center space-x-2">
          <Icon name="TrendingUp" size={20} className="text-success" />
          <span>Trending Now</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {trendingAlternatives?.map((coin) => (
            <button
              key={coin?.id}
              onClick={() => handleAlternativeClick(coin)}
              className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg hover:shadow-elevation-1 hover:border-primary/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
            >
              <Image
                src={coin?.image}
                alt={coin?.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1 text-left">
                <div className="font-medium text-foreground font-inter">{coin?.name}</div>
                <div className="text-sm text-muted-foreground font-mono">{coin?.symbol}</div>
              </div>
              <div className={`
                text-sm font-medium font-mono
                ${coin?.change >= 0 ? 'text-success' : 'text-destructive'}
              `}>
                {coin?.change >= 0 ? '+' : ''}{coin?.change}%
              </div>
              <Icon name="ArrowUpRight" size={16} className="text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
      {/* Help Text */}
      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground font-inter">
          Need help? Try searching by coin name, symbol, or category.
        </p>
      </div>
    </div>
  );
};

export default EmptyState;
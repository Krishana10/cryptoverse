import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SearchResultCard = ({ 
  coin = {}, 
  onAddToWatchlist = () => {},
  isInWatchlist = false,
  className = '' 
}) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [isWatchlistLoading, setIsWatchlistLoading] = useState(false);

  const handleCardClick = () => {
    navigate('/coin-detail-screen', { state: { coinId: coin?.id } });
  };

  const handleWatchlistClick = async (e) => {
    e?.stopPropagation();
    setIsWatchlistLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onAddToWatchlist(coin?.id);
      setIsWatchlistLoading(false);
    }, 500);
  };

  const formatPrice = (price) => {
    if (price >= 1) {
      return `$${price?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else {
      return `$${price?.toFixed(6)}`;
    }
  };

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12)?.toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9)?.toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6)?.toFixed(2)}M`;
    } else {
      return `$${marketCap?.toLocaleString()}`;
    }
  };

  const formatVolume = (volume) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9)?.toFixed(2)}B`;
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6)?.toFixed(2)}M`;
    } else {
      return `$${volume?.toLocaleString()}`;
    }
  };

  return (
    <div
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        bg-card border border-border rounded-lg p-4 cursor-pointer
        transition-all duration-200 hover:shadow-elevation-2 hover:scale-[1.02]
        hover:border-primary/50 glass
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Image
              src={coin?.image || '/assets/images/bitcoin.png'}
              alt={coin?.name}
              className="w-10 h-10 rounded-full"
            />
            {coin?.rank && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                {coin?.rank}
              </div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-foreground font-inter">{coin?.name}</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground font-mono">{coin?.symbol}</span>
              {coin?.category && (
                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded font-inter">
                  {coin?.category}
                </span>
              )}
            </div>
          </div>
        </div>

        <Button
          variant={isInWatchlist ? "default" : "outline"}
          size="sm"
          loading={isWatchlistLoading}
          iconName={isInWatchlist ? "Heart" : "Plus"}
          iconSize={16}
          onClick={handleWatchlistClick}
          className={`
            transition-all duration-200
            ${isHovered ? 'opacity-100' : 'opacity-70 hover:opacity-100'}
          `}
        >
          {isInWatchlist ? 'Added' : 'Watch'}
        </Button>
      </div>
      {/* Price and Change */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xl font-bold text-foreground font-mono">
            {formatPrice(coin?.price)}
          </div>
          <div className="text-sm text-muted-foreground font-inter">
            Current Price
          </div>
        </div>
        <div className="text-right">
          <div className={`
            text-sm font-medium font-mono
            ${coin?.change24h >= 0 ? 'text-success' : 'text-destructive'}
          `}>
            {coin?.change24h >= 0 ? '+' : ''}{coin?.change24h?.toFixed(2)}%
          </div>
          <div className="text-xs text-muted-foreground font-inter">
            24h Change
          </div>
        </div>
      </div>
      {/* Market Stats */}
      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="text-sm font-medium text-foreground font-mono">
            {formatMarketCap(coin?.marketCap)}
          </div>
          <div className="text-xs text-muted-foreground font-inter">
            Market Cap
          </div>
        </div>
        <div>
          <div className="text-sm font-medium text-foreground font-mono">
            {formatVolume(coin?.volume24h)}
          </div>
          <div className="text-xs text-muted-foreground font-inter">
            24h Volume
          </div>
        </div>
      </div>
      {/* Additional Info */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center space-x-4">
          {coin?.supply && (
            <div className="text-xs text-muted-foreground font-inter">
              Supply: <span className="font-mono">{coin?.supply?.toLocaleString()}</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-1 text-muted-foreground">
          <Icon name="TrendingUp" size={14} />
          <span className="text-xs font-inter">View Details</span>
        </div>
      </div>
      {/* Hover Overlay */}
      {isHovered && (
        <div className="absolute inset-0 bg-primary/5 rounded-lg pointer-events-none transition-opacity duration-200" />
      )}
    </div>
  );
};

export default SearchResultCard;
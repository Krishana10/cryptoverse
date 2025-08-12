import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const WatchlistManagement = ({ watchlist, onRemoveFromWatchlist }) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [removingItems, setRemovingItems] = useState(new Set());

  const handleRemoveItem = async (coinId) => {
    setRemovingItems(prev => new Set([...prev, coinId]));
    try {
      await onRemoveFromWatchlist(coinId);
    } catch (error) {
      console.error('Failed to remove from watchlist:', error);
    } finally {
      setRemovingItems(prev => {
        const newSet = new Set(prev);
        newSet?.delete(coinId);
        return newSet;
      });
    }
  };

  const handleViewCoin = (coinId) => {
    navigate('/coin-detail-screen', { state: { coinId } });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    })?.format(price);
  };

  const formatPercentage = (percentage) => {
    const isPositive = percentage >= 0;
    return {
      value: `${isPositive ? '+' : ''}${percentage?.toFixed(2)}%`,
      className: isPositive ? 'text-success' : 'text-destructive'
    };
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-1 mb-6">
      {/* Header */}
      <div 
        className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors duration-200"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
            <Icon name="Star" size={20} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground font-inter">
              Watchlist Management
            </h3>
            <p className="text-sm text-muted-foreground font-inter">
              {watchlist?.length} cryptocurrencies in your watchlist
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="px-3 py-1 bg-warning/10 text-warning text-sm font-medium rounded-full font-inter">
            {watchlist?.length} items
          </div>
          <Icon 
            name="ChevronDown" 
            size={20} 
            className={`text-muted-foreground transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </div>
      </div>
      {/* Content */}
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="pt-6">
            {watchlist?.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                  <Icon name="Star" size={32} className="text-muted-foreground" />
                </div>
                <h4 className="text-lg font-medium text-foreground font-inter mb-2">
                  No cryptocurrencies in watchlist
                </h4>
                <p className="text-muted-foreground font-inter mb-4">
                  Start building your watchlist by adding cryptocurrencies you want to track
                </p>
                <Button
                  variant="outline"
                  iconName="Search"
                  iconPosition="left"
                  onClick={() => navigate('/search-results-screen')}
                >
                  Browse Cryptocurrencies
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Watchlist Header */}
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-medium text-foreground font-inter">
                    Your Watchlist
                  </h4>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Plus"
                    iconPosition="left"
                    onClick={() => navigate('/search-results-screen')}
                  >
                    Add More
                  </Button>
                </div>

                {/* Watchlist Items */}
                <div className="space-y-3">
                  {watchlist?.map((coin) => {
                    const priceChange = formatPercentage(coin?.priceChange24h);
                    const isRemoving = removingItems?.has(coin?.id);

                    return (
                      <div
                        key={coin?.id}
                        className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200"
                      >
                        <div className="flex items-center space-x-4 flex-1">
                          {/* Coin Image */}
                          <div className="flex-shrink-0">
                            <Image
                              src={coin?.image}
                              alt={coin?.name}
                              className="w-10 h-10 rounded-full"
                            />
                          </div>

                          {/* Coin Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <h5 className="text-sm font-medium text-foreground font-inter truncate">
                                {coin?.name}
                              </h5>
                              <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded">
                                {coin?.symbol?.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4">
                              <span className="text-sm font-mono text-foreground">
                                {formatPrice(coin?.currentPrice)}
                              </span>
                              <span className={`text-xs font-mono ${priceChange?.className}`}>
                                {priceChange?.value}
                              </span>
                            </div>
                          </div>

                          {/* Market Cap */}
                          <div className="hidden md:block text-right">
                            <div className="text-xs text-muted-foreground font-inter">
                              Market Cap
                            </div>
                            <div className="text-sm font-mono text-foreground">
                              ${(coin?.marketCap / 1e9)?.toFixed(2)}B
                            </div>
                          </div>
                        </div>
                        {/* Actions */}
                        <div className="flex items-center space-x-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Eye"
                            onClick={() => handleViewCoin(coin?.id)}
                            className="hidden sm:flex"
                          >
                            View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Eye"
                            onClick={() => handleViewCoin(coin?.id)}
                            className="sm:hidden"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Trash2"
                            loading={isRemoving}
                            onClick={() => handleRemoveItem(coin?.id)}
                            className="text-destructive hover:text-destructive"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    iconName="TrendingUp"
                    iconPosition="left"
                    onClick={() => navigate('/dashboard-screen')}
                    className="flex-1"
                  >
                    View Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    iconName="Search"
                    iconPosition="left"
                    onClick={() => navigate('/search-results-screen')}
                    className="flex-1"
                  >
                    Discover More
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchlistManagement;
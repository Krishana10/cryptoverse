import React from 'react';
import CryptoCard from './CryptoCard';
import Icon from '../../../components/AppIcon';


const CryptoGrid = ({ 
  cryptos, 
  viewMode, 
  onAddToWatchlist, 
  watchlist = [], 
  isLoading = false 
}) => {
  const isInWatchlist = (cryptoId) => {
    return watchlist?.some(item => item?.id === cryptoId);
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <div className={`
        grid gap-6
        ${viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :'grid-cols-1'
        }
      `}>
        {Array.from({ length: 9 })?.map((_, index) => (
          <div key={index} className="glass rounded-xl p-6 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-full"></div>
                <div className="space-y-2">
                  <div className="w-24 h-4 bg-muted rounded"></div>
                  <div className="w-16 h-3 bg-muted rounded"></div>
                </div>
              </div>
              <div className="w-8 h-8 bg-muted rounded-lg"></div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="w-32 h-8 bg-muted rounded"></div>
                <div className="w-20 h-6 bg-muted rounded"></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="w-20 h-8 bg-muted rounded"></div>
                <div className="space-y-1">
                  <div className="w-16 h-3 bg-muted rounded"></div>
                  <div className="w-20 h-4 bg-muted rounded"></div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
              <div className="space-y-2">
                <div className="w-16 h-3 bg-muted rounded"></div>
                <div className="w-20 h-4 bg-muted rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-3 bg-muted rounded"></div>
                <div className="w-16 h-4 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state
  if (!cryptos || cryptos?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <Icon name="TrendingUp" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground font-inter mb-2">
          No cryptocurrencies found
        </h3>
        <p className="text-muted-foreground font-inter">
          Try adjusting your filters or refresh the data
        </p>
      </div>
    );
  }

  return (
    <div className={`
      grid gap-6 transition-all duration-300
      ${viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :'grid-cols-1 max-w-4xl mx-auto'
      }
    `}>
      {cryptos?.map((crypto, index) => (
        <div
          key={crypto.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <CryptoCard
            crypto={crypto}
            onAddToWatchlist={onAddToWatchlist}
            isInWatchlist={isInWatchlist(crypto.id)}
          />
        </div>
      ))}
    </div>
  );
};

export default CryptoGrid;
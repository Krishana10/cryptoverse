import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CoinHeader = ({ coin, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-muted rounded-full animate-pulse"></div>
          <div className="flex-1">
            <div className="h-8 bg-muted rounded animate-pulse mb-2"></div>
            <div className="h-4 bg-muted rounded animate-pulse w-24"></div>
          </div>
          <div className="text-right">
            <div className="h-10 bg-muted rounded animate-pulse mb-2 w-32"></div>
            <div className="h-6 bg-muted rounded animate-pulse w-20"></div>
          </div>
        </div>
      </div>
    );
  }

  const priceChange = coin?.priceChange24h || 0;
  const isPositive = priceChange >= 0;

  return (
    <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border hover-lift">
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
        {/* Coin Logo and Info */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={coin?.image || '/assets/images/bitcoin.png'}
              alt={coin?.name || 'Cryptocurrency'}
              className="w-16 h-16 rounded-full shadow-crypto"
            />
            <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
              #{coin?.rank || 1}
            </div>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-foreground font-inter">
              {coin?.name || 'Bitcoin'}
            </h1>
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground font-mono text-sm bg-muted px-2 py-1 rounded">
                {coin?.symbol || 'BTC'}
              </span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-xs text-success font-mono">Live</span>
              </div>
            </div>
          </div>
        </div>

        {/* Price and Change */}
        <div className="flex-1 sm:text-right">
          <div className="text-3xl font-bold text-foreground font-mono mb-1">
            ${coin?.price || '43,250.00'}
          </div>
          <div className={`flex items-center space-x-1 ${isPositive ? 'text-success' : 'text-destructive'} sm:justify-end`}>
            <Icon 
              name={isPositive ? 'TrendingUp' : 'TrendingDown'} 
              size={16} 
            />
            <span className="font-medium font-mono">
              {isPositive ? '+' : ''}{priceChange?.toFixed(2)}%
            </span>
            <span className="text-muted-foreground text-sm">24h</span>
          </div>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-xs text-muted-foreground mb-1">Market Cap</div>
          <div className="font-semibold font-mono text-sm">
            ${coin?.marketCap || '825.4B'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-muted-foreground mb-1">Volume 24h</div>
          <div className="font-semibold font-mono text-sm">
            ${coin?.volume24h || '18.2B'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-muted-foreground mb-1">Circulating</div>
          <div className="font-semibold font-mono text-sm">
            {coin?.circulatingSupply || '19.8M'} {coin?.symbol || 'BTC'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-muted-foreground mb-1">All Time High</div>
          <div className="font-semibold font-mono text-sm">
            ${coin?.allTimeHigh || '69,045'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinHeader;
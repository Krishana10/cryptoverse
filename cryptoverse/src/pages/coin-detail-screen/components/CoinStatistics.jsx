import React from 'react';
import Icon from '../../../components/AppIcon';

const CoinStatistics = ({ coin, isLoading }) => {
  const statisticsData = [
    {
      label: 'Market Cap',
      value: coin?.marketCap || '$825.4B',
      icon: 'TrendingUp',
      description: 'Total market value of all coins in circulation'
    },
    {
      label: 'Circulating Supply',
      value: `${coin?.circulatingSupply || '19.8M'} ${coin?.symbol || 'BTC'}`,
      icon: 'Coins',
      description: 'Number of coins currently in circulation'
    },
    {
      label: 'Total Supply',
      value: `${coin?.totalSupply || '21M'} ${coin?.symbol || 'BTC'}`,
      icon: 'Database',
      description: 'Maximum number of coins that will ever exist'
    },
    {
      label: '24h Volume',
      value: coin?.volume24h || '$18.2B',
      icon: 'BarChart3',
      description: 'Total trading volume in the last 24 hours'
    },
    {
      label: 'All-Time High',
      value: coin?.allTimeHigh || '$69,045',
      icon: 'ArrowUp',
      description: 'Highest price ever recorded',
      change: coin?.athChange || '-37.4%',
      changeColor: 'text-destructive'
    },
    {
      label: 'All-Time Low',
      value: coin?.allTimeLow || '$67.81',
      icon: 'ArrowDown',
      description: 'Lowest price ever recorded',
      change: coin?.atlChange || '+63,642%',
      changeColor: 'text-success'
    },
    {
      label: 'Price Change 7d',
      value: coin?.priceChange7d || '+2.8%',
      icon: 'Calendar',
      description: 'Price change over the last 7 days',
      isPercentage: true
    },
    {
      label: 'Price Change 30d',
      value: coin?.priceChange30d || '+12.5%',
      icon: 'CalendarDays',
      description: 'Price change over the last 30 days',
      isPercentage: true
    }
  ];

  if (isLoading) {
    return (
      <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
        <div className="h-6 bg-muted rounded animate-pulse mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(8)]?.map((_, index) => (
            <div key={index} className="p-4 bg-muted rounded-lg animate-pulse">
              <div className="h-4 bg-background rounded mb-2"></div>
              <div className="h-6 bg-background rounded mb-1"></div>
              <div className="h-3 bg-background rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const getValueColor = (item) => {
    if (item?.isPercentage) {
      // Ensure value is a string before calling replace
      const valueStr = String(item?.value || '');
      const value = parseFloat(valueStr?.replace('%', ''));
      return value >= 0 ? 'text-success' : 'text-destructive';
    }
    return 'text-foreground';
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground font-inter mb-2">Market Statistics</h2>
        <p className="text-sm text-muted-foreground">Comprehensive market data and metrics</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statisticsData?.map((stat, index) => (
          <div 
            key={index}
            className="p-4 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors duration-200 hover-lift"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon 
                    name={stat?.icon} 
                    size={16} 
                    className="text-primary"
                  />
                </div>
                <span className="text-sm font-medium text-muted-foreground font-inter">
                  {stat?.label}
                </span>
              </div>
              {stat?.change && (
                <span className={`text-xs font-mono ${stat?.changeColor}`}>
                  {stat?.change}
                </span>
              )}
            </div>
            
            <div className={`text-lg font-semibold font-mono mb-1 ${getValueColor(stat)}`}>
              {stat?.value}
            </div>
            
            <p className="text-xs text-muted-foreground leading-relaxed">
              {stat?.description}
            </p>
          </div>
        ))}
      </div>
      {/* Additional Market Info */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-xs text-muted-foreground mb-1">Market Dominance</div>
            <div className="text-lg font-semibold text-foreground font-mono">
              {coin?.marketDominance || '42.8%'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-muted-foreground mb-1">Fully Diluted Valuation</div>
            <div className="text-lg font-semibold text-foreground font-mono">
              ${coin?.fullyDilutedValuation || '908.2B'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-muted-foreground mb-1">Last Updated</div>
            <div className="text-sm font-mono text-muted-foreground">
              {new Date()?.toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinStatistics;
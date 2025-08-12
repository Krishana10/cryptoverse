import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CryptoCard = ({ crypto, onAddToWatchlist, isInWatchlist = false }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price) => {
    if (price >= 1) return `$${price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return `$${price?.toFixed(6)}`;
  };

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12)?.toFixed(2)}T`;
    if (marketCap >= 1e9) return `$${(marketCap / 1e9)?.toFixed(2)}B`;
    if (marketCap >= 1e6) return `$${(marketCap / 1e6)?.toFixed(2)}M`;
    return `$${marketCap?.toLocaleString()}`;
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-destructive';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

  const handleCardClick = () => {
    navigate('/coin-detail-screen', { state: { coinId: crypto.id, coinData: crypto } });
  };

  const handleWatchlistClick = (e) => {
    e?.stopPropagation();
    onAddToWatchlist(crypto);
  };

  // Generate mini sparkline data
  const generateSparklineData = () => {
    const points = [];
    const baseValue = 50;
    for (let i = 0; i < 20; i++) {
      const variation = (Math.random() - 0.5) * 20;
      const trend = crypto.change24h > 0 ? i * 2 : -i * 1.5;
      points?.push(baseValue + variation + trend);
    }
    return points;
  };

  const sparklineData = generateSparklineData();
  const minValue = Math.min(...sparklineData);
  const maxValue = Math.max(...sparklineData);
  const range = maxValue - minValue;

  const createSparklinePath = () => {
    const width = 80;
    const height = 30;
    const points = sparklineData?.map((value, index) => {
      const x = (index / (sparklineData?.length - 1)) * width;
      const y = height - ((value - minValue) / range) * height;
      return `${x},${y}`;
    });
    return `M ${points?.join(' L ')}`;
  };

  return (
    <div
      className="glass rounded-xl p-6 hover-lift cursor-pointer transition-all duration-300 border border-border/50 hover:border-primary/30"
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Image
              src={crypto.image}
              alt={crypto.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-background flex items-center justify-center">
              <span className="text-xs font-bold text-white">{crypto.rank}</span>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-foreground font-inter">{crypto.name}</h3>
            <p className="text-sm text-muted-foreground font-mono">{crypto.symbol}</p>
          </div>
        </div>
        
        <button
          onClick={handleWatchlistClick}
          className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
            isInWatchlist 
              ? 'bg-accent text-accent-foreground' 
              : 'hover:bg-muted text-muted-foreground hover:text-foreground'
          }`}
          title={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          <Icon 
            name={isInWatchlist ? 'Star' : 'StarOff'} 
            size={16} 
            strokeWidth={isInWatchlist ? 0 : 2}
            fill={isInWatchlist ? 'currentColor' : 'none'}
          />
        </button>
      </div>
      {/* Price and Change */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-foreground font-mono">
            {formatPrice(crypto.price)}
          </span>
          <div className={`flex items-center space-x-1 ${getChangeColor(crypto.change24h)}`}>
            <Icon name={getChangeIcon(crypto.change24h)} size={14} strokeWidth={2} />
            <span className="text-sm font-mono">
              {crypto.change24h > 0 ? '+' : ''}{crypto.change24h?.toFixed(2)}%
            </span>
          </div>
        </div>
        
        {/* Mini Sparkline */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <svg width="80" height="30" className="overflow-visible">
              <path
                d={createSparklinePath()}
                fill="none"
                stroke={crypto.change24h > 0 ? 'rgb(5, 150, 105)' : 'rgb(220, 38, 38)'}
                strokeWidth="2"
                className="opacity-70"
              />
            </svg>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground font-mono">Market Cap</p>
            <p className="text-sm font-semibold text-foreground font-mono">
              {formatMarketCap(crypto.marketCap)}
            </p>
          </div>
        </div>
      </div>
      {/* Additional Info */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
        <div>
          <p className="text-xs text-muted-foreground font-inter mb-1">Volume (24h)</p>
          <p className="text-sm font-semibold text-foreground font-mono">
            {formatMarketCap(crypto.volume24h)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-inter mb-1">Supply</p>
          <p className="text-sm font-semibold text-foreground font-mono">
            {crypto.supply ? `${(crypto.supply / 1e6)?.toFixed(1)}M` : 'N/A'}
          </p>
        </div>
      </div>
      {/* Hover Effect Indicator */}
      {isHovered && (
        <div className="absolute inset-0 rounded-xl bg-primary/5 pointer-events-none transition-opacity duration-300" />
      )}
    </div>
  );
};

export default CryptoCard;
import React from 'react';
import Icon from '../../../components/AppIcon';

const GlobalStatsCard = ({ title, value, change, changeType, icon, isLoading = false }) => {
  const formatValue = (val) => {
    if (typeof val === 'number') {
      if (val >= 1e12) return `$${(val / 1e12)?.toFixed(2)}T`;
      if (val >= 1e9) return `$${(val / 1e9)?.toFixed(2)}B`;
      if (val >= 1e6) return `$${(val / 1e6)?.toFixed(2)}M`;
      return `$${val?.toLocaleString()}`;
    }
    return val;
  };

  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-success';
    if (changeType === 'negative') return 'text-destructive';
    return 'text-muted-foreground';
  };

  const getChangeIcon = () => {
    if (changeType === 'positive') return 'TrendingUp';
    if (changeType === 'negative') return 'TrendingDown';
    return 'Minus';
  };

  if (isLoading) {
    return (
      <div className="glass rounded-xl p-6 hover-lift">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-muted rounded-lg animate-pulse"></div>
          <div className="w-6 h-6 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="space-y-2">
          <div className="w-20 h-4 bg-muted rounded animate-pulse"></div>
          <div className="w-32 h-8 bg-muted rounded animate-pulse"></div>
          <div className="w-24 h-4 bg-muted rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl p-6 hover-lift transition-all duration-300 border border-border/50">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-lg gradient-crypto flex items-center justify-center shadow-crypto">
          <Icon name={icon} size={24} color="white" strokeWidth={2} />
        </div>
        <div className={`flex items-center space-x-1 ${getChangeColor()}`}>
          <Icon name={getChangeIcon()} size={16} strokeWidth={2} />
          <span className="text-sm font-mono">{change}</span>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground font-inter">{title}</p>
        <p className="text-2xl font-bold text-foreground font-inter">{formatValue(value)}</p>
        <p className="text-xs text-muted-foreground font-mono">
          Last updated: {new Date()?.toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
};

export default GlobalStatsCard;
import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingState = ({ 
  isInitialLoad = false,
  loadingText = 'Searching cryptocurrencies...',
  className = '' 
}) => {
  const SkeletonCard = () => (
    <div className="bg-card border border-border rounded-lg p-4 glass animate-pulse">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-muted rounded-full"></div>
          <div>
            <div className="w-24 h-4 bg-muted rounded mb-2"></div>
            <div className="w-16 h-3 bg-muted rounded"></div>
          </div>
        </div>
        <div className="w-16 h-8 bg-muted rounded"></div>
      </div>

      {/* Price and Change */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="w-20 h-6 bg-muted rounded mb-1"></div>
          <div className="w-16 h-3 bg-muted rounded"></div>
        </div>
        <div className="text-right">
          <div className="w-12 h-4 bg-muted rounded mb-1"></div>
          <div className="w-14 h-3 bg-muted rounded"></div>
        </div>
      </div>

      {/* Market Stats */}
      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="w-16 h-4 bg-muted rounded mb-1"></div>
          <div className="w-12 h-3 bg-muted rounded"></div>
        </div>
        <div>
          <div className="w-16 h-4 bg-muted rounded mb-1"></div>
          <div className="w-12 h-3 bg-muted rounded"></div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="w-20 h-3 bg-muted rounded"></div>
        <div className="w-16 h-3 bg-muted rounded"></div>
      </div>
    </div>
  );

  if (isInitialLoad) {
    return (
      <div className={`flex flex-col items-center justify-center py-16 px-4 ${className}`}>
        {/* Loading Animation */}
        <div className="relative mb-6">
          <div className="w-16 h-16 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon name="Search" size={24} className="text-primary" />
          </div>
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2 font-inter">
            {loadingText}
          </h3>
          <p className="text-muted-foreground font-inter">
            Please wait while we fetch the latest data...
          </p>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center space-x-2 mt-6">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Loading Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        <span className="text-sm text-muted-foreground font-inter">{loadingText}</span>
      </div>
      {/* Skeleton Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 9 })?.map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
      {/* Loading More Indicator */}
      <div className="flex items-center justify-center mt-8">
        <div className="flex items-center space-x-2 text-muted-foreground">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-inter">Loading more results...</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingState;
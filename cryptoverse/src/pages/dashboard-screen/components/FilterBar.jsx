import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const FilterBar = ({ 
  sortBy, 
  setSortBy, 
  viewMode, 
  setViewMode, 
  onRefresh, 
  isRefreshing = false 
}) => {
  const sortOptions = [
    { value: 'rank', label: 'Market Cap' },
    { value: 'price', label: 'Price' },
    { value: 'change24h', label: '24h Change' },
    { value: 'volume24h', label: '24h Volume' },
    { value: 'name', label: 'Name' }
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
      {/* Left Section - Sort and View Controls */}
      <div className="flex items-center space-x-4">
        <div className="w-48">
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            placeholder="Sort by..."
            className="text-sm"
          />
        </div>
        
        {/* View Mode Toggle */}
        <div className="flex items-center bg-muted rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-all duration-200 ${
              viewMode === 'grid' ?'bg-background shadow-sm text-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
            title="Grid view"
          >
            <Icon name="Grid3X3" size={16} strokeWidth={2} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-all duration-200 ${
              viewMode === 'list' ?'bg-background shadow-sm text-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
            title="List view"
          >
            <Icon name="List" size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center space-x-3">
        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Refresh data"
        >
          <Icon 
            name="RefreshCw" 
            size={16} 
            strokeWidth={2}
            className={isRefreshing ? 'animate-spin' : ''}
          />
          <span className="text-sm font-medium font-inter hidden sm:inline">
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </span>
        </button>

        {/* Live Status Indicator */}
        <div className="flex items-center space-x-2 px-3 py-2 glass rounded-lg">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground font-mono">Live</span>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
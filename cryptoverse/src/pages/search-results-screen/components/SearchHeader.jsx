import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import SearchBar from '../../../components/ui/SearchBar';

const SearchHeader = ({ 
  searchQuery = '', 
  resultsCount = 0, 
  onSearch = () => {}, 
  onToggleFilters = () => {},
  isFiltersOpen = false,
  activeFiltersCount = 0,
  className = '' 
}) => {
  const formatResultsCount = (count) => {
    if (count >= 1000) {
      return `${(count / 1000)?.toFixed(1)}K`;
    }
    return count?.toString();
  };

  return (
    <div className={`bg-card border-b border-border ${className}`}>
      <div className="p-4 lg:p-6">
        {/* Search Bar */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1">
            <SearchBar
              onSearch={onSearch}
              placeholder="Search cryptocurrencies, exchanges, or markets..."
              showSuggestions={true}
              size="lg"
            />
          </div>
          
          {/* Mobile Filter Toggle */}
          <Button
            variant="outline"
            size="lg"
            iconName="Filter"
            iconPosition="left"
            onClick={onToggleFilters}
            className="lg:hidden relative"
          >
            Filters
            {activeFiltersCount > 0 && (
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                {activeFiltersCount}
              </div>
            )}
          </Button>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="Search" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-inter">
                {searchQuery ? (
                  <>
                    Results for "<span className="font-medium text-foreground">{searchQuery}</span>"
                  </>
                ) : (
                  'All cryptocurrencies'
                )}
              </span>
            </div>
            
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-success font-mono">Live</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground font-inter">
              <span className="font-medium text-foreground font-mono">
                {formatResultsCount(resultsCount)}
              </span> results found
            </span>
            
            {/* Desktop Filter Toggle */}
            <Button
              variant={isFiltersOpen ? "default" : "outline"}
              size="sm"
              iconName="Filter"
              iconPosition="left"
              onClick={onToggleFilters}
              className="hidden lg:flex relative"
            >
              {isFiltersOpen ? 'Hide Filters' : 'Show Filters'}
              {activeFiltersCount > 0 && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                  {activeFiltersCount}
                </div>
              )}
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={14} className="text-primary" />
              <span className="text-xs text-muted-foreground font-inter">Active filters:</span>
              <div className="flex items-center space-x-2">
                <div className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-inter">
                  {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} applied
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchHeader;
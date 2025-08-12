import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  isOpen = false, 
  onClose = () => {}, 
  filters = {}, 
  onFiltersChange = () => {},
  className = '' 
}) => {
  const [localFilters, setLocalFilters] = useState({
    categories: [],
    priceRange: { min: '', max: '' },
    marketCapRange: { min: '', max: '' },
    sortBy: 'relevance',
    ...filters
  });

  const categoryOptions = [
    { id: 'coins', label: 'Coins', count: 15420 },
    { id: 'defi', label: 'DeFi', count: 2850 },
    { id: 'nft', label: 'NFT', count: 1240 },
    { id: 'gaming', label: 'Gaming', count: 890 },
    { id: 'metaverse', label: 'Metaverse', count: 650 },
    { id: 'layer1', label: 'Layer 1', count: 420 },
    { id: 'layer2', label: 'Layer 2', count: 180 }
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'market_cap_desc', label: 'Market Cap: High to Low' },
    { value: 'volume_desc', label: '24h Volume: High to Low' },
    { value: 'change_desc', label: '24h Change: High to Low' }
  ];

  const handleCategoryChange = (categoryId, checked) => {
    const updatedCategories = checked
      ? [...localFilters?.categories, categoryId]
      : localFilters?.categories?.filter(id => id !== categoryId);
    
    const newFilters = { ...localFilters, categories: updatedCategories };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handlePriceRangeChange = (field, value) => {
    const newFilters = {
      ...localFilters,
      priceRange: { ...localFilters?.priceRange, [field]: value }
    };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleMarketCapRangeChange = (field, value) => {
    const newFilters = {
      ...localFilters,
      marketCapRange: { ...localFilters?.marketCapRange, [field]: value }
    };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSortChange = (value) => {
    const newFilters = { ...localFilters, sortBy: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      categories: [],
      priceRange: { min: '', max: '' },
      marketCapRange: { min: '', max: '' },
      sortBy: 'relevance'
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (localFilters?.categories?.length > 0) count++;
    if (localFilters?.priceRange?.min || localFilters?.priceRange?.max) count++;
    if (localFilters?.marketCapRange?.min || localFilters?.marketCapRange?.max) count++;
    if (localFilters?.sortBy !== 'relevance') count++;
    return count;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-[999] backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      {/* Filter Panel */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-full lg:h-auto w-80 lg:w-full
        bg-card border-r lg:border-r-0 lg:border border-border z-[1000] lg:z-auto
        transform transition-transform duration-300 ease-crypto lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        shadow-elevation-2 lg:shadow-none glass lg:glass-none rounded-none lg:rounded-lg
        ${className}
      `}>
        <div className="h-full lg:h-auto overflow-y-auto scrollbar-thin">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border lg:border-b-0">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={20} className="text-primary" />
              <h3 className="font-semibold text-foreground font-inter">Filters</h3>
              {getActiveFiltersCount() > 0 && (
                <div className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                  {getActiveFiltersCount()}
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="lg:hidden"
              >
                <Icon name="X" size={18} />
              </Button>
            </div>
          </div>

          <div className="p-4 space-y-6">
            {/* Categories */}
            <div>
              <h4 className="font-medium text-foreground mb-3 font-inter">Categories</h4>
              <div className="space-y-2">
                {categoryOptions?.map((category) => (
                  <div key={category?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={category?.label}
                      checked={localFilters?.categories?.includes(category?.id)}
                      onChange={(e) => handleCategoryChange(category?.id, e?.target?.checked)}
                      className="flex-1"
                    />
                    <span className="text-xs text-muted-foreground font-mono ml-2">
                      {category?.count?.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="font-medium text-foreground mb-3 font-inter">Price Range (USD)</h4>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="number"
                  placeholder="Min"
                  value={localFilters?.priceRange?.min}
                  onChange={(e) => handlePriceRangeChange('min', e?.target?.value)}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={localFilters?.priceRange?.max}
                  onChange={(e) => handlePriceRangeChange('max', e?.target?.value)}
                />
              </div>
            </div>

            {/* Market Cap Range */}
            <div>
              <h4 className="font-medium text-foreground mb-3 font-inter">Market Cap (USD)</h4>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="number"
                  placeholder="Min"
                  value={localFilters?.marketCapRange?.min}
                  onChange={(e) => handleMarketCapRangeChange('min', e?.target?.value)}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={localFilters?.marketCapRange?.max}
                  onChange={(e) => handleMarketCapRangeChange('max', e?.target?.value)}
                />
              </div>
            </div>

            {/* Sort By */}
            <div>
              <h4 className="font-medium text-foreground mb-3 font-inter">Sort By</h4>
              <div className="space-y-2">
                {sortOptions?.map((option) => (
                  <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="sortBy"
                      value={option?.value}
                      checked={localFilters?.sortBy === option?.value}
                      onChange={(e) => handleSortChange(e?.target?.value)}
                      className="w-4 h-4 text-primary bg-input border-border focus:ring-primary focus:ring-2"
                    />
                    <span className="text-sm text-foreground font-inter">{option?.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Quick Filters */}
            <div>
              <h4 className="font-medium text-foreground mb-3 font-inter">Quick Filters</h4>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCategoryChange('defi', !localFilters?.categories?.includes('defi'))}
                  className={localFilters?.categories?.includes('defi') ? 'bg-primary text-primary-foreground' : ''}
                >
                  DeFi
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCategoryChange('nft', !localFilters?.categories?.includes('nft'))}
                  className={localFilters?.categories?.includes('nft') ? 'bg-primary text-primary-foreground' : ''}
                >
                  NFT
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCategoryChange('gaming', !localFilters?.categories?.includes('gaming'))}
                  className={localFilters?.categories?.includes('gaming') ? 'bg-primary text-primary-foreground' : ''}
                >
                  Gaming
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Image from '../AppImage';

const SearchBar = ({ 
  onSearch = () => {}, 
  placeholder = "Search cryptocurrencies...",
  showSuggestions = true,
  className = '',
  size = 'default' // 'sm', 'default', 'lg'
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Mock cryptocurrency data for suggestions
  const mockCryptos = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: '/assets/images/bitcoin.png', price: '$43,250.00' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: '/assets/images/ethereum.png', price: '$2,650.00' },
    { id: 'cardano', name: 'Cardano', symbol: 'ADA', image: '/assets/images/cardano.png', price: '$0.45' },
    { id: 'solana', name: 'Solana', symbol: 'SOL', image: '/assets/images/solana.png', price: '$98.50' },
    { id: 'polkadot', name: 'Polkadot', symbol: 'DOT', image: '/assets/images/polkadot.png', price: '$7.25' },
    { id: 'chainlink', name: 'Chainlink', symbol: 'LINK', image: '/assets/images/chainlink.png', price: '$14.80' },
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC', image: '/assets/images/litecoin.png', price: '$72.30' },
    { id: 'polygon', name: 'Polygon', symbol: 'MATIC', image: '/assets/images/polygon.png', price: '$0.85' },
  ];

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (query?.trim() && showSuggestions) {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
          const filtered = mockCryptos?.filter(crypto =>
            crypto.name?.toLowerCase()?.includes(query?.toLowerCase()) ||
            crypto.symbol?.toLowerCase()?.includes(query?.toLowerCase())
          )?.slice(0, 6);
          setSuggestions(filtered);
          setIsLoading(false);
        }, 300);
      } else {
        setSuggestions([]);
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [query, showSuggestions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef?.current && 
        !inputRef?.current?.contains(event.target) &&
        suggestionsRef?.current &&
        !suggestionsRef?.current?.contains(event.target)
      ) {
        setIsFocused(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    setQuery(e?.target?.value);
    setSelectedIndex(-1);
  };

  const handleInputFocus = () => {
    setIsFocused(true);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (query?.trim()) {
      if (selectedIndex >= 0 && suggestions?.[selectedIndex]) {
        handleSuggestionClick(suggestions?.[selectedIndex]);
      } else {
        onSearch(query?.trim());
        navigate('/search-results-screen');
        setIsFocused(false);
      }
    }
  };

  const handleSuggestionClick = (crypto) => {
    setQuery(crypto.name);
    onSearch(crypto.name);
    navigate('/coin-detail-screen', { state: { coinId: crypto.id } });
    setIsFocused(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!suggestions?.length) return;

    switch (e?.key) {
      case 'ArrowDown':
        e?.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions?.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e?.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Escape':
        setIsFocused(false);
        setSelectedIndex(-1);
        inputRef?.current?.blur();
        break;
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-10 text-sm';
      case 'lg':
        return 'h-14 text-lg';
      default:
        return 'h-12 text-base';
    }
  };

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className={`
          relative flex items-center bg-input border border-border rounded-lg
          transition-all duration-200 focus-within:ring-2 focus-within:ring-primary 
          focus-within:border-transparent hover:border-primary/50
          ${getSizeClasses()}
        `}>
          <div className="flex-shrink-0 pl-4">
            <Icon 
              name="Search" 
              size={size === 'lg' ? 22 : size === 'sm' ? 16 : 18} 
              className="text-muted-foreground"
            />
          </div>
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 px-3 py-0 bg-transparent border-none outline-none font-inter placeholder-muted-foreground text-foreground"
          />

          {isLoading && (
            <div className="flex-shrink-0 pr-4">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {query && !isLoading && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSuggestions([]);
                inputRef?.current?.focus();
              }}
              className="flex-shrink-0 pr-4 hover:text-foreground transition-colors duration-200"
            >
              <Icon 
                name="X" 
                size={16} 
                className="text-muted-foreground hover:text-foreground"
              />
            </button>
          )}
        </div>
      </form>
      {/* Suggestions Dropdown */}
      {isFocused && showSuggestions && (suggestions?.length > 0 || isLoading) && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-elevation-3 glass animate-fade-in z-50 max-h-80 overflow-y-auto scrollbar-thin"
        >
          {isLoading ? (
            <div className="p-4 text-center">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-muted-foreground font-inter">Searching...</span>
              </div>
            </div>
          ) : (
            <div className="py-2">
              {suggestions?.map((crypto, index) => (
                <button
                  key={crypto.id}
                  onClick={() => handleSuggestionClick(crypto)}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 text-left
                    transition-colors duration-200 hover:bg-muted focus:outline-none focus:bg-muted
                    ${selectedIndex === index ? 'bg-muted' : ''}
                  `}
                >
                  <div className="flex-shrink-0">
                    <Image
                      src={crypto.image}
                      alt={crypto.name}
                      className="w-8 h-8 rounded-full"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-popover-foreground font-inter truncate">
                        {crypto.name}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded">
                        {crypto.symbol}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <span className="text-sm font-mono text-popover-foreground">
                      {crypto.price}
                    </span>
                  </div>
                </button>
              ))}
              
              {query && (
                <div className="border-t border-border mt-2 pt-2">
                  <button
                    onClick={() => {
                      onSearch(query);
                      navigate('/search-results-screen');
                      setIsFocused(false);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-muted transition-colors duration-200 focus:outline-none focus:bg-muted"
                  >
                    <Icon name="Search" size={16} className="text-primary" />
                    <span className="text-sm text-popover-foreground font-inter">
                      Search for "<span className="font-medium">{query}</span>"
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
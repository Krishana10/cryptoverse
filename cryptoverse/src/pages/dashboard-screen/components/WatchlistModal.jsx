import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const WatchlistModal = ({ isOpen, onClose, watchlist = [], onRemoveFromWatchlist }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const formatPrice = (price) => {
    if (price >= 1) return `$${price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return `$${price?.toFixed(6)}`;
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-destructive';
    return 'text-muted-foreground';
  };

  const handleCoinClick = (crypto) => {
    navigate('/coin-detail-screen', { state: { coinId: crypto.id, coinData: crypto } });
    onClose();
  };

  const handleRemove = (e, crypto) => {
    e?.stopPropagation();
    onRemoveFromWatchlist(crypto);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative w-full max-w-2xl mx-4 max-h-[80vh] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Icon name="Star" size={20} className="text-accent" fill="currentColor" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground font-inter">
                My Watchlist
              </h2>
              <p className="text-sm text-muted-foreground font-inter">
                {watchlist?.length} {watchlist?.length === 1 ? 'cryptocurrency' : 'cryptocurrencies'} tracked
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-muted"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>
        
        {/* Content */}
        <div className="overflow-y-auto max-h-[60vh] scrollbar-thin">
          {watchlist?.length === 0 ? (
            <div className="text-center py-12 px-6">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Icon name="StarOff" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground font-inter mb-2">
                Your watchlist is empty
              </h3>
              <p className="text-muted-foreground font-inter mb-6">
                Add cryptocurrencies to your watchlist to track them easily
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  navigate('/search-results-screen');
                  onClose();
                }}
                iconName="Search"
                iconPosition="left"
              >
                Search Cryptocurrencies
              </Button>
            </div>
          ) : (
            <div className="p-6 space-y-4">
              {watchlist?.map((crypto) => (
                <div
                  key={crypto.id}
                  className="flex items-center justify-between p-4 glass rounded-lg hover:bg-muted/50 cursor-pointer transition-all duration-200"
                  onClick={() => handleCoinClick(crypto)}
                >
                  <div className="flex items-center space-x-4">
                    <Image
                      src={crypto.image}
                      alt={crypto.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h3 className="font-medium text-foreground font-inter">
                        {crypto.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-mono">
                        {crypto.symbol}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="font-semibold text-foreground font-mono">
                        {formatPrice(crypto.price)}
                      </p>
                      <p className={`text-sm font-mono ${getChangeColor(crypto.change24h)}`}>
                        {crypto.change24h > 0 ? '+' : ''}{crypto.change24h?.toFixed(2)}%
                      </p>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handleRemove(e, crypto)}
                      className="hover:bg-destructive/10 hover:text-destructive"
                      title="Remove from watchlist"
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Footer */}
        {watchlist?.length > 0 && (
          <div className="p-6 border-t border-border bg-muted/20">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground font-inter">
                Last updated: {new Date()?.toLocaleTimeString()}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigate('/search-results-screen');
                  onClose();
                }}
                iconName="Plus"
                iconPosition="left"
              >
                Add More
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WatchlistModal;
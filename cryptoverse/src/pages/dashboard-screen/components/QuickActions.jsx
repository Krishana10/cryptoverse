import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onOpenWatchlist, watchlistCount = 0 }) => {
  const navigate = useNavigate();

  const quickActionItems = [
    {
      id: 'search',
      label: 'Search Coins',
      description: 'Find specific cryptocurrencies',
      icon: 'Search',
      action: () => navigate('/search-results-screen'),
      variant: 'outline'
    },
    {
      id: 'watchlist',
      label: 'My Watchlist',
      description: `${watchlistCount} coins tracked`,
      icon: 'Star',
      action: onOpenWatchlist,
      variant: 'secondary',
      badge: watchlistCount > 0 ? watchlistCount : null
    },
    {
      id: 'profile',
      label: 'Profile',
      description: 'Account settings',
      icon: 'User',
      action: () => navigate('/user-profile-screen'),
      variant: 'ghost'
    }
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground font-inter">
          Quick Actions
        </h2>
        <div className="flex items-center space-x-1 text-xs text-muted-foreground font-mono">
          <Icon name="Zap" size={14} className="text-accent" />
          <span>Fast access</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickActionItems?.map((item) => (
          <div
            key={item?.id}
            className="glass rounded-lg p-4 hover-lift cursor-pointer transition-all duration-200 border border-border/50 hover:border-primary/30"
            onClick={item?.action}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`
                w-10 h-10 rounded-lg flex items-center justify-center
                ${item?.variant === 'outline' ? 'bg-primary/10 text-primary' : 
                  item?.variant === 'secondary'? 'bg-secondary/10 text-secondary' : 'bg-muted text-muted-foreground'}
              `}>
                <Icon name={item?.icon} size={20} strokeWidth={2} />
              </div>
              
              {item?.badge && (
                <div className="w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">{item?.badge}</span>
                </div>
              )}
            </div>
            
            <div>
              <h3 className="font-medium text-foreground font-inter mb-1">
                {item?.label}
              </h3>
              <p className="text-sm text-muted-foreground font-inter">
                {item?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
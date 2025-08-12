import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Breadcrumb = ({ coin, isLoading }) => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    {
      label: 'Dashboard',
      path: '/dashboard-screen',
      icon: 'Home'
    },
    {
      label: coin?.name || 'Coin Details',
      path: '/coin-detail-screen',
      icon: 'Coins',
      current: true
    }
  ];

  const handleNavigation = (path) => {
    if (path) {
      navigate(path);
    }
  };

  if (isLoading) {
    return (
      <div className="mb-6">
        <div className="flex items-center space-x-2">
          <div className="h-4 bg-muted rounded animate-pulse w-20"></div>
          <div className="w-4 h-4 bg-muted rounded animate-pulse"></div>
          <div className="h-4 bg-muted rounded animate-pulse w-24"></div>
        </div>
      </div>
    );
  }

  return (
    <nav className="mb-6" aria-label="Breadcrumb">
      <div className="flex items-center space-x-2 text-sm">
        {breadcrumbItems?.map((item, index) => (
          <React.Fragment key={index}>
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={14} 
                className="text-muted-foreground"
              />
            )}
            
            <button
              onClick={() => handleNavigation(item?.path)}
              className={`
                flex items-center space-x-1 px-2 py-1 rounded-md transition-colors duration-200
                ${item?.current 
                  ? 'text-foreground font-medium cursor-default' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
              disabled={item?.current}
            >
              <Icon 
                name={item?.icon} 
                size={14} 
                className={item?.current ? 'text-primary' : 'text-muted-foreground'}
              />
              <span className="font-inter">{item?.label}</span>
            </button>
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
};

export default Breadcrumb;
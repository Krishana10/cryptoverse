import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const SidebarNavigation = ({ isCollapsed = false, onToggleCollapse, className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    {
      label: 'Dashboard',
      path: '/dashboard-screen',
      icon: 'LayoutDashboard',
      requiresAuth: true,
      tooltip: 'Market overview and portfolio summary'
    },
    {
      label: 'Search',
      path: '/search-results-screen',
      icon: 'Search',
      requiresAuth: true,
      tooltip: 'Discover and analyze cryptocurrencies'
    },
    {
      label: 'Profile',
      path: '/user-profile-screen',
      icon: 'User',
      requiresAuth: true,
      tooltip: 'Account settings and preferences'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileOpen(false);
  };

  const handleMobileToggle = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileOpen]);

  const Logo = () => (
    <div className="flex items-center space-x-3 px-4 py-6">
      <div className="relative">
        <div className="w-10 h-10 rounded-xl gradient-crypto flex items-center justify-center shadow-crypto">
          <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-background animate-pulse-slow"></div>
      </div>
      {!isCollapsed && (
        <div className="flex flex-col">
          <span className="text-xl font-bold text-foreground font-inter">Cryptoverse</span>
        </div>
      )}
    </div>
  );

  const NavigationItem = ({ item, isActive }) => (
    <button
      onClick={() => handleNavigation(item?.path)}
      className={`
        w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
        hover:bg-muted hover:scale-[1.02] hover:shadow-elevation-1
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50
        group relative
        ${isActive 
          ? 'bg-primary text-primary-foreground shadow-crypto' 
          : 'text-muted-foreground hover:text-foreground'
        }
      `}
      title={item?.tooltip}
    >
      <div className={`
        flex-shrink-0 transition-transform duration-200 group-hover:scale-110
        ${isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-primary'}
      `}>
        <Icon 
          name={item?.icon} 
          size={20} 
          strokeWidth={isActive ? 2.5 : 2}
        />
      </div>
      {!isCollapsed && (
        <span className="font-medium text-sm font-inter truncate">
          {item?.label}
        </span>
      )}
      {isActive && (
        <div className="absolute right-2 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
      )}
    </button>
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <Logo />
      
      <nav className="flex-1 px-4 space-y-2">
        {menuItems?.map((item) => {
          const isActive = location.pathname === item?.path;
          return (
            <NavigationItem
              key={item?.path}
              item={item}
              isActive={isActive}
            />
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        {!isCollapsed && (
          <div className="glass rounded-lg p-3 text-center">
            <div className="text-xs text-muted-foreground font-mono mb-1">
              Market Status
            </div>
            <div className="flex items-center justify-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-success">Live</span>
            </div>
          </div>
        )}
        
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="hidden md:flex w-full mt-3 items-center justify-center p-2 rounded-lg hover:bg-muted transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <Icon 
              name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} 
              size={16} 
              className="text-muted-foreground"
            />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={handleMobileToggle}
        className="md:hidden fixed top-4 left-4 z-[1001] p-2 rounded-lg bg-card shadow-elevation-2 border border-border hover:bg-muted transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
        aria-label="Toggle navigation menu"
      >
        <Icon 
          name={isMobileOpen ? 'X' : 'Menu'} 
          size={20} 
          className="text-foreground"
        />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-[999] backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside className={`
        hidden md:flex fixed left-0 top-0 h-full bg-card border-r border-border z-[999]
        transition-all duration-300 ease-crypto shadow-elevation-2
        ${isCollapsed ? 'w-20' : 'w-64'}
        ${className}
      `}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <aside className={`
        md:hidden fixed left-0 top-0 h-full w-80 bg-card border-r border-border z-[1000]
        transform transition-transform duration-300 ease-crypto shadow-elevation-4
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <SidebarContent />
      </aside>
    </>
  );
};

export default SidebarNavigation;
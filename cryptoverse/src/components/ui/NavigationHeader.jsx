import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Image from '../AppImage';

const NavigationHeader = ({ 
  user = null, 
  onSearch = () => {}, 
  onToggleDarkMode = () => {}, 
  isDarkMode = false,
  className = '' 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      onSearch(searchQuery?.trim());
      navigate('/search-results-screen');
      setIsSearchExpanded(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e?.target?.value);
  };

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLogout = () => {
    navigate('/login-screen');
    setIsUserMenuOpen(false);
  };

  const handleProfile = () => {
    navigate('/user-profile-screen');
    setIsUserMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isUserMenuOpen && !event.target?.closest('.user-menu-container')) {
        setIsUserMenuOpen(false);
      }
      if (isSearchExpanded && !event.target?.closest('.search-container')) {
        setIsSearchExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserMenuOpen, isSearchExpanded]);

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard-screen':
        return 'Dashboard';
      case '/search-results-screen':
        return 'Search Results';
      case '/coin-detail-screen':
        return 'Coin Details';
      case '/user-profile-screen':
        return 'Profile';
      default:
        return 'Cryptoverse';
    }
  };

  return (
    <header className={`
      fixed top-0 right-0 h-16 bg-card border-b border-border z-[998]
      transition-all duration-300 ease-crypto shadow-elevation-1
      md:left-64 left-0
      ${className}
    `}>
      <div className="flex items-center justify-between h-full px-6">
        {/* Left Section - Page Title */}
        <div className="flex items-center space-x-4">
          <div className="md:hidden w-12"></div>
          <div>
            <h1 className="text-xl font-semibold text-foreground font-inter">
              {getPageTitle()}
            </h1>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-muted-foreground font-mono">
                Real-time data
              </span>
            </div>
          </div>
        </div>

        {/* Right Section - Search, Controls, User */}
        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="search-container relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className={`
                flex items-center transition-all duration-300 ease-crypto
                ${isSearchExpanded 
                  ? 'w-80 bg-input border border-border rounded-lg shadow-elevation-1' 
                  : 'w-10 h-10'
                }
              `}>
                <button
                  type="button"
                  onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                  className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
                  aria-label="Search cryptocurrencies"
                >
                  <Icon 
                    name="Search" 
                    size={18} 
                    className="text-muted-foreground"
                  />
                </button>
                
                {isSearchExpanded && (
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search cryptocurrencies..."
                    className="flex-1 px-3 py-2 bg-transparent border-none outline-none text-sm font-inter placeholder-muted-foreground"
                    autoFocus
                  />
                )}
              </div>
            </form>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 hover:scale-105"
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Icon 
              name={isDarkMode ? 'Sun' : 'Moon'} 
              size={18} 
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            />
          </button>

          {/* User Menu */}
          {user && (
            <div className="user-menu-container relative">
              <button
                onClick={handleUserMenuToggle}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 hover:scale-105"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary shadow-crypto">
                  <Image
                    src={user?.avatar || '/assets/images/default-avatar.png'}
                    alt={user?.name || 'User avatar'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <Icon 
                  name="ChevronDown" 
                  size={16} 
                  className={`text-muted-foreground transition-transform duration-200 ${
                    isUserMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-elevation-3 glass animate-fade-in">
                  <div className="p-3 border-b border-border">
                    <div className="font-medium text-sm text-popover-foreground font-inter">
                      {user?.name || 'User'}
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">
                      {user?.email || 'user@example.com'}
                    </div>
                  </div>
                  
                  <div className="py-2">
                    <button
                      onClick={handleProfile}
                      className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200 focus:outline-none focus:bg-muted"
                    >
                      <Icon name="User" size={16} />
                      <span className="font-inter">Profile Settings</span>
                    </button>
                    
                    <button
                      className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200 focus:outline-none focus:bg-muted"
                    >
                      <Icon name="Settings" size={16} />
                      <span className="font-inter">Preferences</span>
                    </button>
                    
                    <button
                      className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200 focus:outline-none focus:bg-muted"
                    >
                      <Icon name="HelpCircle" size={16} />
                      <span className="font-inter">Help & Support</span>
                    </button>
                  </div>
                  
                  <div className="border-t border-border py-2">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors duration-200 focus:outline-none focus:bg-destructive focus:text-destructive-foreground"
                    >
                      <Icon name="LogOut" size={16} />
                      <span className="font-inter">Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavigationHeader;
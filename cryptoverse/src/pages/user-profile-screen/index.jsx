import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SidebarNavigation from '../../components/ui/SidebarNavigation';
import NavigationHeader from '../../components/ui/NavigationHeader';
import Icon from '../../components/AppIcon';
import ProfileHeader from './components/ProfileHeader';
import AccountInformation from './components/AccountInformation';
import SecuritySettings from './components/SecuritySettings';
import PreferencesSettings from './components/PreferencesSettings';
import WatchlistManagement from './components/WatchlistManagement';
import DangerZone from './components/DangerZone';

const UserProfileScreen = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  // Mock user data
  const mockUser = {
    id: "user_123",
    name: "Alexandra Chen",
    email: "alexandra.chen@cryptoverse.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    joinDate: "2023-03-15T10:30:00Z",
    phone: "+1 (555) 123-4567",
    bio: "Cryptocurrency enthusiast and blockchain developer with 5+ years of experience in DeFi protocols.",
    lastPasswordChange: "2024-12-01T15:45:00Z",
    twoFactorEnabled: true,
    stats: {
      watchlistCount: 12,
      portfolioValue: "$45.2K",
      alertsSet: 8,
      daysActive: 156
    },
    preferences: {
      currency: "USD",
      language: "en",
      timezone: "America/New_York",
      notifications: {
        email: true,
        push: true,
        priceAlerts: true,
        newsletter: false
      }
    }
  };

  // Mock watchlist data
  const mockWatchlist = [
    {
      id: "bitcoin",
      name: "Bitcoin",
      symbol: "BTC",
      image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=40&h=40&fit=crop",
      currentPrice: 43250.00,
      priceChange24h: 2.45,
      marketCap: 847500000000
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "ETH",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=40&h=40&fit=crop",
      currentPrice: 2650.00,
      priceChange24h: -1.23,
      marketCap: 318900000000
    },
    {
      id: "cardano",
      name: "Cardano",
      symbol: "ADA",
      image: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=40&h=40&fit=crop",
      currentPrice: 0.45,
      priceChange24h: 5.67,
      marketCap: 15800000000
    },
    {
      id: "solana",
      name: "Solana",
      symbol: "SOL",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=40&h=40&fit=crop",
      currentPrice: 98.50,
      priceChange24h: 3.21,
      marketCap: 42300000000
    },
    {
      id: "polkadot",
      name: "Polkadot",
      symbol: "DOT",
      image: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=40&h=40&fit=crop",
      currentPrice: 7.25,
      priceChange24h: -2.14,
      marketCap: 9200000000
    }
  ];

  useEffect(() => {
    // Simulate loading user data
    const loadUserData = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser(mockUser);
        setWatchlist(mockWatchlist);
      } catch (error) {
        console.error('Failed to load user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);

  useEffect(() => {
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement?.classList?.add('dark');
    }
  }, []);

  const handleToggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode?.toString());
    
    if (newDarkMode) {
      document.documentElement?.classList?.add('dark');
    } else {
      document.documentElement?.classList?.remove('dark');
    }
  };

  const handleEditProfile = () => {
    // Profile editing logic would be handled by AccountInformation component
    console.log('Edit profile triggered');
  };

  const handleSaveAccountInfo = async (formData) => {
    // Simulate API call to save account information
    await new Promise(resolve => setTimeout(resolve, 1500));
    setUser(prev => ({ ...prev, ...formData }));
    console.log('Account information saved:', formData);
  };

  const handleUpdateSecurity = async (securityData) => {
    // Simulate API call to update security settings
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (securityData?.type === 'password') {
      setUser(prev => ({ 
        ...prev, 
        lastPasswordChange: new Date()?.toISOString() 
      }));
    } else if (securityData?.type === 'twoFactor') {
      setUser(prev => ({ 
        ...prev, 
        twoFactorEnabled: securityData?.data?.enabled 
      }));
    }
    
    console.log('Security settings updated:', securityData);
  };

  const handleUpdatePreferences = async (preferences) => {
    // Simulate API call to save preferences
    await new Promise(resolve => setTimeout(resolve, 1500));
    setUser(prev => ({ ...prev, preferences }));
    console.log('Preferences updated:', preferences);
  };

  const handleRemoveFromWatchlist = async (coinId) => {
    // Simulate API call to remove from watchlist
    await new Promise(resolve => setTimeout(resolve, 800));
    setWatchlist(prev => prev?.filter(coin => coin?.id !== coinId));
    setUser(prev => ({
      ...prev,
      stats: {
        ...prev?.stats,
        watchlistCount: prev?.stats?.watchlistCount - 1
      }
    }));
    console.log('Removed from watchlist:', coinId);
  };

  const handleDeleteAccount = async (password) => {
    // Simulate account deletion
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Account deleted with password verification');
    navigate('/login-screen');
  };

  const handleLogout = () => {
    // Clear user session and redirect to login
    localStorage.removeItem('userToken');
    navigate('/login-screen');
  };

  const handleSearch = (query) => {
    console.log('Search query:', query);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <SidebarNavigation 
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <NavigationHeader 
          user={user}
          onSearch={handleSearch}
          onToggleDarkMode={handleToggleDarkMode}
          isDarkMode={isDarkMode}
        />
        
        <main className={`
          transition-all duration-300 ease-crypto pt-16
          ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}
        `}>
          <div className="p-6">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <h2 className="text-xl font-semibold text-foreground font-inter mb-2">
                  Loading Profile
                </h2>
                <p className="text-muted-foreground font-inter">
                  Please wait while we fetch your account information...
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SidebarNavigation 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <NavigationHeader 
        user={user}
        onSearch={handleSearch}
        onToggleDarkMode={handleToggleDarkMode}
        isDarkMode={isDarkMode}
      />
      
      <main className={`
        transition-all duration-300 ease-crypto pt-16
        ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}
      `}>
        <div className="p-6">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center space-x-2 mb-6 text-sm text-muted-foreground font-inter">
            <button 
              onClick={() => navigate('/dashboard-screen')}
              className="hover:text-primary transition-colors duration-200"
            >
              Dashboard
            </button>
            <Icon name="ChevronRight" size={16} />
            <span className="text-foreground">Profile</span>
          </div>

          {/* Profile Content */}
          <div className="max-w-4xl mx-auto">
            <ProfileHeader 
              user={user}
              onEditProfile={handleEditProfile}
            />
            
            <AccountInformation 
              user={user}
              onSave={handleSaveAccountInfo}
            />
            
            <SecuritySettings 
              user={user}
              onUpdateSecurity={handleUpdateSecurity}
            />
            
            <PreferencesSettings 
              user={user}
              onUpdatePreferences={handleUpdatePreferences}
              isDarkMode={isDarkMode}
              onToggleDarkMode={handleToggleDarkMode}
            />
            
            <WatchlistManagement 
              watchlist={watchlist}
              onRemoveFromWatchlist={handleRemoveFromWatchlist}
            />
            
            <DangerZone 
              onDeleteAccount={handleDeleteAccount}
              onLogout={handleLogout}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserProfileScreen;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const AuthenticationOverlay = ({ 
  isVisible = true, 
  onClose = () => {}, 
  initialMode = 'login',
  className = '' 
}) => {
  const navigate = useNavigate();
  const [mode, setMode] = useState(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
      generateParticles();
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isVisible]);

  const generateParticles = () => {
    const newParticles = [];
    for (let i = 0; i < 20; i++) {
      newParticles?.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 4,
      });
    }
    setParticles(newParticles);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard-screen');
      onClose();
    }, 2000);
  };

  const handleModeSwitch = (newMode) => {
    setMode(newMode);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    // Simulate Google authentication
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard-screen');
      onClose();
    }, 1500);
  };

  if (!isVisible) return null;

  return (
    <div className={`
      fixed inset-0 z-[1100] flex items-center justify-center
      bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20
      backdrop-blur-md animate-fade-in
      ${className}
    `}>
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="absolute rounded-full bg-primary/20 particle"
            style={{
              left: `${particle?.x}%`,
              top: `${particle?.y}%`,
              width: `${particle?.size}px`,
              height: `${particle?.size}px`,
              animationDelay: `${particle?.delay}s`,
            }}
          />
        ))}
      </div>
      {/* Authentication Card */}
      <div className="relative w-full max-w-md mx-4">
        <div className="glass-strong rounded-2xl p-8 shadow-2xl border border-white/20">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-crypto shadow-crypto mb-4">
              <Icon name="Zap" size={32} color="white" strokeWidth={2.5} />
            </div>
            <h1 className="text-2xl font-bold text-foreground font-inter mb-2">
              Welcome to Cryptoverse
            </h1>
            <p className="text-muted-foreground text-sm font-inter">
              {mode === 'login' ?'Sign in to access your crypto dashboard' :'Create your account to get started'
              }
            </p>
          </div>

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 font-inter">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-inter"
                    placeholder="Enter your full name"
                  />
                  <Icon 
                    name="User" 
                    size={18} 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-inter">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-inter"
                  placeholder="Enter your email"
                />
                <Icon 
                  name="Mail" 
                  size={18} 
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-inter">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-inter"
                  placeholder="Enter your password"
                />
                <Icon 
                  name="Lock" 
                  size={18} 
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 font-inter">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-inter"
                    placeholder="Confirm your password"
                  />
                  <Icon 
                    name="Lock" 
                    size={18} 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                  />
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="ml-2 text-sm text-muted-foreground font-inter">
                    Remember me
                  </span>
                </label>
                <button
                  type="button"
                  className="text-sm text-primary hover:text-primary/80 transition-colors duration-200 font-inter"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 gradient-crypto text-white font-semibold rounded-lg hover:scale-[1.02] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 shadow-crypto disabled:opacity-50 disabled:cursor-not-allowed font-inter"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>{mode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
                </div>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground font-inter">
                Or continue with
              </span>
            </div>
          </div>

          {/* Google Authentication */}
          <button
            onClick={handleGoogleAuth}
            disabled={isLoading}
            className="w-full flex items-center justify-center space-x-3 py-3 px-4 bg-input border border-border rounded-lg hover:bg-muted transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="font-medium text-foreground font-inter">
              Continue with Google
            </span>
          </button>

          {/* Mode Switch */}
          <div className="text-center mt-6">
            <span className="text-sm text-muted-foreground font-inter">
              {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button
              onClick={() => handleModeSwitch(mode === 'login' ? 'register' : 'login')}
              className="text-sm text-primary hover:text-primary/80 transition-colors duration-200 font-semibold font-inter"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationOverlay;
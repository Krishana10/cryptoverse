import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import ParticleBackground from './components/ParticleBackground';
import LoginForm from './components/LoginForm';
import LoginHeader from './components/LoginHeader';
import GradientBackground from './components/GradientBackground';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Prevent body scroll
    document.body.style.overflow = 'set';
    
    // Trigger entrance animation
    setTimeout(() => setIsVisible(true), 100);

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    // Simulate Google authentication
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard-screen');
    }, 2000);
  };

  return (
    <>
      <Helmet>
        <title>Sign In - Cryptoverse | Secure Crypto Dashboard Access</title>
        <meta name="description" content="Sign in to Cryptoverse to access your personalized cryptocurrency dashboard with real-time market data and portfolio tracking." />
        <meta name="keywords" content="crypto login, cryptocurrency dashboard, bitcoin tracker, crypto portfolio" />
      </Helmet>
      <div className="min-h-screen relative overflow-hidden bg-background">
        {/* Background Layers */}
        <GradientBackground />
        <ParticleBackground />
        
        {/* Main Content */}
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className={`
            w-full max-w-md transform transition-all duration-700 ease-out
            ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'}
          `}>
            {/* Glassmorphism Card */}
            <div className="glass-strong rounded-2xl p-8 shadow-2xl border border-white/20 backdrop-blur-xl">
              {/* Header */}
              <LoginHeader />
              
              {/* Login Form */}
              <LoginForm 
                onGoogleLogin={handleGoogleLogin}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            </div>
            
            {/* Footer Info */}
            <div className="text-center mt-6 space-y-2">
              <p className="text-xs text-muted-foreground font-mono">
                Secured with enterprise-grade encryption
              </p>
              <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                <span>© {new Date()?.getFullYear()} Cryptoverse</span>
                <span>•</span>
                <button className="hover:text-foreground transition-colors duration-200">
                  Privacy Policy
                </button>
                <span>•</span>
                <button className="hover:text-foreground transition-colors duration-200">
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Loading Overlay */}
        {isLoading && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="glass-strong rounded-2xl p-8 text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-foreground font-medium">Authenticating...</p>
              <p className="text-muted-foreground text-sm mt-1">Please wait while we verify your credentials</p>
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </>
  );
};

export default LoginScreen;
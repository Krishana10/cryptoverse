import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-crypto shadow-crypto mb-6 hover:scale-105 transition-transform duration-300">
        <Icon name="Zap" size={36} color="white" strokeWidth={2.5} />
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full border-2 border-background animate-pulse-slow flex items-center justify-center">
          <Icon name="Plus" size={12} color="white" strokeWidth={3} />
        </div>
      </div>

      {/* Welcome Text */}
      <h1 className="text-3xl font-bold text-foreground font-inter mb-3 animate-fade-in">
        Join Cryptoverse
      </h1>
      <p className="text-muted-foreground text-base font-inter max-w-md mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
        Create your account to start tracking cryptocurrencies, analyzing market trends, and building your digital portfolio
      </p>

      {/* Stats */}
      <div className="flex items-center justify-center space-x-6 mt-6 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="font-mono">10,000+ Users</span>
        </div>
        <div className="w-px h-4 bg-border"></div>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="font-mono">Real-time Data</span>
        </div>
        <div className="w-px h-4 bg-border"></div>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span className="font-mono">Secure</span>
        </div>
      </div>
    </div>
  );
};

export default RegistrationHeader;
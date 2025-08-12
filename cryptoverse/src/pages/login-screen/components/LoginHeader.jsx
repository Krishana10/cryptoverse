import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = ({ className = '' }) => {
  return (
    <div className={`text-center mb-8 ${className}`}>
      {/* Logo */}
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-crypto shadow-crypto mb-6 hover:scale-105 transition-transform duration-300">
        <Icon name="Zap" size={40} color="white" strokeWidth={2.5} />
      </div>
      {/* Welcome Message */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground font-inter">
          Welcome Back
        </h1>
        <p className="text-muted-foreground text-base font-inter max-w-sm mx-auto">
          Sign in to access your crypto dashboard and track your investments
        </p>
        
        {/* Status Indicator */}
        <div className="flex items-center justify-center space-x-2 mt-4">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground font-mono">
            Market data live • {new Date()?.toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;
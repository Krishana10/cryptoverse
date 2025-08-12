import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessMessage = ({ isVisible, userEmail }) => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/dashboard-screen');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md mx-4">
        <div className="glass-strong rounded-2xl p-8 shadow-2xl border border-white/20 text-center animate-scale-in">
          {/* Success Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/20 border-4 border-success mb-6 animate-bounce">
            <Icon name="CheckCircle" size={40} className="text-success" strokeWidth={2} />
          </div>

          {/* Success Message */}
          <h2 className="text-2xl font-bold text-foreground font-inter mb-3">
            Welcome to Cryptoverse!
          </h2>
          <p className="text-muted-foreground text-base font-inter mb-6 leading-relaxed">
            Your account has been successfully created. You can now access your personalized crypto dashboard and start tracking your favorite cryptocurrencies.
          </p>

          {/* User Info */}
          <div className="glass rounded-lg p-4 mb-6 border border-border/50">
            <div className="flex items-center justify-center space-x-2 text-sm text-foreground">
              <Icon name="Mail" size={16} className="text-primary" />
              <span className="font-mono">{userEmail}</span>
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-3 mb-8 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Icon name="TrendingUp" size={14} className="text-primary" />
              </div>
              <span className="text-sm text-foreground font-inter">Real-time market data</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                <Icon name="BarChart3" size={14} className="text-secondary" />
              </div>
              <span className="text-sm text-foreground font-inter">Interactive price charts</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                <Icon name="Search" size={14} className="text-accent" />
              </div>
              <span className="text-sm text-foreground font-inter">Advanced search & filters</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center">
                <Icon name="Shield" size={14} className="text-warning" />
              </div>
              <span className="text-sm text-foreground font-inter">Secure portfolio tracking</span>
            </div>
          </div>

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            variant="default"
            size="lg"
            fullWidth
            className="gradient-crypto text-white font-semibold shadow-crypto hover:scale-[1.02] transition-all duration-200"
          >
            Continue to Dashboard
          </Button>

          {/* Confetti Animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            {[...Array(20)]?.map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-primary rounded-full animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessMessage;
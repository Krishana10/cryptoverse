import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import AnimatedBackground from './components/AnimatedBackground';
import RegistrationHeader from './components/RegistrationHeader';
import GoogleRegistration from './components/GoogleRegistration';
import RegistrationForm from './components/RegistrationForm';
import SuccessMessage from './components/SuccessMessage';

const RegisterScreen = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');

  useEffect(() => {
    // Prevent body scroll when component mounts
    document.body.style.overflow = 'unset';
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    
    try {
      // Simulate registration API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful registration
      setRegisteredEmail(formData?.email);
      setShowSuccess(true);
      
      // Auto redirect after showing success message
      setTimeout(() => {
        navigate('/dashboard-screen');
      }, 4000);
      
    } catch (error) {
      console.error('Registration failed:', error);
      // Handle registration error
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setIsGoogleLoading(true);
    
    try {
      // Simulate Google OAuth registration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful Google registration
      setRegisteredEmail('user@gmail.com');
      setShowSuccess(true);
      
      // Auto redirect after showing success message
      setTimeout(() => {
        navigate('/dashboard-screen');
      }, 4000);
      
    } catch (error) {
      console.error('Google registration failed:', error);
      // Handle Google registration error
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Register - Cryptoverse | Create Your Crypto Account</title>
        <meta name="description" content="Join Cryptoverse and create your account to track cryptocurrencies, analyze market trends, and build your digital portfolio with real-time data." />
        <meta name="keywords" content="cryptocurrency, register, signup, crypto account, bitcoin, ethereum, portfolio tracking" />
        <meta property="og:title" content="Register - Cryptoverse" />
        <meta property="og:description" content="Create your Cryptoverse account to start tracking cryptocurrencies and analyzing market trends." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Animated Background */}
        <AnimatedBackground />

        {/* Main Content */}
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            {/* Registration Card */}
            <div className="glass-strong rounded-2xl p-8 shadow-2xl border border-white/20 backdrop-blur-md animate-fade-in">
              {/* Header */}
              <RegistrationHeader />

              {/* Google Registration */}
              <GoogleRegistration 
                onGoogleRegister={handleGoogleRegister}
                isLoading={isGoogleLoading}
              />

              {/* Registration Form */}
              <RegistrationForm 
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
              />
            </div>

            {/* Additional Info */}
            <div className="text-center mt-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <p className="text-xs text-muted-foreground font-inter">
                By creating an account, you agree to our secure data practices and join thousands of crypto enthusiasts worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* Success Message Overlay */}
        <SuccessMessage 
          isVisible={showSuccess}
          userEmail={registeredEmail}
        />
      </div>
    </>
  );
};

export default RegisterScreen;
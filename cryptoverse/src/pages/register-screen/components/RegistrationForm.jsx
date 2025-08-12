import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RegistrationForm = ({ onSubmit, isLoading }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    agreeToPrivacy: false
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password?.length >= 8) strength += 25;
    if (/[a-z]/?.test(password)) strength += 25;
    if (/[A-Z]/?.test(password)) strength += 25;
    if (/[0-9]/?.test(password)) strength += 25;
    return strength;
  };

  const getPasswordStrengthColor = (strength) => {
    if (strength < 25) return 'bg-destructive';
    if (strength < 50) return 'bg-warning';
    if (strength < 75) return 'bg-secondary';
    return 'bg-success';
  };

  const getPasswordStrengthText = (strength) => {
    if (strength < 25) return 'Weak';
    if (strength < 50) return 'Fair';
    if (strength < 75) return 'Good';
    return 'Strong';
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    if (name === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }

    // Clear errors when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData?.fullName?.trim()?.length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms of service';
    }

    if (!formData?.agreeToPrivacy) {
      newErrors.agreeToPrivacy = 'You must agree to the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Full Name Field */}
      <div>
        <Input
          label="Full Name"
          type="text"
          name="fullName"
          value={formData?.fullName}
          onChange={handleInputChange}
          placeholder="Enter your full name"
          error={errors?.fullName}
          required
          className="relative"
        />
      </div>
      {/* Email Field */}
      <div>
        <Input
          label="Email Address"
          type="email"
          name="email"
          value={formData?.email}
          onChange={handleInputChange}
          placeholder="Enter your email address"
          error={errors?.email}
          required
          className="relative"
        />
      </div>
      {/* Password Field */}
      <div>
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData?.password}
            onChange={handleInputChange}
            placeholder="Create a strong password"
            error={errors?.password}
            required
            className="pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none"
          >
            <Icon name={showPassword ? "EyeOff" : "Eye"} size={18} />
          </button>
        </div>

        {/* Password Strength Indicator */}
        {formData?.password && (
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-inter">
                Password Strength
              </span>
              <span className={`text-xs font-medium ${
                passwordStrength < 25 ? 'text-destructive' :
                passwordStrength < 50 ? 'text-warning' :
                passwordStrength < 75 ? 'text-secondary' : 'text-success'
              }`}>
                {getPasswordStrengthText(passwordStrength)}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor(passwordStrength)}`}
                style={{ width: `${passwordStrength}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div className={`flex items-center space-x-1 ${formData?.password?.length >= 8 ? 'text-success' : ''}`}>
                <Icon name={formData?.password?.length >= 8 ? "Check" : "X"} size={12} />
                <span>8+ characters</span>
              </div>
              <div className={`flex items-center space-x-1 ${/[A-Z]/?.test(formData?.password) ? 'text-success' : ''}`}>
                <Icon name={/[A-Z]/?.test(formData?.password) ? "Check" : "X"} size={12} />
                <span>Uppercase letter</span>
              </div>
              <div className={`flex items-center space-x-1 ${/[a-z]/?.test(formData?.password) ? 'text-success' : ''}`}>
                <Icon name={/[a-z]/?.test(formData?.password) ? "Check" : "X"} size={12} />
                <span>Lowercase letter</span>
              </div>
              <div className={`flex items-center space-x-1 ${/[0-9]/?.test(formData?.password) ? 'text-success' : ''}`}>
                <Icon name={/[0-9]/?.test(formData?.password) ? "Check" : "X"} size={12} />
                <span>Number</span>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Confirm Password Field */}
      <div>
        <div className="relative">
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={formData?.confirmPassword}
            onChange={handleInputChange}
            placeholder="Confirm your password"
            error={errors?.confirmPassword}
            required
            className="pr-12"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none"
          >
            <Icon name={showConfirmPassword ? "EyeOff" : "Eye"} size={18} />
          </button>
        </div>
      </div>
      {/* Terms and Privacy Checkboxes */}
      <div className="space-y-3">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="agreeToTerms"
            name="agreeToTerms"
            checked={formData?.agreeToTerms}
            onChange={handleInputChange}
            className="w-4 h-4 mt-1 text-primary bg-input border-border rounded focus:ring-primary focus:ring-2"
          />
          <div className="flex-1">
            <label htmlFor="agreeToTerms" className="text-sm text-foreground font-inter cursor-pointer">
              I agree to the{' '}
              <button
                type="button"
                className="text-primary hover:text-primary/80 transition-colors duration-200 underline"
              >
                Terms of Service
              </button>
            </label>
            {errors?.agreeToTerms && (
              <p className="text-xs text-destructive mt-1">{errors?.agreeToTerms}</p>
            )}
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="agreeToPrivacy"
            name="agreeToPrivacy"
            checked={formData?.agreeToPrivacy}
            onChange={handleInputChange}
            className="w-4 h-4 mt-1 text-primary bg-input border-border rounded focus:ring-primary focus:ring-2"
          />
          <div className="flex-1">
            <label htmlFor="agreeToPrivacy" className="text-sm text-foreground font-inter cursor-pointer">
              I agree to the{' '}
              <button
                type="button"
                className="text-primary hover:text-primary/80 transition-colors duration-200 underline"
              >
                Privacy Policy
              </button>
            </label>
            {errors?.agreeToPrivacy && (
              <p className="text-xs text-destructive mt-1">{errors?.agreeToPrivacy}</p>
            )}
          </div>
        </div>
      </div>
      {/* Submit Button */}
      <Button
        type="submit"
        variant="default"
        size="lg"
        loading={isLoading}
        fullWidth
        className="gradient-crypto text-white font-semibold shadow-crypto hover:scale-[1.02] transition-all duration-200"
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>
      {/* Login Link */}
      <div className="text-center">
        <span className="text-sm text-muted-foreground font-inter">
          Already have an account?{' '}
        </span>
        <button
          type="button"
          onClick={() => navigate('/login-screen')}
          className="text-sm text-primary hover:text-primary/80 transition-colors duration-200 font-semibold font-inter"
        >
          Sign In
        </button>
      </div>
    </form>
  );
};

export default RegistrationForm;
import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySettings = ({ user, onUpdateSecurity }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(user?.twoFactorEnabled || false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validatePasswordForm = () => {
    const newErrors = {};
    
    if (!passwordData?.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData?.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData?.newPassword?.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters long';
    }
    
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handlePasswordSubmit = async () => {
    if (!validatePasswordForm()) return;

    setIsSaving(true);
    try {
      await onUpdateSecurity({
        type: 'password',
        data: passwordData
      });
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setIsChangingPassword(false);
    } catch (error) {
      console.error('Failed to update password:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleTwoFactorToggle = async (enabled) => {
    setIsSaving(true);
    try {
      await onUpdateSecurity({
        type: 'twoFactor',
        data: { enabled }
      });
      setTwoFactorEnabled(enabled);
    } catch (error) {
      console.error('Failed to update 2FA:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-1 mb-6">
      {/* Header */}
      <div 
        className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors duration-200"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
            <Icon name="Shield" size={20} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground font-inter">
              Security Settings
            </h3>
            <p className="text-sm text-muted-foreground font-inter">
              Manage your password and security preferences
            </p>
          </div>
        </div>
        <Icon 
          name="ChevronDown" 
          size={20} 
          className={`text-muted-foreground transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </div>
      {/* Content */}
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="pt-6 space-y-6">
            {/* Password Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-medium text-foreground font-inter">
                    Password
                  </h4>
                  <p className="text-sm text-muted-foreground font-inter">
                    Last changed on {new Date(user.lastPasswordChange)?.toLocaleDateString()}
                  </p>
                </div>
                {!isChangingPassword && (
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Key"
                    iconPosition="left"
                    onClick={() => setIsChangingPassword(true)}
                  >
                    Change Password
                  </Button>
                )}
              </div>

              {isChangingPassword && (
                <div className="bg-muted/30 rounded-lg p-4 space-y-4">
                  <Input
                    label="Current Password"
                    type="password"
                    value={passwordData?.currentPassword}
                    onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
                    error={errors?.currentPassword}
                    required
                    placeholder="Enter your current password"
                  />
                  <Input
                    label="New Password"
                    type="password"
                    value={passwordData?.newPassword}
                    onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
                    error={errors?.newPassword}
                    required
                    placeholder="Enter your new password"
                    description="Must be at least 8 characters long"
                  />
                  <Input
                    label="Confirm New Password"
                    type="password"
                    value={passwordData?.confirmPassword}
                    onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
                    error={errors?.confirmPassword}
                    required
                    placeholder="Confirm your new password"
                  />
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsChangingPassword(false);
                        setPasswordData({
                          currentPassword: '',
                          newPassword: '',
                          confirmPassword: ''
                        });
                        setErrors({});
                      }}
                      className="w-full sm:w-auto"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="default"
                      loading={isSaving}
                      onClick={handlePasswordSubmit}
                      className="w-full sm:w-auto"
                    >
                      Update Password
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Two-Factor Authentication */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-base font-medium text-foreground font-inter mb-2">
                    Two-Factor Authentication
                  </h4>
                  <p className="text-sm text-muted-foreground font-inter mb-4">
                    Add an extra layer of security to your account by requiring a verification code
                  </p>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      checked={twoFactorEnabled}
                      onChange={(e) => handleTwoFactorToggle(e?.target?.checked)}
                      disabled={isSaving}
                    />
                    <span className="text-sm font-inter text-foreground">
                      Enable Two-Factor Authentication
                    </span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium font-inter ${
                  twoFactorEnabled 
                    ? 'bg-success/10 text-success' :'bg-warning/10 text-warning'
                }`}>
                  {twoFactorEnabled ? 'Enabled' : 'Disabled'}
                </div>
              </div>

              {twoFactorEnabled && (
                <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <span className="text-sm font-medium text-success font-inter">
                      Two-Factor Authentication is active
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground font-inter">
                    Your account is protected with 2FA. You'll need to enter a verification code when signing in.
                  </p>
                </div>
              )}
            </div>

            {/* Login Sessions */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground font-inter">
                Active Sessions
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="Monitor" size={20} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground font-inter">
                        Current Session - Chrome on Windows
                      </div>
                      <div className="text-xs text-muted-foreground font-inter">
                        Last active: Now • IP: 192.168.1.1
                      </div>
                    </div>
                  </div>
                  <div className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded font-inter">
                    Current
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="Smartphone" size={20} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground font-inter">
                        Mobile App - iPhone
                      </div>
                      <div className="text-xs text-muted-foreground font-inter">
                        Last active: 2 hours ago • IP: 192.168.1.2
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Revoke
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecuritySettings;
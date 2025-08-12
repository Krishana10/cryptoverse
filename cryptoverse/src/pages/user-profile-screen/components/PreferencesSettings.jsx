import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PreferencesSettings = ({ user, onUpdatePreferences, isDarkMode, onToggleDarkMode }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [preferences, setPreferences] = useState({
    currency: user?.preferences?.currency || 'USD',
    language: user?.preferences?.language || 'en',
    timezone: user?.preferences?.timezone || 'UTC',
    notifications: {
      email: user?.preferences?.notifications?.email || true,
      push: user?.preferences?.notifications?.push || true,
      priceAlerts: user?.preferences?.notifications?.priceAlerts || true,
      newsletter: user?.preferences?.notifications?.newsletter || false
    }
  });

  const currencyOptions = [
    { value: 'USD', label: 'US Dollar (USD)', description: '$' },
    { value: 'EUR', label: 'Euro (EUR)', description: '€' },
    { value: 'GBP', label: 'British Pound (GBP)', description: '£' },
    { value: 'JPY', label: 'Japanese Yen (JPY)', description: '¥' },
    { value: 'CAD', label: 'Canadian Dollar (CAD)', description: 'C$' },
    { value: 'AUD', label: 'Australian Dollar (AUD)', description: 'A$' },
    { value: 'CHF', label: 'Swiss Franc (CHF)', description: 'CHF' },
    { value: 'CNY', label: 'Chinese Yuan (CNY)', description: '¥' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
    { value: 'it', label: 'Italiano' },
    { value: 'pt', label: 'Português' },
    { value: 'ru', label: 'Русский' },
    { value: 'ja', label: '日本語' },
    { value: 'ko', label: '한국어' },
    { value: 'zh', label: '中文' }
  ];

  const timezoneOptions = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
    { value: 'Europe/Paris', label: 'Central European Time (CET)' },
    { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)' },
    { value: 'Asia/Shanghai', label: 'China Standard Time (CST)' },
    { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)' }
  ];

  const handlePreferenceChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev?.notifications,
        [field]: value
      }
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onUpdatePreferences(preferences);
    } catch (error) {
      console.error('Failed to update preferences:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const hasChanges = () => {
    return JSON.stringify(preferences) !== JSON.stringify({
      currency: user?.preferences?.currency || 'USD',
      language: user?.preferences?.language || 'en',
      timezone: user?.preferences?.timezone || 'UTC',
      notifications: {
        email: user?.preferences?.notifications?.email || true,
        push: user?.preferences?.notifications?.push || true,
        priceAlerts: user?.preferences?.notifications?.priceAlerts || true,
        newsletter: user?.preferences?.notifications?.newsletter || false
      }
    });
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-1 mb-6">
      {/* Header */}
      <div 
        className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors duration-200"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Icon name="Settings" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground font-inter">
              Preferences
            </h3>
            <p className="text-sm text-muted-foreground font-inter">
              Customize your experience and notification settings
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
          <div className="pt-6 space-y-8">
            {/* Display Settings */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground font-inter">
                Display Settings
              </h4>
              
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name={isDarkMode ? "Moon" : "Sun"} size={20} className="text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium text-foreground font-inter">
                      Dark Mode
                    </div>
                    <div className="text-xs text-muted-foreground font-inter">
                      Switch between light and dark themes
                    </div>
                  </div>
                </div>
                <Button
                  variant={isDarkMode ? "default" : "outline"}
                  size="sm"
                  onClick={onToggleDarkMode}
                  iconName={isDarkMode ? "Moon" : "Sun"}
                  iconPosition="left"
                >
                  {isDarkMode ? 'Dark' : 'Light'}
                </Button>
              </div>
            </div>

            {/* Regional Settings */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground font-inter">
                Regional Settings
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Currency"
                  description="Default currency for price display"
                  options={currencyOptions}
                  value={preferences?.currency}
                  onChange={(value) => handlePreferenceChange('currency', value)}
                  searchable
                />
                
                <Select
                  label="Language"
                  description="Interface language"
                  options={languageOptions}
                  value={preferences?.language}
                  onChange={(value) => handlePreferenceChange('language', value)}
                  searchable
                />
              </div>
              
              <Select
                label="Timezone"
                description="Your local timezone for timestamps"
                options={timezoneOptions}
                value={preferences?.timezone}
                onChange={(value) => handlePreferenceChange('timezone', value)}
                searchable
              />
            </div>

            {/* Notification Settings */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground font-inter">
                Notification Settings
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="Mail" size={20} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground font-inter">
                        Email Notifications
                      </div>
                      <div className="text-xs text-muted-foreground font-inter">
                        Receive important updates via email
                      </div>
                    </div>
                  </div>
                  <Checkbox
                    checked={preferences?.notifications?.email}
                    onChange={(e) => handleNotificationChange('email', e?.target?.checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="Bell" size={20} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground font-inter">
                        Push Notifications
                      </div>
                      <div className="text-xs text-muted-foreground font-inter">
                        Get instant notifications in your browser
                      </div>
                    </div>
                  </div>
                  <Checkbox
                    checked={preferences?.notifications?.push}
                    onChange={(e) => handleNotificationChange('push', e?.target?.checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground font-inter">
                        Price Alerts
                      </div>
                      <div className="text-xs text-muted-foreground font-inter">
                        Get notified when prices hit your targets
                      </div>
                    </div>
                  </div>
                  <Checkbox
                    checked={preferences?.notifications?.priceAlerts}
                    onChange={(e) => handleNotificationChange('priceAlerts', e?.target?.checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="BookOpen" size={20} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground font-inter">
                        Newsletter
                      </div>
                      <div className="text-xs text-muted-foreground font-inter">
                        Weekly market insights and updates
                      </div>
                    </div>
                  </div>
                  <Checkbox
                    checked={preferences?.notifications?.newsletter}
                    onChange={(e) => handleNotificationChange('newsletter', e?.target?.checked)}
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            {hasChanges() && (
              <div className="flex justify-end pt-4 border-t border-border">
                <Button
                  variant="default"
                  loading={isSaving}
                  onClick={handleSave}
                  iconName="Save"
                  iconPosition="left"
                >
                  Save Preferences
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PreferencesSettings;
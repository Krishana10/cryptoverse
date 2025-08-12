import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ user, onEditProfile }) => {
  const [isEditing, setIsEditing] = useState(false);

  const formatJoinDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 mb-6 shadow-elevation-1">
      <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
        {/* Avatar Section */}
        <div className="relative">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-primary shadow-crypto">
            <Image
              src={user?.avatar || '/assets/images/default-avatar.png'}
              alt={`${user?.name}'s profile`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full border-4 border-background flex items-center justify-center">
            <Icon name="Check" size={16} color="white" strokeWidth={2.5} />
          </div>
        </div>

        {/* User Info */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground font-inter mb-2">
                {user?.name}
              </h1>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} className="text-muted-foreground" />
                  <span className="text-muted-foreground font-inter">{user?.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground font-inter">
                    Joined {formatJoinDate(user?.joinDate)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-success" />
                  <span className="text-sm text-success font-inter font-medium">
                    Verified Account
                  </span>
                </div>
              </div>
            </div>

            {/* Edit Profile Button */}
            <div className="mt-4 md:mt-0">
              <Button
                variant="outline"
                iconName="Edit"
                iconPosition="left"
                onClick={() => {
                  setIsEditing(true);
                  onEditProfile();
                }}
                className="w-full md:w-auto"
              >
                Edit Profile
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Profile Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary font-inter">
            {user?.stats?.watchlistCount}
          </div>
          <div className="text-sm text-muted-foreground font-inter">
            Watchlist
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-secondary font-inter">
            {user?.stats?.portfolioValue}
          </div>
          <div className="text-sm text-muted-foreground font-inter">
            Portfolio
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-accent font-inter">
            {user?.stats?.alertsSet}
          </div>
          <div className="text-sm text-muted-foreground font-inter">
            Alerts
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-warning font-inter">
            {user?.stats?.daysActive}
          </div>
          <div className="text-sm text-muted-foreground font-inter">
            Days Active
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExternalLinks = ({ coin, isLoading }) => {
  const externalLinks = [
    {
      label: 'Official Website',
      url: coin?.website || 'https://bitcoin.org',
      icon: 'Globe',
      description: 'Visit the official website'
    },
    {
      label: 'Whitepaper',
      url: coin?.whitepaper || 'https://bitcoin.org/bitcoin.pdf',
      icon: 'FileText',
      description: 'Read the technical whitepaper'
    },
    {
      label: 'GitHub',
      url: coin?.github || 'https://github.com/bitcoin/bitcoin',
      icon: 'Github',
      description: 'View source code repository'
    },
    {
      label: 'Reddit',
      url: coin?.reddit || 'https://reddit.com/r/Bitcoin',
      icon: 'MessageCircle',
      description: 'Join community discussions'
    },
    {
      label: 'Twitter',
      url: coin?.twitter || 'https://twitter.com/bitcoin',
      icon: 'Twitter',
      description: 'Follow official updates'
    },
    {
      label: 'Telegram',
      url: coin?.telegram || 'https://t.me/bitcoin',
      icon: 'Send',
      description: 'Join Telegram community'
    }
  ];

  const socialLinks = [
    {
      label: 'Discord',
      url: coin?.discord || 'https://discord.gg/bitcoin',
      icon: 'MessageSquare',
      color: 'text-indigo-500'
    },
    {
      label: 'YouTube',
      url: coin?.youtube || 'https://youtube.com/bitcoin',
      icon: 'Play',
      color: 'text-red-500'
    },
    {
      label: 'LinkedIn',
      url: coin?.linkedin || 'https://linkedin.com/company/bitcoin',
      icon: 'Linkedin',
      color: 'text-blue-600'
    },
    {
      label: 'Medium',
      url: coin?.medium || 'https://medium.com/@bitcoin',
      icon: 'BookOpen',
      color: 'text-green-600'
    }
  ];

  if (isLoading) {
    return (
      <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
        <div className="h-6 bg-muted rounded animate-pulse mb-6"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {[...Array(6)]?.map((_, index) => (
            <div key={index} className="h-16 bg-muted rounded-lg animate-pulse"></div>
          ))}
        </div>
        <div className="h-px bg-muted mb-6"></div>
        <div className="flex flex-wrap gap-3">
          {[...Array(4)]?.map((_, index) => (
            <div key={index} className="w-10 h-10 bg-muted rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  const handleLinkClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground font-inter mb-2">External Links</h2>
        <p className="text-sm text-muted-foreground">Official resources and community channels</p>
      </div>
      {/* Main Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {externalLinks?.map((link, index) => (
          <button
            key={index}
            onClick={() => handleLinkClick(link?.url)}
            className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg border border-border hover:bg-muted hover:border-primary/50 transition-all duration-200 hover-lift focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 text-left"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon 
                name={link?.icon} 
                size={18} 
                className="text-primary"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground font-inter text-sm">
                {link?.label}
              </div>
              <div className="text-xs text-muted-foreground truncate">
                {link?.description}
              </div>
            </div>
            <Icon 
              name="ExternalLink" 
              size={14} 
              className="text-muted-foreground flex-shrink-0"
            />
          </button>
        ))}
      </div>
      {/* Divider */}
      <div className="border-t border-border mb-6"></div>
      {/* Social Media Links */}
      <div>
        <h3 className="text-sm font-medium text-foreground font-inter mb-4">Social Media</h3>
        <div className="flex flex-wrap gap-3">
          {socialLinks?.map((social, index) => (
            <button
              key={index}
              onClick={() => handleLinkClick(social?.url)}
              className="w-12 h-12 rounded-lg bg-muted/50 border border-border hover:bg-muted hover:border-primary/50 transition-all duration-200 hover-lift focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 flex items-center justify-center group"
              title={social?.label}
            >
              <Icon 
                name={social?.icon} 
                size={18} 
                className={`${social?.color} group-hover:scale-110 transition-transform duration-200`}
              />
            </button>
          ))}
        </div>
      </div>
      {/* Share Section */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <h3 className="text-sm font-medium text-foreground font-inter mb-1">Share this coin</h3>
            <p className="text-xs text-muted-foreground">Share with your network</p>
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Share2"
              iconPosition="left"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: `${coin?.name || 'Bitcoin'} (${coin?.symbol || 'BTC'})`,
                    text: `Check out ${coin?.name || 'Bitcoin'} price and statistics`,
                    url: window.location?.href
                  });
                } else {
                  navigator.clipboard?.writeText(window.location?.href);
                }
              }}
            >
              Share
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="Copy"
              iconPosition="left"
              onClick={() => {
                navigator.clipboard?.writeText(window.location?.href);
              }}
            >
              Copy Link
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExternalLinks;
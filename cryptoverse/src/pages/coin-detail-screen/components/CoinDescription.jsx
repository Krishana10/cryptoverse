import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CoinDescription = ({ coin, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const mockDescription = `Bitcoin is a decentralized digital currency that can be transferred on the peer-to-peer bitcoin network. Bitcoin transactions are verified by network nodes through cryptography and recorded in a public distributed ledger called a blockchain.

The cryptocurrency was invented in 2008 by an unknown person or group of people using the name Satoshi Nakamoto. The currency began use in 2009 when its implementation was released as open-source software.

Bitcoin is unique in that there are a finite number of them: 21 million. Bitcoins are created as a reward for a process known as mining. They can be exchanged for other currencies, products, and services. Bitcoin has been criticized for its use in illegal transactions, the large amount of electricity used by mining, price volatility, and thefts from exchanges.

Some investors and economists have characterized it as a speculative bubble at various times. Others have used it as an investment, although several regulatory agencies have issued investor alerts about bitcoin.

The word bitcoin was defined in a white paper published on October 31, 2008. It is a compound of the words bit and coin. The white paper frequently uses the shorter coin. There is no uniform convention for bitcoin capitalization. Some sources use Bitcoin, capitalized, to refer to the technology and network and bitcoin, lowercase, for the unit of account.`;

  const shortDescription = mockDescription?.split('\n\n')?.slice(0, 2)?.join('\n\n');
  const displayDescription = isExpanded ? mockDescription : shortDescription;

  if (isLoading) {
    return (
      <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
        <div className="h-6 bg-muted rounded animate-pulse mb-6"></div>
        <div className="space-y-3">
          <div className="h-4 bg-muted rounded animate-pulse"></div>
          <div className="h-4 bg-muted rounded animate-pulse"></div>
          <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
          <div className="h-4 bg-muted rounded animate-pulse"></div>
          <div className="h-4 bg-muted rounded animate-pulse w-1/2"></div>
        </div>
      </div>
    );
  }

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground font-inter mb-2">
          About {coin?.name || 'Bitcoin'}
        </h2>
        <p className="text-sm text-muted-foreground">
          Learn more about this cryptocurrency
        </p>
      </div>
      <div className="prose prose-sm max-w-none">
        <div className="text-foreground leading-relaxed font-inter whitespace-pre-line">
          {displayDescription}
        </div>
        
        {mockDescription?.length > shortDescription?.length && (
          <div className="mt-4">
            <Button
              variant="ghost"
              size="sm"
              iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
              iconPosition="right"
              onClick={toggleExpanded}
              className="text-primary hover:text-primary/80"
            >
              {isExpanded ? 'Read Less' : 'Read More'}
            </Button>
          </div>
        )}
      </div>
      {/* Key Features */}
      <div className="mt-8 pt-6 border-t border-border">
        <h3 className="text-lg font-semibold text-foreground font-inter mb-4">Key Features</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Icon name="Shield" size={16} className="text-success" />
            </div>
            <div>
              <h4 className="font-medium text-foreground font-inter text-sm mb-1">
                Decentralized
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No central authority controls the network, making it resistant to censorship and manipulation.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Icon name="Lock" size={16} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground font-inter text-sm mb-1">
                Secure
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Cryptographic security ensures transactions are tamper-proof and verifiable.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Icon name="Zap" size={16} className="text-warning" />
            </div>
            <div>
              <h4 className="font-medium text-foreground font-inter text-sm mb-1">
                Fast Transactions
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Peer-to-peer transactions without intermediaries, processed 24/7 globally.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Icon name="Coins" size={16} className="text-secondary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground font-inter text-sm mb-1">
                Limited Supply
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Maximum of 21 million coins will ever exist, creating digital scarcity.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Tags */}
      <div className="mt-6 pt-6 border-t border-border">
        <h3 className="text-sm font-medium text-foreground font-inter mb-3">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {(coin?.tags || ['Cryptocurrency', 'Digital Currency', 'Blockchain', 'Peer-to-Peer', 'Store of Value', 'Decentralized'])?.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full border border-border hover:bg-primary/10 hover:text-primary transition-colors duration-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoinDescription;
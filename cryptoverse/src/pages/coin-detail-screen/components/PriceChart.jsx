import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PriceChart = ({ coinId, isLoading }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('1D');
  const [chartData, setChartData] = useState([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const timePeriods = [
    { label: '1D', value: '1D', days: 1 },
    { label: '1W', value: '1W', days: 7 },
    { label: '1M', value: '1M', days: 30 },
    { label: '1Y', value: '1Y', days: 365 },
    { label: '5Y', value: '5Y', days: 1825 }
  ];

  // Mock chart data generator
  const generateMockData = (period) => {
    const basePrice = 43250;
    const dataPoints = period === '1D' ? 24 : period === '1W' ? 7 : period === '1M' ? 30 : period === '1Y' ? 12 : 60;
    const data = [];
    
    for (let i = 0; i < dataPoints; i++) {
      const variation = (Math.random() - 0.5) * 0.1;
      const price = basePrice * (1 + variation + (i * 0.001));
      const date = new Date();
      
      if (period === '1D') {
        date?.setHours(date?.getHours() - (dataPoints - i));
      } else if (period === '1W') {
        date?.setDate(date?.getDate() - (dataPoints - i));
      } else if (period === '1M') {
        date?.setDate(date?.getDate() - (dataPoints - i));
      } else if (period === '1Y') {
        date?.setMonth(date?.getMonth() - (dataPoints - i));
      } else {
        date?.setFullYear(date?.getFullYear() - Math.floor((dataPoints - i) / 12));
      }
      
      data?.push({
        time: date?.toISOString(),
        price: price?.toFixed(2),
        formattedTime: period === '1D' ? date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
          : date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      });
    }
    
    return data;
  };

  useEffect(() => {
    setIsChartLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockData = generateMockData(selectedPeriod);
      setChartData(mockData);
      setIsChartLoading(false);
    }, 800);
  }, [selectedPeriod, coinId]);

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-3 glass">
          <p className="text-sm font-mono text-popover-foreground">
            ${parseFloat(payload?.[0]?.value)?.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground">
            {data?.formattedTime}
          </p>
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
        <div className="h-8 bg-muted rounded animate-pulse mb-6"></div>
        <div className="h-96 bg-muted rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl p-6 shadow-elevation-2 border border-border">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-foreground font-inter">Price Chart</h2>
          <p className="text-sm text-muted-foreground">Historical price data</p>
        </div>
        
        {/* Time Period Buttons */}
        <div className="flex space-x-2 bg-muted rounded-lg p-1">
          {timePeriods?.map((period) => (
            <Button
              key={period?.value}
              variant={selectedPeriod === period?.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handlePeriodChange(period?.value)}
              className="text-xs font-mono"
            >
              {period?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Chart Container */}
      <div className="relative">
        {isChartLoading ? (
          <div className="h-96 flex items-center justify-center bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-muted-foreground font-inter">Loading chart data...</span>
            </div>
          </div>
        ) : (
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="formattedTime" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  fontFamily="JetBrains Mono"
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  fontFamily="JetBrains Mono"
                  tickFormatter={(value) => `$${parseFloat(value)?.toLocaleString()}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="var(--color-primary)" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, stroke: 'var(--color-primary)', strokeWidth: 2, fill: 'var(--color-background)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
      {/* Chart Controls */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            <Icon name="ZoomIn" size={16} />
            <span className="font-inter">Zoom</span>
          </button>
          <button className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            <Icon name="Download" size={16} />
            <span className="font-inter">Export</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="font-mono">Real-time data</span>
        </div>
      </div>
    </div>
  );
};

export default PriceChart;
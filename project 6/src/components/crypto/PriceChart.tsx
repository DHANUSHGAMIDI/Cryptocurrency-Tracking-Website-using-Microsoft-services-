import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { PriceHistory } from '../../types/crypto';

interface PriceChartProps {
  coinId: string;
  priceHistory: PriceHistory | null;
  isLoading: boolean;
  className?: string;
}

const PriceChart: React.FC<PriceChartProps> = ({ 
  coinId, 
  priceHistory, 
  isLoading, 
  className = '' 
}) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7');
  const [chartData, setChartData] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    if (priceHistory?.prices) {
      const data = priceHistory.prices.map(([timestamp, price]) => ({
        x: timestamp,
        y: price
      }));
      setChartData(data);
    }
  }, [priceHistory]);

  const timeframes = [
    { label: '24H', value: '1' },
    { label: '7D', value: '7' },
    { label: '30D', value: '30' },
    { label: '90D', value: '90' },
    { label: '1Y', value: '365' }
  ];

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString('en-US', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  };

  const calculateChange = () => {
    if (!chartData || chartData.length < 2) return { change: 0, percentage: 0 };
    
    const firstPrice = chartData[0].y;
    const lastPrice = chartData[chartData.length - 1].y;
    const change = lastPrice - firstPrice;
    const percentage = (change / firstPrice) * 100;
    
    return { change, percentage };
  };

  const { change, percentage } = calculateChange();
  const isPositive = change > 0;

  // Simple SVG chart implementation
  const renderChart = () => {
    if (!chartData || chartData.length === 0) return null;

    const width = 800;
    const height = 300;
    const padding = 40;

    const minPrice = Math.min(...chartData.map(d => d.y));
    const maxPrice = Math.max(...chartData.map(d => d.y));
    const minTime = Math.min(...chartData.map(d => d.x));
    const maxTime = Math.max(...chartData.map(d => d.x));

    const xScale = (timestamp: number) => 
      ((timestamp - minTime) / (maxTime - minTime)) * (width - 2 * padding) + padding;
    
    const yScale = (price: number) => 
      height - padding - ((price - minPrice) / (maxPrice - minPrice)) * (height - 2 * padding);

    const pathData = chartData
      .map((point, index) => {
        const x = xScale(point.x);
        const y = yScale(point.y);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');

    // Create gradient area path
    const areaData = pathData + 
      ` L ${xScale(chartData[chartData.length - 1].x)} ${height - padding}` +
      ` L ${xScale(chartData[0].x)} ${height - padding} Z`;

    return (
      <svg 
        width="100%" 
        height="300" 
        viewBox={`0 0 ${width} ${height}`} 
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="priceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop 
              offset="0%" 
              stopColor={isPositive ? '#10B981' : '#EF4444'} 
              stopOpacity="0.3" 
            />
            <stop 
              offset="100%" 
              stopColor={isPositive ? '#10B981' : '#EF4444'} 
              stopOpacity="0.05" 
            />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={padding}
            y1={padding + ratio * (height - 2 * padding)}
            x2={width - padding}
            y2={padding + ratio * (height - 2 * padding)}
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
        ))}
        
        {/* Area fill */}
        <path
          d={areaData}
          fill="url(#priceGradient)"
        />
        
        {/* Price line */}
        <path
          d={pathData}
          fill="none"
          stroke={isPositive ? '#10B981' : '#EF4444'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Data points */}
        {chartData.filter((_, i) => i % Math.ceil(chartData.length / 10) === 0).map((point, index) => (
          <circle
            key={index}
            cx={xScale(point.x)}
            cy={yScale(point.y)}
            r="4"
            fill={isPositive ? '#10B981' : '#EF4444'}
            className="opacity-0 hover:opacity-100 transition-opacity"
          />
        ))}
      </svg>
    );
  };

  if (isLoading) {
    return (
      <div className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-4"></div>
          <div className="h-64 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
          <div className="flex space-x-2">
            {timeframes.map((_, i) => (
              <div key={i} className="h-8 w-12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Price Chart
          </h3>
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {chartData.length > 0 ? formatPrice(chartData[chartData.length - 1]?.y || 0) : '$0.00'}
            </span>
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>
                {isPositive ? '+' : ''}{percentage.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="h-4 w-4" />
          <span>{selectedTimeframe}D</span>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64 mb-6 overflow-hidden rounded-lg bg-gray-50/50 dark:bg-gray-900/50">
        {renderChart()}
      </div>

      {/* Timeframe Selector */}
      <div className="flex space-x-1">
        {timeframes.map((timeframe) => (
          <button
            key={timeframe.value}
            onClick={() => setSelectedTimeframe(timeframe.value)}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
              selectedTimeframe === timeframe.value
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50'
            }`}
          >
            {timeframe.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PriceChart;
import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, Activity, Target } from 'lucide-react';
import { Cryptocurrency } from '../../types/crypto';

interface MarketStatsCardProps {
  coin: Cryptocurrency;
  className?: string;
}

const MarketStatsCard: React.FC<MarketStatsCardProps> = ({ coin, className = '' }) => {
  const formatNumber = (num: number | null) => {
    if (!num) return 'N/A';
    
    if (num >= 1e12) {
      return `$${(num / 1e12).toFixed(2)}T`;
    }
    if (num >= 1e9) {
      return `$${(num / 1e9).toFixed(2)}B`;
    }
    if (num >= 1e6) {
      return `$${(num / 1e6).toFixed(2)}M`;
    }
    return `$${num.toLocaleString()}`;
  };

  const formatSupply = (supply: number | null) => {
    if (!supply) return 'N/A';
    
    if (supply >= 1e9) {
      return `${(supply / 1e9).toFixed(2)}B`;
    }
    if (supply >= 1e6) {
      return `${(supply / 1e6).toFixed(2)}M`;
    }
    return supply.toLocaleString();
  };

  const marketCapChange = coin.market_cap_change_percentage_24h;
  const priceChange = coin.price_change_percentage_24h;

  const stats = [
    {
      label: 'Market Cap',
      value: formatNumber(coin.market_cap),
      change: marketCapChange,
      icon: DollarSign,
      color: 'blue'
    },
    {
      label: '24h Volume',
      value: formatNumber(coin.total_volume),
      icon: BarChart3,
      color: 'purple'
    },
    {
      label: 'Circulating Supply',
      value: formatSupply(coin.circulating_supply),
      icon: Activity,
      color: 'emerald'
    },
    {
      label: 'Max Supply',
      value: formatSupply(coin.max_supply),
      icon: Target,
      color: 'orange'
    }
  ];

  return (
    <div className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Market Statistics
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
            purple: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
            emerald: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
            orange: 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
          };

          return (
            <div key={index} className="relative group">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="h-5 w-5" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    {stat.label}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      {stat.value}
                    </span>
                    {stat.change !== undefined && (
                      <div className={`flex items-center space-x-1 text-xs font-medium ${
                        stat.change > 0 
                          ? 'text-emerald-600 dark:text-emerald-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {stat.change > 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        <span>
                          {stat.change > 0 ? '+' : ''}{stat.change.toFixed(2)}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Price Levels */}
      <div className="mt-8 space-y-4">
        <h4 className="text-md font-medium text-gray-900 dark:text-white">
          Price Levels (24h)
        </h4>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500 dark:text-gray-400">High</span>
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              ${coin.high_24h.toFixed(2)}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500 dark:text-gray-400">Low</span>
            <span className="text-sm font-semibold text-red-600 dark:text-red-400">
              ${coin.low_24h.toFixed(2)}
            </span>
          </div>

          {/* Price range visualization */}
          <div className="relative mt-2">
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
              <div 
                className="h-2 bg-gradient-to-r from-red-500 to-emerald-500 rounded-full relative"
                style={{
                  width: `${((coin.current_price - coin.low_24h) / (coin.high_24h - coin.low_24h)) * 100}%`
                }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white dark:bg-gray-800 border-2 border-blue-500 rounded-full shadow-sm"></div>
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>24h Low</span>
              <span>Current: ${coin.current_price.toFixed(2)}</span>
              <span>24h High</span>
            </div>
          </div>
        </div>

        {/* All-time levels */}
        <div className="pt-4 border-t border-gray-200/50 dark:border-gray-700/50 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500 dark:text-gray-400">All-Time High</span>
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                ${coin.ath.toFixed(2)}
              </div>
              <div className="text-xs text-red-600 dark:text-red-400">
                {coin.ath_change_percentage.toFixed(1)}%
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500 dark:text-gray-400">All-Time Low</span>
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                ${coin.atl.toFixed(6)}
              </div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400">
                +{coin.atl_change_percentage.toFixed(0)}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketStatsCard;
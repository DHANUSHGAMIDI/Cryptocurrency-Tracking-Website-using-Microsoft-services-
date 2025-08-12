import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Cryptocurrency } from '../../types/crypto';

interface CoinCardProps {
  coin: Cryptocurrency;
  className?: string;
}

const CoinCard: React.FC<CoinCardProps> = ({ coin, className = '' }) => {
  const formatPrice = (price: number) => {
    if (price >= 1) {
      return `$${price.toLocaleString('en-US', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
      })}`;
    }
    return `$${price.toFixed(6)}`;
  };

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    }
    if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    }
    if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return `$${marketCap.toLocaleString()}`;
  };

  const isPositive = coin.price_change_percentage_24h > 0;

  return (
    <Link
      to={`/coin/${coin.id}`}
      className={`block group relative ${className}`}
    >
      <div className="h-full bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5">
        {/* Rank Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
            #{coin.market_cap_rank}
          </span>
        </div>

        {/* Coin Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="relative">
            <img
              src={coin.image}
              alt={coin.name}
              className="h-12 w-12 rounded-full shadow-md"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-full ring-1 ring-gray-200 dark:ring-gray-700"></div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {coin.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase font-medium">
              {coin.symbol}
            </p>
          </div>
        </div>

        {/* Price Information */}
        <div className="space-y-3">
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatPrice(coin.current_price)}
            </div>
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>
                {isPositive ? '+' : ''}{coin.price_change_percentage_24h.toFixed(2)}%
              </span>
            </div>
          </div>

          {/* Market Cap */}
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500 dark:text-gray-400">Market Cap</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {formatMarketCap(coin.market_cap)}
            </span>
          </div>

          {/* Volume */}
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500 dark:text-gray-400">Volume (24h)</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {formatMarketCap(coin.total_volume)}
            </span>
          </div>
        </div>

        {/* Price Range Bar */}
        <div className="mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
            <span>${coin.low_24h.toFixed(2)}</span>
            <span className="font-medium">24h Range</span>
            <span>${coin.high_24h.toFixed(2)}</span>
          </div>
          <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className={`absolute top-0 left-0 h-full rounded-full ${
                isPositive ? 'bg-emerald-500' : 'bg-red-500'
              }`}
              style={{
                width: `${((coin.current_price - coin.low_24h) / (coin.high_24h - coin.low_24h)) * 100}%`
              }}
            ></div>
          </div>
        </div>

        {/* Hover Effect Overlay */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
      </div>
    </Link>
  );
};

export default CoinCard;
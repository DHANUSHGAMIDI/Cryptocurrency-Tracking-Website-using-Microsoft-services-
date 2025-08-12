import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Globe, Twitter, MessageCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { CoinDetail, PriceHistory } from '../types/crypto';
import { cryptoApi } from '../services/cryptoApi';
import PriceChart from '../components/crypto/PriceChart';
import MarketStatsCard from '../components/crypto/MarketStatsCard';
import MarketAnalysis from '../components/crypto/MarketAnalysis';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

const CoinDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [coin, setCoin] = useState<CoinDetail | null>(null);
  const [priceHistory, setPriceHistory] = useState<PriceHistory | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isChartLoading, setIsChartLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCoinData = async () => {
      if (!id) return;
      
      try {
        setIsLoading(true);
        setIsChartLoading(true);
        setError(null);
        
        const [coinData, historyData] = await Promise.all([
          cryptoApi.getCoinDetail(id),
          cryptoApi.getPriceHistory(id, 7)
        ]);
        
        if (!coinData) {
          throw new Error('Coin not found');
        }
        
        setCoin(coinData);
        setPriceHistory(historyData);
      } catch (err) {
        setError('Failed to load coin details');
        console.error('Failed to fetch coin details:', err);
      } finally {
        setIsLoading(false);
        setIsChartLoading(false);
      }
    };

    fetchCoinData();
  }, [id]);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <ErrorMessage
          title="Failed to Load Coin Details"
          message={error}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  if (isLoading || !coin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            {/* Header Skeleton */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-2"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
                </div>
              </div>
            </div>
            
            {/* Chart Skeleton */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50">
              <div className="h-64 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
            
            {/* Content Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 h-96"></div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 h-96"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isPositive = coin.price_change_percentage_24h > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/market"
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Market</span>
          </Link>
        </div>

        {/* Coin Header */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-6 mb-6 lg:mb-0">
              <div className="relative">
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="h-20 w-20 rounded-full shadow-lg"
                />
                <div className="absolute -top-2 -right-2 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full text-xs font-medium text-gray-600 dark:text-gray-300">
                  #{coin.market_cap_rank}
                </div>
              </div>
              
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {coin.name}
                </h1>
                <div className="flex items-center space-x-3">
                  <span className="text-lg text-gray-500 dark:text-gray-400 uppercase font-medium">
                    {coin.symbol}
                  </span>
                  <div className="flex items-center space-x-2">
                    {coin.links.homepage[0] && (
                      <a
                        href={coin.links.homepage[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Globe className="h-4 w-4" />
                      </a>
                    )}
                    {coin.links.twitter_screen_name && (
                      <a
                        href={`https://twitter.com/${coin.links.twitter_screen_name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    )}
                    {coin.links.subreddit_url && (
                      <a
                        href={coin.links.subreddit_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                ${coin.current_price.toLocaleString('en-US', { 
                  minimumFractionDigits: 2, 
                  maximumFractionDigits: 6 
                })}
              </div>
              <div className={`flex items-center justify-end space-x-2 text-lg font-medium ${
                isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {isPositive ? (
                  <TrendingUp className="h-5 w-5" />
                ) : (
                  <TrendingDown className="h-5 w-5" />
                )}
                <span>
                  {isPositive ? '+' : ''}{coin.price_change_percentage_24h.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Price Chart */}
        <PriceChart 
          coinId={coin.id}
          priceHistory={priceHistory}
          isLoading={isChartLoading}
          className="mb-8"
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Market Statistics */}
          <MarketStatsCard coin={coin} />

          {/* About */}
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              About {coin.name}
            </h3>
            
            {coin.description.en ? (
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {coin.description.en.slice(0, 500)}
                  {coin.description.en.length > 500 && '...'}
                </p>
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                No description available for {coin.name}.
              </p>
            )}

            {/* Links */}
            <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
              <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">
                Official Links
              </h4>
              <div className="space-y-2">
                {coin.links.homepage[0] && (
                  <a
                    href={coin.links.homepage[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {coin.links.repos_url.github[0] && (
                  <a
                    href={coin.links.repos_url.github[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span>GitHub Repository</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Market Analysis */}
        <MarketAnalysis coinId={coin.id} className="mb-8" />
      </div>
    </div>
  );
};

export default CoinDetailPage;
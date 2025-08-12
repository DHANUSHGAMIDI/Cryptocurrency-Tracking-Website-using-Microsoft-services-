import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Siren as Fire, ArrowRight } from 'lucide-react';
import { Cryptocurrency } from '../types/crypto';
import { cryptoApi } from '../services/cryptoApi';
import CoinCard from '../components/crypto/CoinCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import { Link } from 'react-router-dom';

const TrendingPage: React.FC = () => {
  const [trendingCoins, setTrendingCoins] = useState<Cryptocurrency[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await cryptoApi.getTrendingCoins();
        setTrendingCoins(data);
      } catch (err) {
        setError('Failed to load trending cryptocurrencies');
        console.error('Failed to fetch trending data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrending();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <ErrorMessage
          title="Failed to Load Trending Data"
          message={error}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  const topGainers = trendingCoins
    .filter(coin => coin.price_change_percentage_24h > 0)
    .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
    .slice(0, 3);

  const topLosers = trendingCoins
    .filter(coin => coin.price_change_percentage_24h < 0)
    .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl mb-6 shadow-lg">
            <Fire className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trending Cryptocurrencies
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover the most searched and talked about cryptocurrencies in the market right now
          </p>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <LoadingSpinner size="lg" />
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Loading trending cryptocurrencies...
              </p>
            </div>
          </div>
        )}

        {!isLoading && trendingCoins.length > 0 && (
          <>
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              
              {/* Total Trending */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {trendingCoins.length}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Trending Coins
                </div>
              </div>

              {/* Top Gainers */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg mb-4">
                  <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {topGainers.length > 0 ? `+${topGainers[0]?.price_change_percentage_24h.toFixed(1)}%` : '0%'}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Top Gainer
                </div>
              </div>

              {/* Top Losers */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg mb-4">
                  <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {topLosers.length > 0 ? `${topLosers[0]?.price_change_percentage_24h.toFixed(1)}%` : '0%'}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Top Loser
                </div>
              </div>
            </div>

            {/* Top Gainers */}
            {topGainers.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Top Gainers
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Best performing cryptocurrencies today
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/market"
                    className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium transition-colors"
                  >
                    <span>View All</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topGainers.map((coin, index) => (
                    <div key={coin.id} className="relative">
                      <div className="absolute -top-3 -left-3 z-10">
                        <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <CoinCard coin={coin} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Top Losers */}
            {topLosers.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                      <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Top Losers
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Worst performing cryptocurrencies today
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/market"
                    className="flex items-center space-x-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium transition-colors"
                  >
                    <span>View All</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topLosers.map((coin, index) => (
                    <div key={coin.id} className="relative">
                      <div className="absolute -top-3 -left-3 z-10">
                        <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <CoinCard coin={coin} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* All Trending */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                    <Fire className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      All Trending
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Complete list of trending cryptocurrencies
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {trendingCoins.map((coin, index) => (
                  <div key={coin.id} className="relative">
                    <div className="absolute top-4 left-4 z-10">
                      <div className="px-2 py-1 bg-orange-500 text-white rounded-full text-xs font-bold">
                        #{index + 1}
                      </div>
                    </div>
                    <CoinCard coin={coin} />
                  </div>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="mt-16 text-center">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-12 border border-blue-200/50 dark:border-blue-700/50">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Don't Miss Out on Opportunities
                </h3>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                  Stay updated with market trends and discover new investment opportunities with our comprehensive market analysis.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <Link
                    to="/market"
                    className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <span>Explore Full Market</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}

        {!isLoading && trendingCoins.length === 0 && (
          <div className="text-center py-16">
            <Fire className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No trending data available
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              We're currently unable to fetch trending cryptocurrency data
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrendingPage;
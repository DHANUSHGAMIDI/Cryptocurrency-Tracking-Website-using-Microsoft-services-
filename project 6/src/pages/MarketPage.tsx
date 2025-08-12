import React, { useEffect, useState } from 'react';
import { Search, Filter, ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react';
import { Cryptocurrency } from '../types/crypto';
import { cryptoApi } from '../services/cryptoApi';
import CoinCard from '../components/crypto/CoinCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

const MarketPage: React.FC = () => {
  const [coins, setCoins] = useState<Cryptocurrency[]>([]);
  const [filteredCoins, setFilteredCoins] = useState<Cryptocurrency[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'rank' | 'price' | 'change' | 'market_cap'>('rank');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const coinsPerPage = 20;

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await cryptoApi.getCryptocurrencies(1, 100);
        setCoins(data);
        setFilteredCoins(data);
      } catch (err) {
        setError('Failed to load cryptocurrency data');
        console.error('Failed to fetch market data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCoins();
  }, []);

  useEffect(() => {
    let filtered = coins.filter(coin =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort the filtered results
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'price':
          aValue = a.current_price;
          bValue = b.current_price;
          break;
        case 'change':
          aValue = a.price_change_percentage_24h;
          bValue = b.price_change_percentage_24h;
          break;
        case 'market_cap':
          aValue = a.market_cap;
          bValue = b.market_cap;
          break;
        default:
          aValue = a.market_cap_rank;
          bValue = b.market_cap_rank;
      }

      if (sortOrder === 'desc') {
        return bValue - aValue;
      }
      return aValue - bValue;
    });

    setFilteredCoins(filtered);
    setCurrentPage(1);
  }, [coins, searchTerm, sortBy, sortOrder]);

  const handleSort = (newSortBy: typeof sortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('desc');
    }
  };

  const getSortIcon = (columnSortBy: typeof sortBy) => {
    if (sortBy !== columnSortBy) return <ArrowUpDown className="h-4 w-4 opacity-50" />;
    return sortOrder === 'asc' ? 
      <TrendingUp className="h-4 w-4 text-blue-600" /> : 
      <TrendingDown className="h-4 w-4 text-blue-600" />;
  };

  // Pagination
  const totalPages = Math.ceil(filteredCoins.length / coinsPerPage);
  const startIndex = (currentPage - 1) * coinsPerPage;
  const endIndex = startIndex + coinsPerPage;
  const currentCoins = filteredCoins.slice(startIndex, endIndex);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <ErrorMessage
          title="Failed to Load Market Data"
          message={error}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Cryptocurrency Markets
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track prices and market data for all cryptocurrencies
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search cryptocurrencies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              />
            </div>

            {/* Sort Options */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [newSortBy, newSortOrder] = e.target.value.split('-') as [typeof sortBy, 'asc' | 'desc'];
                  setSortBy(newSortBy);
                  setSortOrder(newSortOrder);
                }}
                className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                <option value="rank-asc">Rank (Low to High)</option>
                <option value="rank-desc">Rank (High to Low)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="change-desc">Change (High to Low)</option>
                <option value="change-asc">Change (Low to High)</option>
                <option value="market_cap-desc">Market Cap (High to Low)</option>
                <option value="market_cap-asc">Market Cap (Low to High)</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                List
              </button>
            </div>
          </div>

          {/* Results Info */}
          <div className="mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {currentCoins.length} of {filteredCoins.length} cryptocurrencies
              {searchTerm && (
                <span className="ml-1">
                  matching "<span className="font-medium">{searchTerm}</span>"
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <LoadingSpinner size="lg" />
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Loading cryptocurrency data...
              </p>
            </div>
          </div>
        )}

        {/* Coins Grid/List */}
        {!isLoading && currentCoins.length > 0 && (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {currentCoins.map((coin) => (
                  <CoinCard key={coin.id} coin={coin} />
                ))}
              </div>
            ) : (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg overflow-hidden mb-8">
                {/* Table Header */}
                <div className="hidden lg:block">
                  <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-200/50 dark:border-gray-700/50 text-sm font-medium text-gray-600 dark:text-gray-400">
                    <button
                      onClick={() => handleSort('rank')}
                      className="col-span-1 flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>#</span>
                      {getSortIcon('rank')}
                    </button>
                    <div className="col-span-3">Name</div>
                    <button
                      onClick={() => handleSort('price')}
                      className="col-span-2 flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>Price</span>
                      {getSortIcon('price')}
                    </button>
                    <button
                      onClick={() => handleSort('change')}
                      className="col-span-2 flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>24h Change</span>
                      {getSortIcon('change')}
                    </button>
                    <button
                      onClick={() => handleSort('market_cap')}
                      className="col-span-2 flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>Market Cap</span>
                      {getSortIcon('market_cap')}
                    </button>
                    <div className="col-span-2">Volume (24h)</div>
                  </div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
                  {currentCoins.map((coin) => (
                    <div
                      key={coin.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-colors"
                    >
                      {/* Mobile Layout */}
                      <div className="lg:hidden">
                        <CoinCard coin={coin} />
                      </div>

                      {/* Desktop Layout */}
                      <div className="hidden lg:contents">
                        <div className="col-span-1 flex items-center">
                          <span className="text-gray-600 dark:text-gray-400 font-medium">
                            {coin.market_cap_rank}
                          </span>
                        </div>
                        
                        <div className="col-span-3 flex items-center space-x-3">
                          <img
                            src={coin.image}
                            alt={coin.name}
                            className="h-8 w-8 rounded-full"
                          />
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {coin.name}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 uppercase">
                              {coin.symbol}
                            </div>
                          </div>
                        </div>

                        <div className="col-span-2 flex items-center">
                          <span className="text-gray-900 dark:text-white font-semibold">
                            ${coin.current_price.toLocaleString('en-US', { 
                              minimumFractionDigits: 2, 
                              maximumFractionDigits: 6 
                            })}
                          </span>
                        </div>

                        <div className="col-span-2 flex items-center">
                          <span className={`font-medium ${
                            coin.price_change_percentage_24h > 0 
                              ? 'text-emerald-600 dark:text-emerald-400' 
                              : 'text-red-600 dark:text-red-400'
                          }`}>
                            {coin.price_change_percentage_24h > 0 ? '+' : ''}
                            {coin.price_change_percentage_24h.toFixed(2)}%
                          </span>
                        </div>

                        <div className="col-span-2 flex items-center">
                          <span className="text-gray-900 dark:text-white font-medium">
                            ${coin.market_cap >= 1e9 
                              ? `${(coin.market_cap / 1e9).toFixed(2)}B` 
                              : `${(coin.market_cap / 1e6).toFixed(2)}M`
                            }
                          </span>
                        </div>

                        <div className="col-span-2 flex items-center">
                          <span className="text-gray-900 dark:text-white font-medium">
                            ${coin.total_volume >= 1e9 
                              ? `${(coin.total_volume / 1e9).toFixed(2)}B` 
                              : `${(coin.total_volume / 1e6).toFixed(2)}M`
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                
                <div className="flex items-center space-x-1">
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    const pageNumber = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => setCurrentPage(pageNumber)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          currentPage === pageNumber
                            ? 'bg-blue-600 text-white'
                            : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* No Results */}
        {!isLoading && currentCoins.length === 0 && (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No cryptocurrencies found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Try adjusting your search terms or filters
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketPage;
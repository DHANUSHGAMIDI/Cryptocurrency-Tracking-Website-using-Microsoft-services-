import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import { Cryptocurrency } from '../types/crypto';
import { cryptoApi } from '../services/cryptoApi';
import CoinCard from '../components/crypto/CoinCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const SearchResultsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [results, setResults] = useState<Cryptocurrency[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(query);

  useEffect(() => {
    if (query.trim()) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    try {
      setIsLoading(true);
      const searchResults = await cryptoApi.searchCoins(searchQuery.trim());
      setResults(searchResults);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm.trim() });
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchParams({});
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Search Cryptocurrencies
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Find and discover cryptocurrencies by name or symbol
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg mb-8">
          <form onSubmit={handleSearch} className="flex space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by coin name or symbol (e.g., Bitcoin, BTC)..."
                className="w-full pl-10 pr-12 py-4 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-lg"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={!searchTerm.trim() || isLoading}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-blue-400 disabled:to-purple-400 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <LoadingSpinner size="sm" className="text-white" />
              ) : (
                'Search'
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        {query && (
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Search Results for "{query}"
              </h2>
              {!isLoading && (
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {results.length} result{results.length !== 1 ? 's' : ''} found
                </span>
              )}
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <LoadingSpinner size="lg" />
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Searching cryptocurrencies...
              </p>
            </div>
          </div>
        )}

        {/* Results Grid */}
        {!isLoading && results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((coin, index) => (
              <div key={coin.id} className="relative">
                {/* Search rank indicator */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="px-2 py-1 bg-blue-500 text-white rounded-full text-xs font-bold">
                    #{index + 1}
                  </div>
                </div>
                <CoinCard coin={coin} />
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!isLoading && query && results.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No cryptocurrencies found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              We couldn't find any cryptocurrencies matching "{query}". Try searching with different keywords or check your spelling.
            </p>
            <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
              <p>Search suggestions:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Try searching by coin name (e.g., "Bitcoin", "Ethereum")</li>
                <li>Try searching by symbol (e.g., "BTC", "ETH")</li>
                <li>Check your spelling and try again</li>
                <li>Use partial names (e.g., "bit" for Bitcoin)</li>
              </ul>
            </div>
            <button
              onClick={clearSearch}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Empty State */}
        {!query && !isLoading && (
          <div className="text-center py-16">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center">
              <Search className="h-16 w-16 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Discover Cryptocurrencies
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Search for any cryptocurrency by name or symbol to view detailed information, 
              price charts, and market analysis.
            </p>
            
            {/* Popular searches */}
            <div className="mb-8">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Popular searches:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Bitcoin', 'Ethereum', 'BNB', 'Solana', 'XRP', 'Cardano'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchTerm(term);
                      setSearchParams({ q: term });
                    }}
                    className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;
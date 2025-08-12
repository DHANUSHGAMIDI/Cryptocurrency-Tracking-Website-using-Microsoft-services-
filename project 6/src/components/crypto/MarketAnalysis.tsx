import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Minus, Shield, AlertTriangle, Target } from 'lucide-react';
import { MarketAnalysis as MarketAnalysisType } from '../../types/crypto';
import { cryptoApi } from '../../services/cryptoApi';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';

interface MarketAnalysisProps {
  coinId: string;
  className?: string;
}

const MarketAnalysis: React.FC<MarketAnalysisProps> = ({ coinId, className = '' }) => {
  const [analysis, setAnalysis] = useState<MarketAnalysisType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await cryptoApi.getMarketAnalysis(coinId);
        setAnalysis(data);
      } catch (err) {
        setError('Failed to load market analysis');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysis();
  }, [coinId]);

  if (isLoading) {
    return (
      <div className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 ${className}`}>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <LoadingSpinner size="lg" />
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Analyzing market data...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 ${className}`}>
        <ErrorMessage
          title="Analysis Unavailable"
          message={error || 'Market analysis data could not be loaded'}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  const { analysis: data } = analysis;

  const getTrendIcon = () => {
    switch (data.trend) {
      case 'bullish':
        return <TrendingUp className="h-5 w-5 text-emerald-600" />;
      case 'bearish':
        return <TrendingDown className="h-5 w-5 text-red-600" />;
      default:
        return <Minus className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTrendColor = () => {
    switch (data.trend) {
      case 'bullish':
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20';
      case 'bearish':
        return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50';
    }
  };

  const getRiskColor = () => {
    switch (data.risk_assessment.level) {
      case 'low':
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20';
      case 'high':
        return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20';
      default:
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20';
    }
  };

  return (
    <div className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Market Analysis
        </h3>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          Confidence: {(analysis.metadata.confidence * 100).toFixed(0)}%
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Trend Analysis */}
        <div className="space-y-4">
          <div className={`flex items-center space-x-3 p-4 rounded-lg ${getTrendColor()}`}>
            {getTrendIcon()}
            <div>
              <div className="font-medium capitalize">
                {data.trend} Trend
              </div>
              <div className="text-sm opacity-80">
                Strength: {data.trend_strength.toFixed(1)}%
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-gray-900 dark:text-white">
              Moving Averages
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">7-Day MA</div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  ${data.moving_averages.ma_7.toFixed(4)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">30-Day MA</div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  ${data.moving_averages.ma_30.toFixed(4)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Volatility & Risk */}
        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-orange-500" />
              <span className="font-medium text-gray-900 dark:text-white">
                Volatility
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {data.volatility.toFixed(2)}%
            </div>
          </div>

          <div className={`flex items-center space-x-3 p-4 rounded-lg ${getRiskColor()}`}>
            <Shield className="h-5 w-5" />
            <div>
              <div className="font-medium capitalize">
                {data.risk_assessment.level} Risk
              </div>
              <div className="text-sm opacity-80">
                Score: {data.risk_assessment.score}/100
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price Statistics */}
      <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
        <h4 className="font-medium text-gray-900 dark:text-white mb-4">
          30-Day Price Statistics
        </h4>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400">High</div>
            <div className="font-semibold text-emerald-600 dark:text-emerald-400">
              ${data.price_statistics.max_30d.toFixed(4)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400">Low</div>
            <div className="font-semibold text-red-600 dark:text-red-400">
              ${data.price_statistics.min_30d.toFixed(4)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400">Median</div>
            <div className="font-semibold text-gray-900 dark:text-white">
              ${data.price_statistics.median.toFixed(4)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400">Range</div>
            <div className="font-semibold text-blue-600 dark:text-blue-400">
              ${data.price_statistics.range.toFixed(4)}
            </div>
          </div>
        </div>
      </div>

      {/* Support & Resistance */}
      {data.support_resistance && (
        <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
          <div className="flex items-center space-x-2 mb-4">
            <Target className="h-4 w-4 text-blue-600" />
            <h4 className="font-medium text-gray-900 dark:text-white">
              Technical Levels
            </h4>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg">
              <div className="text-sm text-emerald-600 dark:text-emerald-400 mb-1">
                Support Level
              </div>
              <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                ${data.support_resistance.support.toFixed(4)}
              </div>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
              <div className="text-sm text-red-600 dark:text-red-400 mb-1">
                Resistance Level
              </div>
              <div className="text-lg font-bold text-red-700 dark:text-red-300">
                ${data.support_resistance.resistance.toFixed(4)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analysis Metadata */}
      <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>
            Period: {analysis.metadata.data_period.replace('_', ' ')}
          </span>
          <span>
            Updated: {new Date(analysis.metadata.calculated_at).toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MarketAnalysis;
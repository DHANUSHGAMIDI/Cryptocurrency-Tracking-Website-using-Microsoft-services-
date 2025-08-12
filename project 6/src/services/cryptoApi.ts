import { Cryptocurrency, CoinDetail, MarketAnalysis, PriceHistory } from '../types/crypto';

// Mock data for demonstration - in production, this would come from CoinGecko API
const mockCryptocurrencies: Cryptocurrency[] = [
  {
    id: 'bitcoin',
    symbol: 'btc',
    name: 'Bitcoin',
    image: 'https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png',
    current_price: 43250.85,
    market_cap: 847392847392,
    market_cap_rank: 1,
    fully_diluted_valuation: 907392847392,
    total_volume: 23847392847,
    high_24h: 44250.85,
    low_24h: 42850.32,
    price_change_24h: 485.23,
    price_change_percentage_24h: 1.14,
    market_cap_change_24h: 9847392847,
    market_cap_change_percentage_24h: 1.18,
    circulating_supply: 19600000,
    total_supply: 21000000,
    max_supply: 21000000,
    ath: 69045.22,
    ath_change_percentage: -37.38,
    ath_date: '2021-11-10T14:24:11.849Z',
    atl: 67.81,
    atl_change_percentage: 63658.19,
    atl_date: '2013-07-06T00:00:00.000Z',
    roi: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'ethereum',
    symbol: 'eth',
    name: 'Ethereum',
    image: 'https://coin-images.coingecko.com/coins/images/279/large/ethereum.png',
    current_price: 2545.67,
    market_cap: 306847392847,
    market_cap_rank: 2,
    fully_diluted_valuation: 306847392847,
    total_volume: 15847392847,
    high_24h: 2598.45,
    low_24h: 2485.23,
    price_change_24h: 32.44,
    price_change_percentage_24h: 1.29,
    market_cap_change_24h: 3847392847,
    market_cap_change_percentage_24h: 1.27,
    circulating_supply: 120500000,
    total_supply: 120500000,
    max_supply: null,
    ath: 4878.26,
    ath_change_percentage: -47.82,
    ath_date: '2021-11-10T14:24:19.604Z',
    atl: 0.432979,
    atl_change_percentage: 587894.73,
    atl_date: '2015-10-20T00:00:00.000Z',
    roi: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'binancecoin',
    symbol: 'bnb',
    name: 'BNB',
    image: 'https://coin-images.coingecko.com/coins/images/825/large/bnb-icon2_2x.png',
    current_price: 315.42,
    market_cap: 47847392847,
    market_cap_rank: 3,
    fully_diluted_valuation: 47847392847,
    total_volume: 1847392847,
    high_24h: 325.67,
    low_24h: 308.95,
    price_change_24h: 8.47,
    price_change_percentage_24h: 2.76,
    market_cap_change_24h: 1247392847,
    market_cap_change_percentage_24h: 2.68,
    circulating_supply: 151601000,
    total_supply: 151601000,
    max_supply: 200000000,
    ath: 686.31,
    ath_change_percentage: -54.03,
    ath_date: '2021-05-10T07:24:17.097Z',
    atl: 0.0398177,
    atl_change_percentage: 792076.87,
    atl_date: '2017-10-19T00:00:00.000Z',
    roi: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'solana',
    symbol: 'sol',
    name: 'Solana',
    image: 'https://coin-images.coingecko.com/coins/images/4128/large/solana.png',
    current_price: 102.58,
    market_cap: 44847392847,
    market_cap_rank: 4,
    fully_diluted_valuation: 60847392847,
    total_volume: 3847392847,
    high_24h: 108.95,
    low_24h: 98.42,
    price_change_24h: 4.16,
    price_change_percentage_24h: 4.22,
    market_cap_change_24h: 1847392847,
    market_cap_change_percentage_24h: 4.29,
    circulating_supply: 437200000,
    total_supply: 593057942,
    max_supply: null,
    ath: 259.96,
    ath_change_percentage: -60.54,
    ath_date: '2021-11-06T21:54:35.825Z',
    atl: 0.500801,
    atl_change_percentage: 20384.67,
    atl_date: '2020-05-11T19:35:23.449Z',
    roi: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'ripple',
    symbol: 'xrp',
    name: 'XRP',
    image: 'https://coin-images.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png',
    current_price: 0.624,
    market_cap: 33847392847,
    market_cap_rank: 5,
    fully_diluted_valuation: 62400000000,
    total_volume: 2847392847,
    high_24h: 0.648,
    low_24h: 0.598,
    price_change_24h: 0.026,
    price_change_percentage_24h: 4.35,
    market_cap_change_24h: 1447392847,
    market_cap_change_percentage_24h: 4.46,
    circulating_supply: 54273283393,
    total_supply: 99988736440,
    max_supply: 100000000000,
    ath: 3.4,
    ath_change_percentage: -81.65,
    ath_date: '2018-01-07T00:00:00.000Z',
    atl: 0.00268621,
    atl_change_percentage: 23145.79,
    atl_date: '2014-05-22T00:00:00.000Z',
    roi: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'cardano',
    symbol: 'ada',
    name: 'Cardano',
    image: 'https://coin-images.coingecko.com/coins/images/975/large/cardano.png',
    current_price: 0.485,
    market_cap: 17247392847,
    market_cap_rank: 6,
    fully_diluted_valuation: 21825000000,
    total_volume: 847392847,
    high_24h: 0.502,
    low_24h: 0.468,
    price_change_24h: 0.017,
    price_change_percentage_24h: 3.63,
    market_cap_change_24h: 597392847,
    market_cap_change_percentage_24h: 3.59,
    circulating_supply: 35563013179,
    total_supply: 45000000000,
    max_supply: 45000000000,
    ath: 3.09,
    ath_change_percentage: -84.31,
    ath_date: '2021-09-02T06:00:10.474Z',
    atl: 0.01925275,
    atl_change_percentage: 2420.36,
    atl_date: '2020-03-13T02:22:55.091Z',
    roi: null,
    last_updated: new Date().toISOString(),
  }
];

class RateLimiter {
  private lastRequestTime: number = 0;
  private minInterval: number = 2000; // 2 seconds between requests

  async waitIfNeeded(): Promise<void> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    
    if (timeSinceLastRequest < this.minInterval) {
      const waitTime = this.minInterval - timeSinceLastRequest;
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    
    this.lastRequestTime = Date.now();
  }
}

class CacheManager {
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private maxAge: number = 5 * 60 * 1000; // 5 minutes

  get(key: string): any | null {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.maxAge) {
      return cached.data;
    }
    this.cache.delete(key);
    return null;
  }

  set(key: string, data: any): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }
}

const rateLimiter = new RateLimiter();
const cache = new CacheManager();

export const cryptoApi = {
  async getCryptocurrencies(page: number = 1, perPage: number = 100): Promise<Cryptocurrency[]> {
    const cacheKey = `cryptocurrencies-${page}-${perPage}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    await rateLimiter.waitIfNeeded();

    try {
      // In production, this would be a real API call
      // For demo, return mock data with pagination simulation
      const startIndex = (page - 1) * perPage;
      const endIndex = startIndex + perPage;
      const results = mockCryptocurrencies.slice(startIndex, endIndex);
      
      // Add some price variations to simulate real-time updates
      const updatedResults = results.map(coin => ({
        ...coin,
        current_price: coin.current_price * (1 + (Math.random() - 0.5) * 0.02),
        price_change_percentage_24h: coin.price_change_percentage_24h + (Math.random() - 0.5) * 2,
      }));

      cache.set(cacheKey, updatedResults);
      return updatedResults;
    } catch (error) {
      console.error('Failed to fetch cryptocurrencies:', error);
      return mockCryptocurrencies.slice(0, perPage);
    }
  },

  async getCoinDetail(id: string): Promise<CoinDetail | null> {
    const cacheKey = `coin-detail-${id}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    await rateLimiter.waitIfNeeded();

    try {
      const baseCoin = mockCryptocurrencies.find(coin => coin.id === id);
      if (!baseCoin) return null;

      const coinDetail: CoinDetail = {
        ...baseCoin,
        description: {
          en: `${baseCoin.name} is a leading cryptocurrency that has gained significant adoption in the digital asset space. It offers innovative blockchain technology and has a strong community backing.`
        },
        links: {
          homepage: [`https://${baseCoin.id}.org`],
          blockchain_site: [`https://blockchair.com/${baseCoin.id}`],
          official_forum_url: [`https://forum.${baseCoin.id}.org`],
          chat_url: [`https://t.me/${baseCoin.id}`],
          announcement_url: [`https://blog.${baseCoin.id}.org`],
          twitter_screen_name: baseCoin.id,
          facebook_username: baseCoin.id,
          bitcointalk_thread_identifier: 0,
          telegram_channel_identifier: baseCoin.id,
          subreddit_url: `https://www.reddit.com/r/${baseCoin.id}`,
          repos_url: {
            github: [`https://github.com/${baseCoin.id}/${baseCoin.id}`],
            bitbucket: []
          }
        }
      };

      cache.set(cacheKey, coinDetail);
      return coinDetail;
    } catch (error) {
      console.error('Failed to fetch coin detail:', error);
      return null;
    }
  },

  async getTrendingCoins(): Promise<Cryptocurrency[]> {
    const cacheKey = 'trending-coins';
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    await rateLimiter.waitIfNeeded();

    try {
      // Return top performing coins from our mock data
      const trending = mockCryptocurrencies
        .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
        .slice(0, 10);

      cache.set(cacheKey, trending);
      return trending;
    } catch (error) {
      console.error('Failed to fetch trending coins:', error);
      return mockCryptocurrencies.slice(0, 3);
    }
  },

  async searchCoins(query: string): Promise<Cryptocurrency[]> {
    const cacheKey = `search-${query.toLowerCase()}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    await rateLimiter.waitIfNeeded();

    try {
      const results = mockCryptocurrencies.filter(coin =>
        coin.name.toLowerCase().includes(query.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(query.toLowerCase()) ||
        coin.id.toLowerCase().includes(query.toLowerCase())
      );

      cache.set(cacheKey, results);
      return results;
    } catch (error) {
      console.error('Failed to search coins:', error);
      return [];
    }
  },

  async getPriceHistory(id: string, days: number = 7): Promise<PriceHistory | null> {
    const cacheKey = `price-history-${id}-${days}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    await rateLimiter.waitIfNeeded();

    try {
      const coin = mockCryptocurrencies.find(c => c.id === id);
      if (!coin) return null;

      // Generate mock historical data
      const prices: [number, number][] = [];
      const market_caps: [number, number][] = [];
      const total_volumes: [number, number][] = [];
      
      const now = Date.now();
      let currentPrice = coin.current_price;
      
      for (let i = days; i >= 0; i--) {
        const timestamp = now - (i * 24 * 60 * 60 * 1000);
        const priceVariation = (Math.random() - 0.5) * 0.1; // ±5% variation
        currentPrice = currentPrice * (1 + priceVariation);
        
        prices.push([timestamp, currentPrice]);
        market_caps.push([timestamp, currentPrice * coin.circulating_supply]);
        total_volumes.push([timestamp, coin.total_volume * (0.8 + Math.random() * 0.4)]);
      }

      const history: PriceHistory = { prices, market_caps, total_volumes };
      cache.set(cacheKey, history);
      return history;
    } catch (error) {
      console.error('Failed to fetch price history:', error);
      return null;
    }
  },

  async getMarketAnalysis(coinId: string): Promise<MarketAnalysis | null> {
    const cacheKey = `market-analysis-${coinId}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    await rateLimiter.waitIfNeeded();

    try {
      const response = await fetch(`/api/python/analysis/${coinId}`);
      
      if (!response.ok) {
        throw new Error(`Analysis request failed: ${response.status}`);
      }
      
      const analysis = await response.json();
      cache.set(cacheKey, analysis);
      return analysis;
    } catch (error) {
      console.error('Failed to fetch market analysis:', error);
      
      // Return fallback analysis
      return {
        coin_id: coinId,
        analysis: {
          volatility: 10.5,
          trend: 'neutral',
          trend_strength: 2.1,
          moving_averages: { ma_7: 0, ma_30: 0 },
          price_statistics: { max_30d: 0, min_30d: 0, range: 0, median: 0 },
          risk_assessment: { level: 'medium', score: 50 }
        },
        metadata: {
          calculated_at: new Date().toISOString(),
          data_period: 'fallback',
          confidence: 0.5
        }
      };
    }
  }
};
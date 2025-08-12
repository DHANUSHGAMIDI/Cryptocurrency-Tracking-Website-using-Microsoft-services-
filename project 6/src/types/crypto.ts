export interface Cryptocurrency {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  roi: any;
  last_updated: string;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface CoinDetail extends Cryptocurrency {
  description: {
    en: string;
  };
  links: {
    homepage: string[];
    blockchain_site: string[];
    official_forum_url: string[];
    chat_url: string[];
    announcement_url: string[];
    twitter_screen_name: string;
    facebook_username: string;
    bitcointalk_thread_identifier: number;
    telegram_channel_identifier: string;
    subreddit_url: string;
    repos_url: {
      github: string[];
      bitbucket: string[];
    };
  };
}

export interface MarketAnalysis {
  coin_id: string;
  analysis: {
    volatility: number;
    trend: 'bullish' | 'bearish' | 'neutral';
    trend_strength: number;
    moving_averages: {
      ma_7: number;
      ma_30: number;
    };
    price_statistics: {
      max_30d: number;
      min_30d: number;
      range: number;
      median: number;
    };
    risk_assessment: {
      level: 'low' | 'medium' | 'high';
      score: number;
    };
    support_resistance?: {
      support: number;
      resistance: number;
    };
  };
  metadata: {
    calculated_at: string;
    data_period: string;
    confidence: number;
  };
}

export interface PriceHistory {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
}

export interface User {
  id: string;
  name: string;
  email: string;
  photo?: string;
}
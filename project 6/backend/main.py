#!/usr/bin/env python3
"""
Cryptocurrency Analysis Backend Server
Provides market analysis endpoints for cryptocurrency data
"""

import json
import http.server
import socketserver
import urllib.parse
import urllib.request
import random
import time
import math
from datetime import datetime, timedelta

class CryptoAnalysisServer(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        parsed_path = urllib.parse.urlparse(self.path)
        
        # Add CORS headers
        self.send_cors_headers()
        
        if parsed_path.path.startswith('/analysis/'):
            self.handle_analysis_request(parsed_path)
        else:
            self.send_error(404, "Not Found")
    
    def do_OPTIONS(self):
        self.send_cors_headers()
        self.end_headers()
    
    def send_cors_headers(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.send_header('Content-Type', 'application/json')
    
    def handle_analysis_request(self, parsed_path):
        try:
            # Extract coin_id from path
            coin_id = parsed_path.path.split('/analysis/')[1]
            
            # Generate mock analysis data based on coin_id
            analysis_data = self.generate_analysis_data(coin_id)
            
            response_data = json.dumps(analysis_data)
            self.send_header('Content-Length', str(len(response_data)))
            self.end_headers()
            self.wfile.write(response_data.encode('utf-8'))
            
        except Exception as e:
            error_response = json.dumps({
                'error': 'Analysis calculation failed',
                'message': str(e),
                'fallback_data': self.get_fallback_analysis()
            })
            self.send_header('Content-Length', str(len(error_response)))
            self.end_headers()
            self.wfile.write(error_response.encode('utf-8'))
    
    def generate_analysis_data(self, coin_id):
        """Generate realistic analysis data for a cryptocurrency"""
        # Simulate historical price data
        base_price = random.uniform(0.1, 50000)
        historical_prices = []
        
        for i in range(30):  # 30 days of data
            price_change = random.uniform(-0.1, 0.1)  # ±10% daily change
            base_price = max(0.01, base_price * (1 + price_change))
            historical_prices.append(base_price)
        
        # Calculate volatility (standard deviation of price changes)
        price_changes = []
        for i in range(1, len(historical_prices)):
            change = (historical_prices[i] - historical_prices[i-1]) / historical_prices[i-1]
            price_changes.append(change)
        
        volatility = self.calculate_standard_deviation(price_changes) * 100
        
        # Calculate moving averages
        ma_7 = sum(historical_prices[-7:]) / 7
        ma_30 = sum(historical_prices) / len(historical_prices)
        
        # Determine trend
        recent_trend = (historical_prices[-1] - historical_prices[-7]) / historical_prices[-7]
        trend = "bullish" if recent_trend > 0.05 else "bearish" if recent_trend < -0.05 else "neutral"
        
        # Calculate additional statistics
        max_price = max(historical_prices)
        min_price = min(historical_prices)
        price_range = max_price - min_price
        median_price = self.calculate_median(historical_prices)
        
        # Risk assessment
        risk_level = "high" if volatility > 15 else "medium" if volatility > 8 else "low"
        
        return {
            'coin_id': coin_id,
            'analysis': {
                'volatility': round(volatility, 2),
                'trend': trend,
                'trend_strength': abs(round(recent_trend * 100, 2)),
                'moving_averages': {
                    'ma_7': round(ma_7, 4),
                    'ma_30': round(ma_30, 4)
                },
                'price_statistics': {
                    'max_30d': round(max_price, 4),
                    'min_30d': round(min_price, 4),
                    'range': round(price_range, 4),
                    'median': round(median_price, 4)
                },
                'risk_assessment': {
                    'level': risk_level,
                    'score': round(volatility / 20 * 100, 1)
                },
                'support_resistance': {
                    'support': round(min_price * 1.05, 4),
                    'resistance': round(max_price * 0.95, 4)
                }
            },
            'metadata': {
                'calculated_at': datetime.now().isoformat(),
                'data_period': '30_days',
                'confidence': random.uniform(0.7, 0.95)
            }
        }
    
    def calculate_standard_deviation(self, values):
        """Calculate standard deviation of a list of values"""
        if not values:
            return 0
        
        mean = sum(values) / len(values)
        variance = sum((x - mean) ** 2 for x in values) / len(values)
        return math.sqrt(variance)
    
    def calculate_median(self, values):
        """Calculate median of a list of values"""
        if not values:
            return 0
        
        sorted_values = sorted(values)
        n = len(sorted_values)
        
        if n % 2 == 0:
            return (sorted_values[n//2 - 1] + sorted_values[n//2]) / 2
        else:
            return sorted_values[n//2]
    
    def get_fallback_analysis(self):
        """Return safe fallback analysis data"""
        return {
            'analysis': {
                'volatility': 10.5,
                'trend': 'neutral',
                'trend_strength': 2.1,
                'moving_averages': {
                    'ma_7': 0,
                    'ma_30': 0
                },
                'price_statistics': {
                    'max_30d': 0,
                    'min_30d': 0,
                    'range': 0,
                    'median': 0
                },
                'risk_assessment': {
                    'level': 'medium',
                    'score': 50
                }
            },
            'metadata': {
                'calculated_at': datetime.now().isoformat(),
                'data_period': 'fallback',
                'confidence': 0.5
            }
        }

def start_server():
    port = 5000
    handler = CryptoAnalysisServer
    
    with socketserver.TCPServer(("", port), handler) as httpd:
        print(f"🚀 Crypto Analysis Server running on port {port}")
        print(f"📊 Available endpoint: http://localhost:{port}/analysis/{{coin_id}}")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped")
            httpd.shutdown()

if __name__ == "__main__":
    start_server()
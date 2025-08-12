# 🚀 Azure AI Crypto Tracker
**AI-powered cryptocurrency price tracking, predictions, and portfolio risk analysis** — built with Microsoft Azure’s AI and data services.
Azure AI Crypto Tracker is a next-gen crypto dashboard that combines real-time market data with AI-driven insights. It predicts sudden market movements, provides personalized alerts, and helps users understand portfolio risks — all in a sleek, user-friendly interface.

## ✨ Unique Selling Points (USPs)
### 🧠 AI-Powered Predictive Features
- Azure AI Anomaly Detector – Detects unusual price volatility (e.g., “BTC may drop 5% in 2 hours”).
- Azure Machine Learning – Suggests optimal buy/sell times based on historical trends.
### 📲 Personalized Alerts
- Azure Logic Apps + WhatsApp/Telegram API – Set custom triggers like “Alert me if ETH crosses $3,500”.
### 📊 Portfolio Risk Analyzer
- Azure SQL + Power BI – Displays visual risk scores (e.g., “Your portfolio is 80% high-risk coins”).

## 🎨 UX Improvements
- Simplified Onboarding – 1-click Microsoft SSO, guided by heatmaps from Microsoft Clarity.
- Gamification – Track achievements like *HODLer Badge* (holding BTC 30+ days) via Azure Cosmos DB.
- Dark Mode & Accessibility – Fluent UI for better readability.

## ⚡ Technical Advantages
- Low Latency – Azure Cache for high-speed price updates.
- Decentralized Identity – Login with crypto wallets via Azure AD B2C.
- Offline Mode – Azure Static Web Apps + Service Workers to display cached data without internet.

## 💰 Monetization Model
| Plan      | Features |
|-----------|----------|
| Free      | Basic tracking, portfolio view |
| Premium ($5/mo) | AI alerts, tax reports via Azure PDF Services |

## 📽 Competitor Advantage
| Feature              | Azure AI Crypto Tracker | CoinGecko |
|----------------------|-------------------------|-----------|
| AI Predictions       | ✅                      | ❌        |
| Wallet Login         | ✅                      | ❌        |
| Offline Mode         | ✅                      | ❌        |

## 🛠 Tech Stack
**Frontend** – React.js, Tailwind CSS, Fluent UI  
**Backend & AI** – Azure Functions, Azure AI Anomaly Detector, Azure Machine Learning, Azure Logic Apps  
**Database & Analytics** – Azure SQL Database, Azure Cosmos DB (NoSQL), Power BI  
**Other Services** – Azure AD B2C (Wallet/Microsoft Login), Azure Static Web Apps + Service Workers, WhatsApp/Telegram API

## 📂 Project Structure

## 🚀 Getting Started
1️⃣ Clone the Repository:
```bash
git clone https://github.com/yourusername/azure-ai-crypto-tracker.git
cd azure-ai-crypto-tracker
AZURE_AI_KEY=your_azure_ai_key
AZURE_SQL_CONN=your_azure_sql_connection_string
TELEGRAM_API_KEY=your_telegram_api_key
npm install
npm run dev

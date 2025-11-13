# BoostBuster Web 🌐

> ⚠️ **Portfolio Version** - This repository is for demonstration purposes and showcases the UI/UX and architecture. Core detection algorithms are proprietary and not included in this public version.

A web application that analyzes League of Legends ranked accounts for boosting indicators using advanced pattern detection.

## Features

- **Player Search** - Instant analysis of any League player by Riot ID
- **Live Game Analysis** - Scan all 10 players in an active game simultaneously
- **Global Leaderboard** - Browse most suspicious accounts by region
- **Advanced Detection** - 20+ behavioral vectors analyzed
- **Smart Scoring** - 0-100 boost score with weighted algorithm
- **Beautiful UI** - Modern dark theme with responsive design
- **Cached Results** - 7-day cache for instant re-lookups

## How It Works

BoostBuster analyzes 20+ behavioral vectors and performance metrics. Here are some key indicators:

| Indicator | Description |
|---|---|
| Win Rate Spikes | Sudden win rate improvements (90%+ in recent games) |
| KDA Variance | Dramatic KDA changes or extreme consistency |
| Performance Spikes | 2x improvement in KDA or other metrics |
| Champion Pool Changes | Sudden mastery of new champions |
| Role Swaps | Frequent role changes (3+ games in new role) |
| Duo Patterns | Suspicious duo queue win rates |
| CS/min Improvements | Sudden farming efficiency increases |
| Vision Score Changes | Ward placement pattern shifts |
| Damage Output Shifts | Damage per minute anomalies |
| Play Time Patterns | Gaming schedule changes |
| AI Analysis | Optional: Google Gemini pattern recognition |

*Note: The full detection system uses 20+ vectors. The complete algorithm is proprietary.*

## Requirements

- Python 3.11+
- Riot Games API Key ([Get one here](https://developer.riotgames.com/))
- Optional: Google Gemini API Key for AI detection

### Python Packages
```
Flask==3.0.0
Flask-SQLAlchemy==3.1.1
aiohttp==3.9.0
python-dotenv==1.0.0
google-generativeai==0.3.0  # Optional for AI
```

## Installation

> **Note:** This portfolio version shows the frontend, UI/UX, and system architecture. The boost detection algorithm (`analyze_boosting()` function) returns placeholder data for demonstration purposes.

### 1. Clone the repository
```bash
git clone https://github.com/Lieless-x/boostbuster-web.git
cd boostbuster-web
```

### 2. Install dependencies
```bash
# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install packages
pip install -r requirements.txt
```

### 3. Configure API keys

Create a `config.py` file in the project root:

```python
# Riot API Configuration
RIOT_API_KEY = "RGAPI-your-key-here"

# Flask Configuration
SECRET_KEY = "your-secret-key-here"
DATABASE_URI = "sqlite:///boostbuster.db"
CACHE_DAYS = 7
DEFAULT_GAME_COUNT = 100

# Optional: AI Detection (remove if not using)
GOOGLE_AI_KEY = "your-gemini-key-here"
USE_AI_DETECTION = True
AI_WEIGHT = 0.4
HUMAN_WEIGHT = 0.6
```

**Get a Riot API Key:**
1. Go to [developer.riotgames.com](https://developer.riotgames.com/)
2. Sign in with your League account
3. Generate a Development API Key (24h) or apply for Production Key

**Optional - Get Google Gemini API Key:**
1. Go to [ai.google.dev](https://ai.google.dev/)
2. Get API key for Gemini
3. Add to config.py

### 4. Initialize database
```bash
python
>>> from app import app, db
>>> with app.app_context():
...     db.create_all()
>>> exit()
```

### 5. Run the application
```bash
python app.py
```

The app will be available at `http://localhost:5000`

## Usage

### Search for a Player
1. Go to homepage
2. Enter Riot ID: `Username#TAG` (e.g., `Faker#KR1`)
3. Click "Analyze"
4. View boost score and indicators

### Live Game Analysis
1. Search for a player
2. Click "Live Game" tab
3. If in game, all 10 players are analyzed automatically
4. View boost scores for entire lobby

### Leaderboard
1. Click "Leaderboard" in navigation
2. Switch between regions (Global, EUW, NA, KR, etc.)
3. View top 100 suspicious accounts

## Configuration

### Routing Regions
In `config.py`, the app auto-detects regions but you can configure priority:

- `americas` - NA, BR, LAN, LAS, OCE
- `europe` - EUW, EUNE, TR, RU
- `asia` - KR, JP
- `sea` - SG, TH, TW, VN, PH

### Detection Settings

Adjust thresholds in `app.py` → `analyze_boosting_rules()`:

```python
# Win rate threshold (default: 90%)
if win_rate >= 90:
    scores['winrate'] = 15

# KDA variance threshold (default: 3.5)
if variance > 3.5:
    scores['kda'] = min(20, int(variance * 4))

# Performance spike threshold (default: 2.0x)
if recent_avg_kda > old_avg_kda * 2.0:
    scores['performance'] = 15
```

## Scoring System

The bot uses a weighted scoring system:

**Score Ranges:**
- **0-29**: ✅ Clean - Normal gameplay patterns
- **30-59**: ⚠️ Suspicious - Some unusual indicators  
- **60-100**: 🚨 Likely Boosted - Multiple red flags

Each indicator contributes points based on severity. Total is capped at 100.

## Troubleshooting

### "Player not found"
- Verify the format: `Username#TAG`
- Check account exists and has played ranked games
- Try different routing regions (auto-detected by app)

### "API key invalid"
- Development keys expire every 24 hours
- Generate a new key at [developer.riotgames.com](https://developer.riotgames.com/)
- Apply for production key for permanent access

### Database errors
```bash
# Reset database
rm boostbuster.db
python
>>> from app import app, db
>>> with app.app_context():
...     db.create_all()
>>> exit()
```

### Slow analysis
- Normal for first-time scans (100 games = ~30 seconds)
- Subsequent lookups are instant (cached for 7 days)
- Live game analysis of 10 players takes ~2 minutes

## Project Structure

```
boostbuster-web/
├── app.py                 # Main Flask application
├── ai_detection.py        # AI-powered analysis (optional)
├── config.py             # Configuration (create this)
├── requirements.txt      # Python dependencies
├── templates/
│   ├── base.html        # Base template
│   ├── index.html       # Homepage
│   ├── player.html      # Player profile
│   └── leaderboard.html # Leaderboard
└── static/
    ├── css/
    │   └── style.css    # Styling
    └── js/
        └── boostbuster_complete.js  # JavaScript
```

## API Endpoints

- `GET /` - Homepage
- `GET /player/<name>/<tag>` - Player profile page
- `GET /leaderboard` - Leaderboard page
- `GET /api/player/<name>/<tag>` - Player data API
- `GET /api/live-game/<name>/<tag>` - Live game API
- `GET /api/leaderboard/<region>` - Leaderboard API
- `GET /api/stats/global` - Global statistics API

## Contributing

Contributions welcome! Areas for improvement:
- Additional detection algorithms
- Performance optimizations
- More detailed statistics
- Better caching strategies

## Deployment

For production deployment:

1. Use production WSGI server (Gunicorn, uWSGI)
2. Set up reverse proxy (Nginx)
3. Use PostgreSQL instead of SQLite
4. Enable HTTPS
5. Use environment variables for secrets
6. Set `debug=False` in app.py

Example with Gunicorn:
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## License

This project is provided as-is for educational purposes. Riot Games API usage must comply with their [Terms of Service](https://developer.riotgames.com/terms).

**What's Included in This Repository:**
- ✅ Complete frontend (HTML/CSS/JavaScript)
- ✅ Flask backend architecture and routing
- ✅ Database schema and models
- ✅ UI/UX design and interactions
- ✅ API integration patterns

**Not Included (Proprietary):**
- ❌ Boost detection algorithm implementation
- ❌ AI integration logic
- ❌ Scoring calculation formulas
- ❌ Pattern analysis weights and thresholds

This is a portfolio piece demonstrating full-stack development skills.

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/Lieless-x/boostbuster-web.git
cd boostbuster-web
pip install -r requirements.txt

# 2. Create config.py with your Riot API key
# RIOT_API_KEY = "RGAPI-your-key"

# 3. Initialize database
python -c "from app import app, db; app.app_context().push(); db.create_all()"

# 4. Run
python app.py

# 5. Open browser
# http://localhost:5000
```

---

Made with ❤️ for the League community

# 🌾 AI Crop Recommendation & Smart Farming Assistant

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2.3-black?style=for-the-badge&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/FastAPI-0.135.3-009688?style=for-the-badge&logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python" alt="Python">
  <img src="https://img.shields.io/badge/ML-Accuracy%2092.81%25-brightgreen?style=for-the-badge" alt="ML Accuracy">
  <img src="https://img.shields.io/badge/Gemini-AI%20Chatbot-blue?style=for-the-badge&logo=google" alt="Gemini AI">
</p>

<p align="center">
  <b>An intelligent agricultural assistant that recommends optimal crops based on soil conditions and weather parameters, powered by Machine Learning and AI.</b>
</p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-features">Features</a> •
  <a href="#-model-performance">Model Performance</a> •
  <a href="#-api-documentation">API Docs</a>
</p>


---

## 📖 Table of Contents

- [✨ Key Features](#-key-features)
- [🚀 Quick Start](#-quick-start-3-steps)
- [📁 Project Structure](#-project-structure)
- [🔧 Installation](#-installation)
- [🧠 Training Models](#-training-models)
- [🌐 Usage](#-usage)
- [📚 API Documentation](#-api-documentation)
- [📊 Model Performance](#-model-performance)
- [🎨 Features](#-features)
- [🛠️ Troubleshooting](#-troubleshooting)
- [📋 System Requirements](#-system-requirements)
- [🔮 Future Enhancements](#-future-enhancements)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [🙏 Credits](#-credits)

---

---

## ✨ Key Features

| Feature | Description | Status |
|---------|-------------|--------|
| 🤖 **ML-Powered Predictions** | Random Forest model with 92.81% accuracy | ✅ Active |
| 🎯 **Top 5 Recommendations** | Ranked crop suggestions with confidence scores | ✅ Active |
| 💬 **AI Chatbot** | Gemini-powered farming assistant with fallback responses | ✅ Active |
| 📊 **Visual Analytics** | Interactive charts showing prediction probabilities | ✅ Active |
| 🎨 **Neumorphism UI** | Modern Soft UI design with smooth animations | ✅ Active |
| ⚡ **Single Command Start** | Run frontend + backend with `npm run dev` | ✅ Active |
| 🔄 **Real-time Predictions** | Instant crop recommendations via REST API | ✅ Active |
| 🛡️ **Rate Limiting** | API protection with 10 req/min for chat, 20 req/min for predictions | ✅ Active |

---

## 🚀 Quick Start (3 Steps)

### Step 1: Clone and Setup
```bash
git clone <repository-url>
cd "Crop recommendation system"
```

### Step 2: Install Dependencies
```bash
# Backend setup
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Frontend setup
cd ../frontend
npm install
```

### Step 3: Run the Application
```bash
# From the frontend directory
npm run dev
```

🎉 **That's it!** Your application is now running at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

---

## 📁 Project Structure

```
Crop recommendation system/
├── 📂 backend/                 # FastAPI Backend
│   ├── 📂 app/                # Application code
│   │   ├── 📄 __init__.py
│   │   ├── 📄 main.py         # FastAPI application entry
│   │   ├── 📂 models/         # Data models
│   │   │   ├── 📄 __init__.py
│   │   │   ├── 📄 crop_model.py    # ML model wrapper
│   │   │   └── 📄 schemas.py       # Pydantic schemas
│   │   ├── 📂 routers/        # API endpoints
│   │   │   ├── 📄 __init__.py
│   │   │   ├── 📄 prediction.py    # Crop prediction API
│   │   │   └── 📄 chatbot.py       # Gemini chatbot API
│   │   ├── 📂 services/       # Business logic (optional)
│   │   └── 📂 utils/          # Utility functions (optional)
│   ├── 📂 ml_model/           # Machine Learning files
│   │   ├── 📄 model.pkl       # Trained Random Forest model
│   │   ├── 📄 scaler.pkl      # Feature scaler
│   │   ├── 📄 label_encoder.pkl    # Crop label encoder
│   │   ├── 📄 feature_columns.pkl
│   │   ├── 📄 create_optimized_dataset.py
│   │   └── 📄 train_production_model.py
│   └── 📄 requirements.txt    # Backend dependencies
│
├── 📄 .env                    # API keys (root level)
├── 📄 requirements.txt        # Root dependencies
│
├── 📂 data/                   # Dataset
│   └── 📄 optimized_crop_dataset.csv  # 14,000 samples
│
└── 📂 frontend/               # Next.js Frontend
    ├── 📂 app/                # Next.js App Router
    │   ├── 📄 page.tsx        # Home page
    │   ├── 📄 layout.tsx      # Root layout
    │   ├── 📄 globals.css     # Global styles + Neumorphism
    │   ├── 📂 input/          # Crop input form page
    │   ├── 📂 results/        # Results display page
    │   └── 📂 chatbot/        # AI chatbot page
    ├── 📂 components/         # React components
    ├── 📂 lib/                # Utility functions
    ├── 📂 types/              # TypeScript types
    └── 📄 package.json
```

---

## 🔧 Installation

### Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **npm** or **yarn**

### Backend Setup (Detailed)

If you need to set up the backend separately:

```bash
cd backend

# Create virtual environment (if not exists)
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run backend only
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Backend Dependencies:**
- FastAPI 0.135.3 - Modern web framework
- scikit-learn 1.8.0 - Machine learning
- pandas 3.0.2 - Data manipulation
- numpy 2.4.4 - Numerical computing
- google-genai 1.12.1 - Gemini AI integration

### Environment Configuration

Create a `.env` file in the **project root** directory:

```bash
# In project root directory
touch .env
```

Add your Gemini API key:
```env
GEMINI_API_KEY=your_api_key_here
```

**Get your API key:**
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new project or select existing
3. Generate an API key
4. Copy and paste into `.env` file

**Note:** The chatbot works without an API key using fallback responses, but AI-powered responses require a valid key.

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# The app will use the default configuration
# No additional setup required
```

**Frontend Dependencies:**
- Next.js 16.2.3 - React framework
- React 19.2.4 - UI library
- Chart.js 4.5.1 - Data visualization
- Framer Motion - Animations
- Tailwind CSS 4 - Styling
- shadcn/ui - UI components

---

## 🧠 Training Models

### Using Existing Model
The project includes a pre-trained model with **92.81% accuracy**. No training required!

### Retrain Model (Optional)

```bash
cd backend/ml_model

# Activate virtual environment first
..\venv\Scripts\activate

# Generate new dataset
python create_optimized_dataset.py

# Train production model
python train_production_model.py
```

**Model Details:**
- **Algorithm**: Random Forest Classifier
- **Features**: pH, Nitrogen, Phosphorus, Potassium, Rainfall, Temperature
- **Crops**: 14 types (Rice, Wheat, Maize, Cotton, Sugarcane, Groundnut, Coconut, Banana, Tomato, Onion, Carrot, Brinjal, Ragi, Tur Dal)
- **Dataset**: 14,000 samples (1,000 per crop)
- **Accuracy**: 92.81%

---

## 🌐 Usage

### Web Interface

1. **Home Page** (`/`) - Overview and quick start guide
2. **Input Page** (`/input`) - Enter soil and weather parameters:
   - Nitrogen (N): 0-200 kg/ha
   - Phosphorus (P): 0-150 kg/ha
   - Potassium (K): 0-250 kg/ha
   - pH: 0-14
   - Temperature: 0-50°C
   - Rainfall: 0-3000 mm
3. **Results Page** (`/results`) - View top 5 crop recommendations with:
   - Confidence scores (0-100%)
   - Interactive bar chart
   - Detailed crop information
4. **Chatbot Page** (`/chatbot`) - Ask farming questions to AI assistant

---

## 📚 API Documentation

#### Crop Prediction
```bash
POST /api/predict
Content-Type: application/json

{
  "nitrogen": 120,
  "phosphorus": 42,
  "potassium": 215,
  "ph": 6.0,
  "temperature": 25,
  "rainfall": 2200
}
```

**Response:**
```json
{
  "top_crops": [
    {"crop": "Rice", "confidence": 94.5},
    {"crop": "Sugarcane", "confidence": 3.2},
    {"crop": "Banana", "confidence": 1.8},
    {"crop": "Coconut", "confidence": 0.3},
    {"crop": "Brinjal", "confidence": 0.1}
  ],
  "input_data": {
    "nitrogen": 120,
    "phosphorus": 42,
    "potassium": 215,
    "ph": 6.0,
    "temperature": 25,
    "humidity": 50,
    "rainfall": 2200
  },
  "timestamp": "2024-01-15T10:30:00"
}
```

#### AI Chatbot
```bash
POST /api/chat
Content-Type: application/json

{
  "message": "What is the role of NPK in farming?"
}
```

**Response:**
```json
{
  "response": "NPK (Nitrogen, Phosphorus, Potassium) are essential nutrients...",
  "timestamp": "2024-01-15T10:30:00"
}
```

**Chatbot Features:**
- 🤖 **Gemini AI Integration**: Uses Google's Gemini 2.0 Flash model
- 📝 **Expert Agricultural Prompt**: Practical, field-level advice
- 🔄 **Fallback Responses**: Works even when API quota is exhausted
- 🛡️ **Rate Limiting**: 10 requests per minute per IP
- 🇮🇳 **India-Focused**: Assumes Indian farming context

**Supported Topics:**
- NPK and fertilizer recommendations
- Pest and disease management
- Irrigation scheduling
- Soil health improvement
- Yield optimization

### API Reference Table

| Endpoint | Method | Description | Rate Limit |
|----------|--------|-------------|------------|
| `/api/predict` | POST | Get top 5 crop recommendations | 20 req/min |
| `/api/chat` | POST | AI chatbot for farming queries | 10 req/min |
| `/docs` | GET | Swagger UI API documentation | No limit |
| `/redoc` | GET | ReDoc API documentation | No limit |

### Input Parameters (Prediction)

| Parameter | Type | Range | Description | Example |
|-----------|------|-------|-------------|---------|
| `nitrogen` | float | 0-200 | Nitrogen content in soil (kg/ha) | 120 |
| `phosphorus` | float | 0-150 | Phosphorus content in soil (kg/ha) | 42 |
| `potassium` | float | 0-250 | Potassium content in soil (kg/ha) | 215 |
| `ph` | float | 0-14 | Soil pH level | 6.5 |
| `temperature` | float | 0-50 | Temperature in Celsius | 25 |
| `rainfall` | float | 0-3000 | Annual rainfall in mm | 2200 |

### Supported Crops

The model can predict the following 14 crops:

| # | Crop | Type | Ideal Conditions |
|---|------|------|------------------|
| 1 | Rice | Cereal | High rainfall, clay soil |
| 2 | Wheat | Cereal | Moderate temperature, loamy soil |
| 3 | Maize | Cereal | Warm climate, well-drained soil |
| 4 | Cotton | Fiber | Warm, dry climate |
| 5 | Sugarcane | Cash Crop | High rainfall, tropical climate |
| 6 | Groundnut | Legume | Sandy loam, moderate rainfall |
| 7 | Coconut | Plantation | Coastal, sandy soil |
| 8 | Banana | Fruit | High rainfall, rich soil |
| 9 | Tomato | Vegetable | Moderate climate, well-drained |
| 10 | Onion | Vegetable | Cool season, loamy soil |
| 11 | Carrot | Vegetable | Cool climate, sandy soil |
| 12 | Brinjal | Vegetable | Warm climate, fertile soil |
| 13 | Ragi | Millet | Dry climate, poor soil |
| 14 | Tur Dal | Legume | Warm climate, moderate rainfall |

---

## 📊 Model Performance

### Overall Metrics
| Metric | Score | Description |
|--------|-------|-------------|
| **Accuracy** | 92.81% | Overall prediction accuracy on test set |
| **Macro Avg F1** | 0.93 | Average F1 across all crop classes |
| **Weighted Avg F1** | 0.93 | Weighted by class support |
| **Test Samples** | 2,100 | 15% of 14,000 total samples |

### Crop-Specific Performance
| Crop | Precision | Recall | F1-Score | Accuracy | Status |
|------|-----------|--------|----------|----------|--------|
| Banana | 1.00 | 1.00 | 1.00 | 100% | ✅ Perfect |
| Coconut | 1.00 | 1.00 | 1.00 | 100% | ✅ Perfect |
| Ragi | 0.99 | 1.00 | 0.99 | 100% | ✅ Perfect |
| Rice | 1.00 | 1.00 | 1.00 | 100% | ✅ Perfect |
| Sugarcane | 1.00 | 1.00 | 1.00 | 100% | ✅ Perfect |
| Wheat | 0.95 | 0.97 | 0.96 | 97.33% | ✅ Excellent |
| Cotton | 1.00 | 0.96 | 0.98 | 96.00% | ✅ Excellent |
| Maize | 0.98 | 0.95 | 0.97 | 95.33% | ✅ Excellent |
| Tomato | 0.87 | 0.95 | 0.90 | 94.67% | ✅ Excellent |
| Brinjal | 0.93 | 0.91 | 0.92 | 90.67% | ✅ Good |
| Carrot | 0.86 | 0.85 | 0.86 | 85.33% | ✅ Good |
| Groundnut | 0.78 | 0.83 | 0.80 | 82.67% | ✅ Good |
| Onion | 0.82 | 0.81 | 0.82 | 81.33% | ✅ Good |
| Tur Dal | 0.83 | 0.76 | 0.79 | 76.00% | ⚠️ Moderate |

### Feature Importance (Model Insights)
| Feature | Importance | Impact |
|---------|------------|--------|
| **Nitrogen** | 24.36% | Most critical for crop selection |
| **Rainfall** | 20.58% | Water availability crucial |
| **Potassium** | 16.05% | Key for plant health |
| **pH** | 15.21% | Soil chemistry indicator |
| **Phosphorus** | 12.40% | Root development |
| **Temperature** | 11.40% | Climate suitability |

### Model Architecture
- **Algorithm**: Random Forest Classifier
- **Ensemble Size**: 200 estimators
- **Max Depth**: 20
- **Features**: 6 (N, P, K, pH, Temperature, Rainfall)
- **Classes**: 14 crops
- **Training Samples**: 11,900 (85% of dataset)
- **Test Samples**: 2,100 (15% of dataset)

---

## 🎨 Features

### 🎯 Core Features
- ✅ **Smart Crop Prediction** - ML-powered recommendations
- ✅ **Top 5 Results** - Ranked by confidence
- ✅ **Visual Charts** - Interactive probability bars
- ✅ **AI Chatbot** - Gemini-powered farming assistant
- ✅ **Responsive Design** - Works on all devices
- ✅ **Neumorphism UI** - Modern, soft aesthetics

### 🚀 Advanced Features
- ✅ **Real-time Predictions** - <100ms response time
- ✅ **Confidence Scoring** - Probability-based rankings
- ✅ **Error Handling** - Graceful failure management
- ✅ **CORS Enabled** - Cross-origin support
- ✅ **API Documentation** - Auto-generated Swagger docs

### 🎭 UI/UX Features
- ✅ **Smooth Animations** - Framer Motion transitions
- ✅ **Loading States** - Progress indicators
- ✅ **Error Messages** - User-friendly alerts
- ✅ **Mobile Responsive** - Adaptive layouts
- ✅ **Dark/Light Theme** - Neumorphic design

---

## 🛠️ Troubleshooting

### Common Issues

#### Backend won't start
```bash
# Check if virtual environment is activated
.\venv\Scripts\activate

# Verify dependencies
pip list | findstr fastapi

# Check port availability
# Default port is 8000
```

#### Frontend won't compile
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Check Node.js version
node --version  # Should be 18+
```

#### Model not found error
```bash
# Ensure model files exist
cd backend/ml_model
dir *.pkl

# If missing, retrain model
# From backend/ml_model directory:
..\venv\Scripts\python train_production_model.py
```

#### Chatbot not responding
```bash
# Check GEMINI_API_KEY in root/.env
cat .env

# Verify API key is valid
# Get key from: https://aistudio.google.com/app/apikey

# Check if fallback responses are working
# If API quota exceeded, chatbot will use fallback responses
```

**Note:** The chatbot uses fallback responses when:
- API quota is exhausted (429 error)
- API key is invalid or missing
- Network connectivity issues

Fallback responses provide practical agricultural advice even without AI.

### Debug Mode
```bash
# Backend debug
uvicorn app.main:app --reload --log-level debug

# Frontend debug
npm run dev -- --debug
```

---

## 📋 System Requirements

### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.15+, Linux
- **RAM**: 4 GB
- **Storage**: 500 MB
- **Python**: 3.10+
- **Node.js**: 18+

### Recommended Requirements
- **OS**: Windows 11, macOS 13+, Ubuntu 22.04
- **RAM**: 8 GB
- **Storage**: 1 GB
- **Python**: 3.11+
- **Node.js**: 20+

### Browser Support
- Chrome 90+
- Firefox 90+
- Safari 15+
- Edge 90+

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow PEP 8 for Python code
- Use TypeScript for frontend
- Write meaningful commit messages
- Add tests for new features
- Update documentation

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Credits

- **Machine Learning**: scikit-learn, XGBoost
- **Backend**: FastAPI, Uvicorn
- **Frontend**: Next.js, React, Tailwind CSS
- **AI**: Google Gemini API
- **Charts**: Chart.js
- **Icons**: Lucide React

---

## 🔮 Future Enhancements

### Planned Features
- [ ] **Multi-language Support** - Hindi, Tamil, Telugu, Kannada regional language support
- [ ] **Weather API Integration** - Real-time weather data for better predictions
- [ ] **Soil Sensor Integration** - IoT device connectivity for automated readings
- [ ] **Mobile App** - React Native application for farmers
- [ ] **Yield Prediction** - Estimate crop yield based on inputs
- [ ] **Disease Detection** - Image-based plant disease identification using CNN
- [ ] **Fertilizer Calculator** - Precise fertilizer recommendations with cost estimation
- [ ] **Market Prices** - Real-time crop market rates integration

### Technical Improvements
- [ ] **Redis Integration** - For distributed rate limiting
- [ ] **Docker Support** - Containerized deployment
- [ ] **CI/CD Pipeline** - Automated testing and deployment
- [ ] **Monitoring** - Application performance monitoring with Prometheus/Grafana

---

## ✅ Success Indicators

Your setup is successful if:
- ✅ Backend starts without errors on port 8000
- ✅ Frontend compiles and runs on port 3000
- ✅ API docs accessible at `/docs`
- ✅ Crop prediction returns 5 recommendations
- ✅ Chatbot responds to farming queries
- ✅ Charts display prediction probabilities

---

## 🎉 Ready to Start?

```bash
# Quick start command
cd frontend && npm run dev
```

**Happy Farming! 🌾🚜**

---

<p align="center">
  <b>Built with ❤️ for farmers worldwide</b>
</p>

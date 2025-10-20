# AI-Powered SaaS Platform

A modern, scalable AI-powered SaaS platform built with cutting-edge technologies.

## 🚀 Tech Stack

- **Backend**: FastAPI, Python 3.11+, JWT Authentication
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Zustand
- **AI Services**: OpenAI GPT Integration (with mock fallback)
- **Infrastructure**: Docker, Docker Compose
- **Database**: SQLite (development), PostgreSQL (production)

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based auth with registration/login
- 🤖 **AI Content Generation** - OpenAI GPT integration with fallback
- 🎨 **Modern UI** - Beautiful, responsive interface with Tailwind CSS
- 📱 **Mobile Responsive** - Works perfectly on all devices
- 🔄 **Real-time Updates** - Live feedback and notifications
- 🛡️ **Security First** - CORS protection, input validation, secure headers

## 🏃‍♂️ Quick Start

### Option 1: One-Click Startup (Recommended)
```bash
# Simply run the startup script
start-platform.bat
```

### Option 2: Manual Setup
```bash
# 1. Install backend dependencies
cd backend
pip install -r requirements-minimal.txt

# 2. Install frontend dependencies  
cd ../frontend
npm install

# 3. Start backend (in one terminal)
cd ../backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# 4. Start frontend (in another terminal)
cd ../frontend
npm run dev
```

## 🌐 Access Points

- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Interactive API**: http://localhost:8000/redoc

## 🔑 Environment Setup

1. Copy `.env.example` to `.env`
2. Add your API keys:
```env
# Optional: Add your OpenAI API key for real AI responses
OPENAI_API_KEY=sk-your-openai-api-key-here

# JWT Secret (change in production)
SECRET_KEY=your-super-secret-jwt-key
```

## 🎯 Usage

1. **Register/Login**: Create an account or sign in
2. **Generate Content**: Use the AI content generator with various models
3. **Copy Results**: Easily copy generated content to clipboard
4. **Profile Management**: View your profile and usage stats

## 🐳 Docker Deployment

```bash
# Start with Docker Compose
docker-compose up --build

# Stop services
docker-compose down
```

## 📁 Project Structure

```
AI-Powered-SaaS-Platform/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── auth/           # Authentication
│   │   ├── core/           # Core functionality
│   │   └── models/         # Data models
│   └── requirements.txt
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # App router pages
│   │   ├── components/    # React components
│   │   └── lib/           # Utilities & API
│   └── package.json
├── infrastructure/         # Docker & deployment
└── scripts/               # Utility scripts
```

## 🔧 Development

### Backend Development
- FastAPI with automatic OpenAPI docs
- Hot reload enabled
- Mock authentication for easy testing
- Structured error handling

### Frontend Development  
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Zustand for state management
- Hot toast notifications

## 🚀 Deployment

### Production Deployment
1. Set environment variables
2. Build Docker images: `docker-compose build`
3. Deploy with: `docker-compose up -d`

### AWS Deployment
```bash
# Deploy to AWS (requires AWS CLI setup)
./scripts/deploy.sh
```

## 🛡️ Security Features

- JWT token authentication
- CORS protection
- Input validation
- Secure password hashing
- Rate limiting ready
- Environment variable protection

## 📊 Monitoring

- Health check endpoints
- Prometheus metrics ready
- Structured logging
- Error tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

- Check the API documentation at `/docs`
- Review the console logs for debugging
- Ensure all dependencies are installed
- Verify environment variables are set

---

**Built with ❤️ using modern web technologies**
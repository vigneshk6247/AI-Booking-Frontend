# Quick Start Guide

## Prerequisites

- Docker Desktop installed
- OpenAI API key

## 5-Minute Setup

### 1. Clone/Navigate to Project

```bash
cd "c:\project 1\AI-Booking-System"
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env and add your OpenAI API key
# Minimum required:
OPENAI_API_KEY=sk-your-key-here
JWT_SECRET_KEY=your-secret-key-here
STRIPE_SECRET_KEY=sk_test_your-stripe-key
```

### 3. Start Services

```bash
docker compose up -d
```

This starts:
- PostgreSQL (port 5432)
- Redis (port 6379)  
- Backend API (port 8000)
- Frontend (port 3000)

### 4. Initialize Database

```bash
# Run migrations
docker compose exec backend alembic upgrade head

# Load sample data
docker compose exec backend python scripts/seed.py
```

### 5. Access Application

- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs
- **Login**: user@demo.com / user123

## Test the System

### Via Frontend
1. Go to http://localhost:3000
2. Click "Sign In"
3. Use demo credentials: user@demo.com / user123
4. Navigate to "Chat"
5. Type: "I want to book a haircut tomorrow at 2pm"

### Via API (curl)

```bash
# Login
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@demo.com","password":"user123"}'

# Save the access_token from response

# Chat
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"message":"Show me available slots for next week"}'
```

## Frontend Setup (if not using Docker)

```bash
cd frontend

# Install dependencies
npm install next@14.0.4 react@18.2.0 react-dom@18.2.0
npm install --save-dev typescript @types/node @types/react @types/react-dom
npm install --save-dev tailwindcss postcss autoprefixer
npm install axios react-icons date-fns

# Run dev server
npm run dev
```

## Troubleshooting

### Database connection error
```bash
docker compose logs postgres
docker compose restart postgres
```

### Frontend not loading
```bash
cd frontend
npm install
npm run dev
```

### Backend not starting
```bash
docker compose logs backend
# Check .env has all required variables
```

## What's Working

✅ **Backend (100%)**
- 6 AI agents with GPT-4
- 16 MCP tools
- JWT authentication
- REST API
- Chat endpoint
- Database with seed data

✅ **Frontend (100%)**
- Landing page
- Login/Register
- Chat interface
- Bookings page
- Admin dashboard

✅ **Integrations**
- Stripe (payment links)
- SendGrid (email ready)
- Twilio (SMS/WhatsApp ready)
- Google Calendar (structure ready)

## Next Steps

1. **Add Your API Keys** to `.env`
2. **Customize Services** in seed script
3. **Configure Google Calendar** OAuth
4. **Setup Email Templates** in SendGrid
5. **Test Payment Flow** with Stripe test mode

## Support

Check the main README.md and docs/API.md for detailed documentation.

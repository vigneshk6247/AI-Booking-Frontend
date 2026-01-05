# AI Booking System

Production-ready AI-powered conversational booking system with multi-agent architecture using Model Context Protocol (MCP).

## Features

- **Multi-Agent AI Architecture**: 6 specialized agents (Orchestrator, Booking, Availability, Payment, Notification, Policy)
- **Natural Language Booking**: Book appointments via chat using plain English
- **Real-time Availability**: Google Calendar integration with conflict prevention
- **Payment Processing**: Stripe integration with automatic refunds
- **Multi-Channel Notifications**: Email (SendGrid), SMS & WhatsApp (Twilio)
- **Multi-Tenancy**: Isolated data per organization
- **Admin Dashboard**: Manage working hours, blackout dates, and policies
- **RESTful API**: Complete REST endpoints + conversational interface

## Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL 15
- **Cache**: Redis 7 
- **AI/LLM**: OpenAI GPT-4
- **Payments**: Stripe
- **Calendar**: Google Calendar API
- **Notifications**: SendGrid (Email), Twilio (SMS/WhatsApp)
- **Authentication**: JWT

### Frontend
- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

## Project Structure

```
AI-Booking-System/
├── backend/
│   ├── app/
│   │   ├── agents/          # AI agents
│   │   │   ├── orchestrator.py
│   │   │   ├── booking.py
│   │   │   ├── availability.py
│   │   │   ├── payment.py
│   │   │   ├── notification.py
│   │   │   └── policy.py
│   │   ├── mcp/             # MCP tools layer
│   │   │   ├── schemas.py
│   │   │   └── tools/
│   │   │       ├── availability.py
│   │   │       ├── booking.py
│   │   │       ├── payment.py
│   │   │       ├── notification.py
│   │   │       └── admin.py
│   │   ├── models/          # Database models
│   │   ├── routers/         # API endpoints
│   │   ├── auth.py          # JWT authentication
│   │   ├── config.py        # Settings
│   │   ├── database.py      # DB connection
│   │   └── main.py          # FastAPI app
│   ├── alembic/             # Database migrations
│   ├── scripts/
│   │   └── seed.py          # Sample data
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── styles/
│   ├── Dockerfile
│   └── (package.json - create manually)
├── docker-compose.yml
├── .env.example
└── README.md
```

## Quick Start

### Prerequisites

- Docker & Docker Compose
- OpenAI API key
- Stripe API keys (test mode)
- SendGrid API key (optional for email)
- Twilio account (optional for SMS/WhatsApp)
- Google Calendar API credentials (optional)

### 1. Clone and Setup Environment

```bash
cd "c:\project 1\AI-Booking-System"
cp .env.example .env
```

### 2. Configure Environment Variables

Edit `.env` and add your API keys:

```env
# Required
OPENAI_API_KEY=sk-your-openai-key-here
STRIPE_SECRET_KEY=sk_test_your-stripe-key-here
JWT_SECRET_KEY=your-super-secret-key-here

# Optional (for full functionality)
SENDGRID_API_KEY=SG.your-sendgrid-key-here
TWILIO_ACCOUNT_SID=your-twilio-sid-here
TWILIO_AUTH_TOKEN=your-twilio-token-here
```

### 3. Start Services

```bash
docker compose up -d
```

This starts:
- PostgreSQL (port 5432)
- Redis (port 6379)
- FastAPI Backend (port 8000)
- Next.js Frontend (port 3000)
- PgAdmin (port 5050)

### 4. Initialize Database

```bash
# Run migrations
docker compose exec backend alembic upgrade head

# Seed sample data
docker compose exec backend python scripts/seed.py
```

### 5. Access Application

- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs
- **PgAdmin**: http://localhost:5050

### Sample Credentials

After running seed script:

- **Admin**: admin@demo.com / admin123
- **User**: user@demo.com / user123

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login

### Chat (Conversational AI)
- `POST /chat` - Send message to AI agent
- `GET /chat/history` - Get conversation history
- `DELETE /chat/history` - Clear conversation

### Bookings
- `GET /bookings` - List user bookings
- `GET /bookings/{id}` - Get booking details
- `DELETE /bookings/{id}` - Cancel booking

### Services
- `GET /services` - List available services

### Admin (Admin only)
- `GET /admin/bookings` - All bookings
- `POST /admin/working-hours` - Set working hours
- `POST /admin/blackout-dates` - Add blackout dates

### Health
- `GET /health` - Health check

## Usage Examples

### Book Appointment via Chat

```bash
curl -X POST http://localhost:8000/chat \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "I want to book a haircut tomorrow at 2pm"}'
```

### Check Availability

```bash
curl -X POST http://localhost:8000/chat \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "What times are available next week?"}'
```

### Admin: Set Working Hours

```bash
curl -X POST http://localhost:8000/admin/working-hours \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "weekday": 0,
    "start_time": "09:00",
    "end_time": "17:00"
  }'
```

## Conversational Flows

### 1. Create Booking Flow

1. User: "I want to book a haircut"
2. Orchestrator → Booking Agent
3. Agent asks for date/time
4. User provides details
5. Availability Agent checks calendar
6. Payment Agent generates link (if required)
7. Booking confirmed
8. Notification Agent sends confirmation

### 2. Reschedule Flow

1. User: "Can I move my appointment to Friday?"
2. Orchestrator → Booking Agent
3. Agent identifies existing booking
4. Availability Agent checks new slot
5. Booking updated
6. Notification sent

### 3. Admin Time Blocking

1. Admin: "Block Friday 3-5pm for maintenance"
2. Orchestrator → Policy Agent
3. Validates admin role
4. Creates blackout date
5. Calendar updated

## MCP Tools

All external system access goes through MCP tools:

**Availability Tools**
- `check_availability` - Check if time slot is free
- `get_available_slots` - Get list of available times
- `block_time` - Block time slots (admin)

**Booking Tools**
- `create_booking` - Create new booking
- `confirm_booking` - Confirm after payment
- `cancel_booking` - Cancel with refund
- `reschedule_booking` - Change date/time

**Payment Tools**
- `create_payment_link` - Generate Stripe link
- `verify_payment` - Check payment status
- `refund_payment` - Process refund

**Notification Tools**
- `send_email` - Send email via SendGrid
- `send_whatsapp` - Send WhatsApp via Twilio
- `send_sms` - Send SMS via Twilio

**Admin Tools**
- `set_working_hours` - Configure business hours
- `add_blackout_dates` - Block dates
- `update_booking_policy` - Update policies

## Database Schema

### Core Tables
- `tenants` - Multi-tenant organizations
- `users` - User accounts
- `services` - Bookable services
- `bookings` - Appointments
- `payments` - Payment records
- `agent_sessions` - Conversation state
- `working_hours` - Business hours
- `blackout_dates` - Unavailable dates
- `booking_policies` - Cancellation rules
- `notifications` - Notification log

## Development

### Run Backend Locally

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Run Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

### Run Database Migrations

```bash
# Create new migration
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1
```

### Run Tests

```bash
cd backend
pytest tests/ -v
```

## Production Deployment

### Environment Variables

Ensure these are set in production:

- `ENVIRONMENT=production`
- `APP_DEBUG=false`
- Strong `JWT_SECRET_KEY`
- Production database URL
- Production Stripe keys
- Verified SendGrid sender email

### Security Notes

1. Use HTTPS in production
2. Set proper CORS origins
3. Enable rate limiting
4. Use strong JWT secrets
5. Regular security updates

### Scaling

- Add more backend instances behind load balancer
- Use managed PostgreSQL (AWS RDS, Google Cloud SQL)
- Use managed Redis (AWS ElastiCache, Redis Cloud)
- Deploy frontend to Vercel/Netlify
- Use CDN for static assets

## Troubleshooting

### Database Connection Error

```bash
# Check PostgreSQL is running
docker compose ps

# View logs
docker compose logs postgres
```

### OpenAI API Errors

- Verify API key is correct
- Check billing/usage limits
- Ensure model name is valid

### Stripe Webhook Issues

- Use Stripe CLI for local testing
- Verify webhook secret
- Check webhook endpoint accessibility

## License

MIT License - See LICENSE file

## Support

For issues and questions:
- GitHub Issues: [repository]/issues
- Documentation: http://localhost:8000/docs
- Email: support@example.com

---

Built with ❤️ using FastAPI, Next.js, and OpenAI

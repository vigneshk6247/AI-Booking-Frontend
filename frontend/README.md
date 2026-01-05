# AI Booking System Frontend

Next.js 14 frontend with TypeScript and Tailwind CSS.

## Setup

### 1. Install Dependencies

```bash
cd frontend
npm install next@14.0.4 react@18.2.0 react-dom@18.2.0
npm install --save-dev typescript @types/node @types/react @types/react-dom
npm install --save-dev tailwindcss postcss autoprefixer
npm install axios react-icons date-fns
```

### 2. Configure Environment

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run Development Server

```bash
npm run dev
```

Access at: http://localhost:3000

## Pages

- `/` - Landing page with features
- `/login` - User login
- `/register` - User registration
- `/chat` - AI chat interface for booking
- `/bookings` - View and manage bookings
- `/admin` - Admin dashboard (admin only)

## Features

### Chat Interface
- Real-time messaging with AI agent
- Conversation history
- Auto-scroll to latest message
- Loading indicators
- Natural language booking

### Booking Management
- List all user bookings
- Status indicators (confirmed, pending, cancelled)
- Cancel bookings
- Reschedule via chat

### Admin Dashboard
- View all bookings (all users)
- Set working hours by day
- Add blackout dates
- Tabbed interface

## Authentication

JWT token stored in `localStorage`:
- `access_token` - Bearer token for API requests
- `user` - User data (id, email, role)

Auto-redirect to `/login` on 401 errors.

## API Integration

All API calls go through `fetch` with:
- Authorization header
- JSON content type
- Error handling
- Auto-logout on auth failure

## Components Structure

```
src/
├── pages/
│   ├── _app.tsx          # App wrapper
│   ├── _document.tsx     # HTML document
│   ├── index.tsx         # Landing page
│   ├── login.tsx         # Login page
│   ├── register.tsx      # Registration
│   ├── chat.tsx          # Chat interface
│   ├── bookings.tsx      # Bookings list
│   └── admin.tsx         # Admin dashboard
└── styles/
    └── globals.css       # Global styles
```

## Styling

Tailwind CSS with custom configuration:
- Primary blue color palette
- Custom scrollbar
- Responsive design
- Dark mode support

## Development

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start
```

## Deployment

### Vercel (Recommended)
```bash
vercel --prod
```

### Docker
Already configured in `Dockerfile` and `docker-compose.yml`

## Demo Credentials

After running seed script:
- **User**: user@demo.com / user123
- **Admin**: admin@demo.com / admin123

# AI Booking System - API Documentation

Complete API reference for the AI Booking System.

## Base URL

```
Development: http://localhost:8000
Production: https://your-domain.com/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require JWT authentication.

### Headers

```
Authorization: Bearer <access_token>
Content-Type: application/json
```

### Get Access Token

**POST** `/auth/register` or `/auth/login`

Returns:
```json
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer",
  "user_id": 1,
  "email": "user@example.com",
  "role": "user"
}
```

---

## Endpoints

### Authentication

#### Register User

**POST** `/auth/register`

Request:
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "full_name": "John Doe",
  "tenant_slug": "demo"
}
```

Response: `201 Created`
```json
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "user_id": 1,
  "email": "user@example.com",
  "role": "user"
}
```

#### Login

**POST** `/auth/login`

Request:
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

Response: `200 OK` - Same as register

---

### Chat (Conversational AI)

#### Send Message

**POST** `/chat`

Request:
```json
{
  "message": "I want to book a haircut tomorrow at 2pm"
}
```

Response: `200 OK`
```json
{
  "message": "Great! I can help you book a haircut for tomorrow at 2:00 PM. Let me check availability...",
  "intent": "CREATE_BOOKING",
  "agent": "booking_agent",
  "booking_id": null,
  "requires_action": false,
  "action_type": null,
  "data": {
    "extracted_data": {
      "service": "haircut",
      "date": "2026-01-04",
      "time": "14:00"
    }
  }
}
```

#### Get Chat History

**GET** `/chat/history`

Response: `200 OK`
```json
{
  "history": [
    {
      "role": "user",
      "content": "I want to book a haircut"
    },
    {
      "role": "assistant",
      "content": "I can help with that! What date works for you?"
    }
  ]
}
```

#### Clear Chat History

**DELETE** `/chat/history`

Response: `200 OK`
```json
{
  "message": "Chat history cleared"
}
```

---

### Bookings

#### List My Bookings

**GET** `/bookings`

Response: `200 OK`
```json
[
  {
    "id": 1,
    "service_id": 1,
    "service_name": "Haircut",
    "booking_date": "2026-01-04",
    "start_time": "14:00",
    "end_time": "15:00",
    "status": "confirmed",
    "user_notes": "Please use scissors"
  }
]
```

#### Get Booking Details

**GET** `/bookings/{booking_id}`

Response: `200 OK` - Same schema as list

#### Cancel Booking

**DELETE** `/bookings/{booking_id}`

Response: `200 OK`
```json
{
  "success": true,
  "user_message": "Booking cancelled successfully",
  "refund_initiated": true,
  "refund_amount": 50.00
}
```

---

### Services

#### List Services

**GET** `/services`

Response: `200 OK`
```json
[
  {
    "id": 1,
    "name": "Haircut",
    "description": "Professional haircut service",
    "duration_minutes": 60,
    "price": 50.00,
    "currency": "USD",
    "requires_payment": true
  }
]
```

---

### Admin (Requires Admin Role)

#### Get All Bookings

**GET** `/admin/bookings`

Response: `200 OK`
```json
[
  {
    "id": 1,
    "user_email": "user@example.com",
    "service_name": "Haircut",
    "booking_date": "2026-01-04",
    "start_time": "14:00",
    "status": "confirmed"
  }
]
```

#### Set Working Hours

**POST** `/admin/working-hours`

Request:
```json
{
  "service_id": 1,
  "weekday": 0,
  "start_time": "09:00",
  "end_time": "17:00"
}
```

Response: `200 OK`
```json
{
  "success": true,
  "working_hours_id": 1,
  "user_message": "Working hours set for Monday: 09:00 - 17:00"
}
```

#### Add Blackout Dates

**POST** `/admin/blackout-dates`

Request:
```json
{
  "start_date": "2026-12-24",
  "end_date": "2026-12-26",
  "reason": "Christmas Holiday"
}
```

Response: `200 OK`
```json
{
  "success": true,
  "blackout_id": 1,
  "user_message": "Blackout dates added: 2026-12-24 to 2026-12-26"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "detail": "Could not validate credentials"
}
```

### 403 Forbidden
```json
{
  "detail": "Admin access required"
}
```

### 404 Not Found
```json
{
  "detail": "Booking not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Error processing message: ..."
}
```

---

## Rate Limiting

- 60 requests per minute per user
- 1000 requests per hour per user

Exceeded limits return `429 Too Many Requests`.

---

## Webhooks (Stripe)

### Payment Success

Stripe will POST to: `/webhooks/stripe`

```json
{
  "type": "payment_intent.succeeded",
  "data": {
    "object": {
      "id": "pi_...",
      "metadata": {
        "booking_id": "1"
      }
    }
  }
}
```

---

## Example Workflows

### Complete Booking Flow

1. **Login**
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@demo.com","password":"user123"}'
```

2. **Chat to Book**
```bash
curl -X POST http://localhost:8000/chat \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"Book haircut tomorrow 2pm"}'
```

3. **Check Bookings**
```bash
curl http://localhost:8000/bookings \
  -H "Authorization: Bearer TOKEN"
```

4. **Cancel**
```bash
curl -X DELETE http://localhost:8000/bookings/1 \
  -H "Authorization: Bearer TOKEN"
```

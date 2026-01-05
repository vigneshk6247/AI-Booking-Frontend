# Using xAI Grok Instead of OpenAI

The AI Booking System has been configured to use **xAI's Grok** instead of OpenAI GPT-4.

## Configuration Changes

### 1. Environment Variables

Update your `.env` file:

```bash
# Grok API Configuration
XAI_API_KEY=xai-your-api-key-here
XAI_BASE_URL=https://api.x.ai/v1
XAI_MODEL=grok-beta
XAI_TEMPERATURE=0.7
XAI_MAX_TOKENS=2000
```

### 2. Get Grok API Key

1. Visit https://x.ai
2. Sign up for API access
3. Generate an API key
4. Add it to your `.env` file

### 3. Updated Components

All AI agents now use Grok:
- **Orchestrator Agent** - Intent detection and routing
- **Booking Agent** - Natural language booking extraction
- **Availability Agent** - Smart slot suggestions

### 4. API Compatibility

Grok uses an OpenAI-compatible API, so the code uses the same `AsyncOpenAI` client with:
- Custom `base_url`: `https://api.x.ai/v1`
- Custom `api_key`: Your Grok API key
- Model: `grok-beta`

### 5. Switching Back to OpenAI (Optional)

To switch back, update `config.py`:

```python
# Change from:
XAI_API_KEY: str
XAI_BASE_URL: str = "https://api.x.ai/v1"
XAI_MODEL: str = "grok-beta"

# Back to:
OPENAI_API_KEY: str
OPENAI_MODEL: str = "gpt-4-turbo-preview"
```

And update all agent files to use `settings.OPENAI_API_KEY` and `settings.OPENAI_MODEL`.

## Benefits of Grok

- Fast inference
- Competitive pricing
- Good at conversational AI
- OpenAI-compatible API (easy migration)

## Testing

After updating your `.env` with Grok API key:

```bash
# Restart backend
docker compose restart backend

# Test via chat
curl -X POST http://localhost:8000/chat \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"Book a haircut tomorrow"}'
```

The system will now use Grok for all AI agent operations!

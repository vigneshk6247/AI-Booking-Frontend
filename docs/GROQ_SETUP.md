# Using Groq API for Ultra-Fast Inference

The AI Booking System now uses **Groq** for ultra-fast LLM inference with models like Llama and Mixtral.

## Why Groq?

- ⚡ **Ultra-Fast**: 10x+ faster than traditional inference
- 💰 **Cost-Effective**: Competitive pricing
- 🔄 **OpenAI-Compatible**: Easy integration
- 🚀 **Great Models**: Llama 3.1, Mixtral, and more

## Setup

### 1. Get Groq API Key

1. Visit https://console.groq.com
2. Sign up for free account
3. Navigate to API Keys
4. Create new API key
5. Copy the key (starts with `gsk_`)

### 2. Configure Environment

Update your `.env` file:

```bash
# Groq Configuration
GROQ_API_KEY=gsk_your_api_key_here
GROQ_BASE_URL=https://api.groq.com/openai/v1
GROQ_MODEL=llama-3.1-70b-versatile
GROQ_TEMPERATURE=0.7
GROQ_MAX_TOKENS=2000
```

### 3. Restart Backend

```bash
docker compose restart backend
```

## Available Models

Choose the best model for your needs by changing `GROQ_MODEL`:

| Model | Best For | Speed | Context |
|-------|----------|-------|---------|
| `llama-3.1-70b-versatile` | General chat, reasoning | Fast | 8K |
| `llama-3.1-8b-instant` | Ultra-fast responses | Fastest | 8K |
| `mixtral-8x7b-32768` | Long context | Fast | 32K |
| `llama-3.2-90b-text-preview` | Latest model | Fast | 8K |

## What Changed

### Configuration (`config.py`)
```python
# Now uses Groq
GROQ_API_KEY: str
GROQ_BASE_URL: str = "https://api.groq.com/openai/v1"
GROQ_MODEL: str = "llama-3.1-70b-versatile"
```

### All AI Agents
- Orchestrator Agent
- Booking Agent
- Availability Agent

All now use:
```python
client = AsyncOpenAI(
    api_key=settings.GROQ_API_KEY,
    base_url=settings.GROQ_BASE_URL
)
```

## Benefits for Booking System

1. **Faster Responses**: Users get instant AI replies
2. **Lower Latency**: Better user experience in chat
3. **Cost Savings**: More affordable at scale
4. **Same Quality**: Llama 3.1 70B performs excellently

## Testing

```bash
# Test via API
curl -X POST http://localhost:8000/chat \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"Book a haircut tomorrow at 2pm"}'

# You should see ultra-fast responses!
```

## Switching Models

To try different models, just update `.env`:

```bash
# For maximum speed
GROQ_MODEL=llama-3.1-8b-instant

# For long conversations
GROQ_MODEL=mixtral-8x7b-32768

# Recommended default
GROQ_MODEL=llama-3.1-70b-versatile
```

## Switching Back to Other LLMs

### Back to OpenAI
Update `config.py`:
```python
OPENAI_API_KEY: str
OPENAI_MODEL: str = "gpt-4-turbo-preview"
```

Update agents:
```python
client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
```

### Try Grok (xAI)
```python
XAI_API_KEY: str
XAI_BASE_URL: str = "https://api.x.ai/v1"
XAI_MODEL: str = "grok-beta"
```

## Pricing Comparison

| Provider | Model | Price/1M Tokens |
|----------|-------|-----------------|
| Groq | Llama 3.1 70B | ~$0.59 |
| OpenAI | GPT-4 Turbo | ~$10.00 |
| xAI | Grok Beta | ~$5.00 |

**Groq is ~17x cheaper than GPT-4!**

## Performance

Typical response times:
- **Groq (Llama 3.1 70B)**: 100-300ms
- **OpenAI (GPT-4)**: 1000-3000ms
- **Grok**: 500-1500ms

**Groq is 5-10x faster!**

## Troubleshooting

### "Invalid API Key"
- Check key starts with `gsk_`
- Verify it's active in Groq console
- Make sure `.env` is loaded

### "Model not found"
- Check model name spelling
- Verify model is available in your region
- Try `llama-3.1-70b-versatile` (most widely available)

### "Rate limit exceeded"
- Groq free tier: 30 requests/min
- Upgrade for higher limits
- Add retry logic

## Resources

- Groq Console: https://console.groq.com
- API Docs: https://console.groq.com/docs
- Model Comparison: https://groq.com/models

---

**Result**: Your AI booking system now runs on ultra-fast Groq inference! 🚀

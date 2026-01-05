$token = "PASTE_YOUR_TOKEN_HERE"

$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

$body = @{
    message = "Hello, can you help me book a haircut?"
} | ConvertTo-Json

try {
    Write-Host "🤖 Testing AI Chat..." -ForegroundColor Cyan
    $response = Invoke-RestMethod -Uri "http://localhost:8000/chat/" -Method POST -Headers $headers - Body $body
    Write-Host "✅ Chat Response:" -ForegroundColor Green
    Write-Host $response.response -ForegroundColor White
} catch {
    Write-Host "❌ Error:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

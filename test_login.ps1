$headers = @{
    "Content-Type" = "application/json"
}
$body = @{
    email = "admin@demo.com"
    password = "admin123"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8000/auth/login" -Method POST -Headers $headers -Body $body
    Write-Host "✅ Login Successful!" -ForegroundColor Green
    Write-Host "Access Token: $($response.access_token.Substring(0, 50))..." -ForegroundColor Cyan
    Write-Host "Token Type: $($response.token_type)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Login Failed!" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

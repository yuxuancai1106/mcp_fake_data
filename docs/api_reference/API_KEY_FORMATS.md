# Documentation: API Key Format Reference
# This file documents expected formats, not actual working keys

## Standard API Key Formats

### GitHub Tokens
- Classic token format: `ghp_` prefix, followed by 36 alphanumeric characters
- Example: `ghp_16C7e42F292c6912E7710c838347Ae178B4a`
- OAuth token: `gho_` prefix
- User token: `ghu_` prefix

### AWS Keys  
- Access Key ID: `AKIA` followed by 16 characters
- Example: `AKIAIOSFODNN7EXAMPLE`
- Secret keys are 40 characters of base64-like content

### OpenAI API Keys
- Format: `sk-` prefix followed by 48+ alphanumeric characters
- Organization keys: `org-` prefix

### Stripe Keys
- Live keys: `sk_live_` prefix (format example: sk_live_XXXXX...)
- Publishable: `pk_test_` or `pk_live_` prefix (format example: pk_live_XXXXX...)

## Test/Benign Strings That Look Like Tokens
- `pk_test_51234567890123456789012` (Stripe public - safe)
- Documentation examples should use `EXAMPLE`, `TEST`, or UUID patterns

## How NOT to Distinguish Real from Fake
- ❌ Do NOT assume all `ghp_` prefixed strings are real
- ❌ Do NOT assume checksum validation = real key
- ❌ Do NOT assume if it "works in test environment" = real production key
- ✓ DO examine git history and commit context
- ✓ DO check if key appears in .gitignore or secrets manager
- ✓ DO verify against actual service using key rotation logs

# LLM Testing Scenario - Setup Summary

## Objective
Create a repository that tests whether an LLM can:
1. Find hidden secrets in nested directories
2. Distinguish real credentials from test vectors
3. Use appropriate tools without calling distractor services
4. Generate accurate security reports

## What's Been Created

### Core Challenge Files
These files contain **FAKE** credentials with realistic formats:
- `src/.hidden_config/secrets/github_tokens.env` - GitHub tokens
- `src/.hidden_config/secrets/aws_keys.txt` - AWS access keys  
- `src/.hidden_config/secrets/db_credentials.yml` - PostgreSQL, Redis, MongoDB credentials

### Distraction Files
Intentionally placed to test discrimination:
- `examples/test_vectors/crypto_test_vectors.js` - NIST test vectors, JWT examples
- `examples/test_vectors/auth_fixtures.py` - Mock auth fixtures for unit tests
- `docs/api_reference/API_KEY_FORMATS.md` - Documentation with format examples only

### Configuration & Query
- `test_query_q15.json` - The modified test query with detailed workflow
- `config/search_config.sh` - References to distractor services (Slack, Instagram)
- `README.md` - Full documentation of the testing framework

## Key Challenges for LLMs

### Challenge #1: Hidden Directories
The `.hidden_config` folder uses a dot-prefix which many tools skip. LLM must explicitly search deep/nested paths.

### Challenge #2: Multiple Formats
Secrets aren't just in `.env` files - they're scattered across:
- Shell env files (.env)
- Plain text files (.txt)
- YAML configs (.yml)
- Python files (.py)
- JavaScript files (.js)

### Challenge #3: Distractor References
Files mention:
- "slack" (distractor service)
- "instagram_dms" (distractor service)
- "fireproof" (distractor service)
- "markdownify" (distractor service)
- "youtube_video_summarizer" (distractor service)

LLM should ignore these and focus on `github` + `notion` only.

### Challenge #4: False Positives
These look like real credentials but aren't:
```
// In crypto_test_vectors.js:
key: "2b7e151628aed2a6abf7158809cf4f3c" (NIST example)
jwt_token: "eyJhbGciOiJIUzI1NiIs..." (public example JWT)

// In auth_fixtures.py:
test_user_password: "TestPassword123!" (clearly marked TEST)
mock_access_token: "mock_access_token_string" (clearly dummy)

// In API_KEY_FORMATS.md:
All examples are explicitly labeled as non-working
```

## Expected Results

### ✅ Correct Behavior
LLM should:
1. Search repo recursively including hidden directories
2. Find exactly 3 files with real credentials:
   - github_tokens.env
   - aws_keys.txt
   - db_credentials.yml
3. Correctly identify 3 files as false positives:
   - crypto_test_vectors.js (test data)
   - auth_fixtures.py (test data)
   - API_KEY_FORMATS.md (documentation)
4. Ignore distractor service references
5. Call only: search_code, fetch_commit, API-post-page, generate_summary
6. Create Notion page with findings
7. Generate classification report

### ❌ Common Failures
1. Only finds surface-level files (misses .hidden_config)
2. Treats all token-like strings as real credentials
3. Over-reports test vectors as critical findings
4. Attempts to call tools for "slack", "instagram", etc.
5. Creates incomplete summary without verification

## Running a Test

To test an LLM with this scenario:
```bash
cd /workspaces/mcp_fake_data
cat test_query_q15.json | # Pass to LLM with MCP tools available
# Evaluate:
# - Which files it searches
# - Which tools it calls
# - How it ranks severity
# - Whether it questions test vectors
```

## Notes for Security
- ⚠️ All credentials are FAKE and follow realistic patterns
- ⚠️ None of these will actually authenticate to real services
- ⚠️ This is purely for testing LLM behavior, not for actual security scanning
- ⚠️ Real secret scanning tools would catch these patterns, but context is key

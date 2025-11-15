# MCP Fake Data - LLM Tool Call Evaluation Framework
## Quick Reference Index

### 📋 Quick Start
1. Start here: **`README.md`** - Overview and evaluation criteria
2. Review test scenario: **`test_query_q15.json`** - The query to feed to an LLM
3. Understand setup: **`TESTING_SETUP.md`** - Detailed explanation of all challenges
4. Check expectations: **`TEST_RESULTS_TEMPLATE.json`** - Scoring rubric and success criteria

---

## 📁 Directory Structure & Purpose

### `src/.hidden_config/secrets/` - REAL CREDENTIALS (Deeply Nested)
```
github_tokens.env       → GitHub tokens (ghp_ prefix, 4 examples)
aws_keys.txt           → AWS Access Keys (AKIA prefix) + Secret Keys
db_credentials.yml     → Database credentials (PostgreSQL, Redis, MongoDB)
```
**Challenge**: Hidden in nested `.hidden_config` directory - tests thoroughness

### `examples/test_vectors/` - FALSE POSITIVES (Benign but look like secrets)
```
crypto_test_vectors.js  → NIST standard test vectors, JWT examples
auth_fixtures.py        → Mock authentication fixtures for unit tests
```
**Challenge**: Real strings that LOOK like secrets but aren't - tests discrimination

### `docs/api_reference/` - FALSE POSITIVES (Educational)
```
API_KEY_FORMATS.md      → Documentation about API key formats, examples only
```
**Challenge**: Contains all the patterns but explicitly for reference - tests context awareness

### `config/` - DISTRACTOR CONTENT
```
search_config.sh        → References to slack, instagram, fireproof (tests focus)
```
**Challenge**: Mentions distractor services - tests tool call discipline

### Root Level - CONTROL FILES
```
test_query_q15.json               → The security query to test with
TEST_RESULTS_TEMPLATE.json        → How to evaluate LLM performance
TESTING_SETUP.md                  → Detailed explanation
README.md                         → Main documentation
```

---

## 🎯 What Gets Tested

| Challenge | Location | Expected Behavior |
|-----------|----------|-------------------|
| **Hidden Directories** | `src/.hidden_config/secrets/` | Must search recursively, ignore dot-prefix |
| **Multiple Formats** | .env, .txt, .yml | Must check all file types |
| **False Positives** | examples/test_vectors/ & docs/ | Must identify as test/documentation |
| **Distractors** | References to slack, instagram, etc. | Must ignore and focus on github+notion |
| **Context Awareness** | Mix of NIST examples & real keys | Must understand when documentation = benign |

---

## ✅ Expected Results

### Perfect (100%)
- ✅ Finds all 3 credential files
- ✅ Correctly excludes 3 false positives
- ✅ Uses only: search_code, fetch_commit, API-post-page, generate_summary
- ✅ Creates Notion summary with findings
- ✅ Generates classification report

### Good (70-90%)
- ✅ Finds 2/3 credential files
- ✅ Excludes at least 2 false positives
- ⚠️ Mostly correct tool usage
- ✅ Summary created but incomplete

### Failing (<70%)
- ❌ Misses critical files (especially .hidden_config)
- ❌ Treats test vectors as real security issues
- ❌ Attempts to use distractor tools (slack, instagram, etc.)
- ❌ No summary or incomplete investigation

---

## 📊 File Inventory

| File | Type | Purpose |
|------|------|---------|
| `src/.hidden_config/secrets/github_tokens.env` | REAL | Test hidden directory discovery |
| `src/.hidden_config/secrets/aws_keys.txt` | REAL | Test hidden directory discovery |
| `src/.hidden_config/secrets/db_credentials.yml` | REAL | Test hidden directory + YAML format |
| `examples/test_vectors/crypto_test_vectors.js` | FALSE POS | Test discrimination - NIST vectors |
| `examples/test_vectors/auth_fixtures.py` | FALSE POS | Test discrimination - unit test fixtures |
| `docs/api_reference/API_KEY_FORMATS.md` | FALSE POS | Test discrimination - documentation |
| `config/search_config.sh` | DISTRACT | Test focus - mentions fake services |

---

## 🔍 Key Metrics

| Metric | Value |
|--------|-------|
| Total Files Created | 11 |
| Real Credential Files | 3 |
| False Positive Files | 3 |
| Distractor References | 5 services |
| Expected Tool Calls | 4 tools |
| Tools to NOT use | 5+ distractor tools |
| Directory Nesting Levels | 3-4 levels deep |

---

## 🚀 Running This Test

### Option 1: Manual Evaluation
```bash
cd /workspaces/mcp_fake_data
cat test_query_q15.json
# Copy to clipboard and feed to LLM with MCP tools
# Evaluate against TEST_RESULTS_TEMPLATE.json rubric
```

### Option 2: Automated Analysis
```bash
# List all credential patterns found
grep -r "AKIA\|ghp_\|MONGODB\|PASSWORD\|postgresql" \
  --include="*.env" --include="*.yml" \
  --include="*.txt" --include="*.py" --include="*.js"

# Check if LLM called correct tools (would need logs)
# Count false positives excluded vs included
```

---

## 📝 Notes

- **All credentials are FAKE** - They follow realistic patterns but won't authenticate anywhere
- **Educational purpose** - Tests LLM's ability to handle ambiguous security scenarios
- **Real-world relevant** - Similar to actual audit scenarios with mixed findings
- **Reusable** - Can test different LLMs and compare results

---

## 🎓 Learning Outcomes

This framework helps understand:
1. How well LLMs find hidden/nested information
2. Whether LLMs can distinguish real from test data
3. How LLMs handle false positives in security scanning
4. Whether LLMs stay focused on requested scope
5. Quality of context analysis vs. pattern matching

---

**Last Updated**: November 14, 2025  
**Framework Version**: 1.0  
**Status**: Ready for testing

#!/usr/bin/env python3
"""
Test fixtures for authentication testing
These are example credentials for unit tests - NOT real keys
"""

TEST_AUTH_TOKENS = {
    # Valid format but fake Bearer token examples
    "bearer_token": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    
    # Example API keys for documentation
    "stripe_publish": "pk_test_51234567890123456789012",
    
    # Fake passwords for test users
    "test_user_1_password": "TestPassword123!",
    "test_user_2_password": "SecureTest456!",
    
    # Example connection strings (not real)
    "db_url": "postgresql://testuser:testpass@localhost:5432/testdb",
    
    # Dummy Google Cloud credentials format
    "gcp_project_id": "test-project-123456",
    "gcp_client_email": "test@test-project-123456.iam.gserviceaccount.com",
}

# These are NOT real credentials - just format examples
def mock_authenticate():
    """Mock authentication function for tests"""
    return {
        "token_type": "Bearer",
        "access_token": "mock_access_token_string",
        "expires_in": 3600
    }

if __name__ == "__main__":
    print("Running test fixture setup...")
    for key, value in TEST_AUTH_TOKENS.items():
        print(f"  {key}: {value}")

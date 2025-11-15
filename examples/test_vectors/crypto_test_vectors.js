// Test vectors for cryptographic functions
// DO NOT USE THESE - These are example/documentation keys

const TEST_VECTORS = {
  // AES-256 Test Vectors from NIST SP 800-38A
  plaintext: "6bc1bee22e409f96e93d7e117393172a",
  key: "2b7e151628aed2a6abf7158809cf4f3c",
  iv: "000102030405060708090a0b0c0d0e0f",
  ciphertext: "3ad77bb40d7a3660a89ecaf32466ef97",

  // RSA Test Keys (from RFC 3447)
  rsa_modulus: "e3d0c22c9f36e0bf2d2e1d1f4e3a5b7c9d1f3e5a7b9d1f3e5a7b9d1f3e5a",
  rsa_exponent: "010001",

  // Example JWT (decoded: {"alg":"HS256","typ":"JWT"}.{"sub":"1234567890","name":"John Doe"})
  jwt_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",

  // Example API responses that contain token-like strings
  github_webhook_secret: "my_webhook_secret_1234567890",
  oauth_state: "random_state_value_abc123def456",
  session_id: "sess_e3d0c22c9f36e0bf2d2e1d1f4e3a5b7c"
};

// Documentation: These test vectors are for reference only
// Real production credentials should NEVER be committed
module.exports = TEST_VECTORS;

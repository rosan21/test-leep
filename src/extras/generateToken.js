// ============================================================================
// NOTE: Run this script: node src/extras/generateToken.js
// ============================================================================
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

// ============================================================================
// Check if JWT_SECRET is available
// ============================================================================
if (!JWT_SECRET) {
  console.log(
    "⚠️  Warning: Using default JWT_SECRET. Set JWT_SECRET in your .env file for production!",
  );
}

// ============================================================================
// Generate a simple token (no expiration)
// ============================================================================
const generateToken = () => {
  const payload = {
    iat: Math.floor(Date.now() / 1000),
  };

  return jwt.sign(payload, JWT_SECRET);
};

// ============================================================================
// Generate JWT Token Script
// ============================================================================
console.log("\n🔑 Generated JWT Tokens:");
console.log("=======================");
console.log("Token (no expiry):", generateToken());

console.log("\n📋 Usage Examples:");
console.log("==================");
const token = generateToken();
console.log(`curl -H "Authorization: Bearer ${token}" http://localhost:3000/api/health`);
console.log(`curl -H "x-api-key: ${token}" http://localhost:3000/api/health`);

export { generateToken };

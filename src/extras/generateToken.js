// ============================================================================
// NOTE: Run this script: node src/extras/generateToken.js
// ============================================================================
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

// ============================================================================
// Load public key for signing tokens
// ============================================================================
let privateKey;
try {
  // Adjust path to your public key file
  const privateKeyPath = path.join(process.cwd(), "src/config/keys/private.key");
  privateKey = fs.readFileSync(privateKeyPath, "utf8");
  console.log("✅ private key loaded successfully");
} catch (error) {
  console.error("❌ Failed to load public key:", error.message);
  console.log("💡 Make sure you have a public.key file in src/config/keys");
  process.exit(1);
}

// ============================================================================
// Sample user data for token generation
// ============================================================================
const sampleUsers = {
  admin: {
    id: "admin-001",
    email: "admin@example.com",
    role: ["administrator"],
  },
  teacher: {
    id: "teacher-001",
    email: "teacher@example.com",
    role: ["teacher"],
  },
  superAdmin: {
    id: "super-001",
    email: "super@example.com",
    role: ["administrator", "teacher"], // Has both roles
  },
};

// ============================================================================
// Generate token function
// ============================================================================
const generateToken = (userType = "admin", expiresIn = null) => {
  const user = sampleUsers[userType];

  if (!user) {
    throw new Error(
      `Unknown user type: ${userType}. Available types: ${Object.keys(sampleUsers).join(", ")}`,
    );
  }

  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000),
  };

  // Add expiration if specified
  if (expiresIn) {
    payload.exp = Math.floor(Date.now() / 1000) + expiresIn;
  }

  return jwt.sign(payload, privateKey, { algorithm: "RS256" });
};

// ============================================================================
// Generate custom token with specific user data
// ============================================================================
const generateCustomToken = ({ id, email, roles, expiresIn = null }) => {
  const payload = {
    id,
    email,
    role: roles, // Note: using 'role' to match your JWT structure
    iat: Math.floor(Date.now() / 1000),
  };

  if (expiresIn) {
    payload.exp = Math.floor(Date.now() / 1000) + expiresIn;
  }

  return jwt.sign(payload, privateKey, { algorithm: "RS256" });
};

// ============================================================================
// Main script execution
// ============================================================================
console.log("\n🔑 Generated JWT Tokens:");
console.log("========================");

try {
  // Generate tokens for different user types
  const adminToken = generateToken("admin");
  const teacherToken = generateToken("teacher");
  const expirableToken = generateToken("admin", 3600); // Expires in 1 hour

  console.log("\n👑 Admin Token (no expiry):");
  console.log(adminToken);

  console.log("\n👨‍🏫 Teacher Token (no expiry):");
  console.log(teacherToken);

  console.log("\n⏰ Admin Token (1 hour expiry):");
  console.log(expirableToken);

  // Custom token example
  const customToken = generateCustomToken({
    id: "custom-user-123",
    email: "custom@example.com",
    roles: ["teacher"],
    expiresIn: 7200, // 2 hours
  });

  console.log("\n🎯 Custom Token (2 hour expiry):");
  console.log(customToken);

  console.log("\n📋 Usage Examples:");
  console.log("==================");
  console.log(
    `curl -H "Authorization: Bearer ${adminToken}" http://localhost:3000/api/admin/users`,
  );
  console.log(`curl -H "Authorization: Bearer ${teacherToken}" http://localhost:3000/api/report`);
  console.log(`curl -H http://localhost:3000/api/health`);

  console.log("\n🔍 Token Payload Examples:");
  console.log("===========================");
  console.log("Admin payload:", jwt.decode(adminToken));
  console.log("Teacher payload:", jwt.decode(teacherToken));
} catch (error) {
  console.error("❌ Error generating tokens:", error.message);
}

export { generateToken, generateCustomToken };

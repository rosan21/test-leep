// ============================================================================
// NOTE: Run this script: node src/extras/tokenGeneration/generateToken.js
// ============================================================================
import { generateToken } from "./utils.js";

try {
  console.log("========================");
  console.log("🔑 Generated JWT Tokens:");
  console.log("========================");

  // Generate tokens for different user types
  const adminToken = generateToken("admin");

  console.log("Admin Token (no expiry):");
  console.log(adminToken);
} catch (error) {
  console.error("❌ Error generating tokens:", error.message);
}

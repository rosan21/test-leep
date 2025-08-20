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
  const teacherToken = generateToken("teacher");

  console.log("👑 Admin Token (no expiry):");
  console.log(adminToken);

  console.log("=".repeat(70));

  console.log("👨‍🏫 Teacher Token (no expiry):");
  console.log(teacherToken);
} catch (error) {
  console.error("❌ Error generating tokens:", error.message);
}

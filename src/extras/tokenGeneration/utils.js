import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// ============================================================================
// CONSTANTS
// ============================================================================
const PRIVATE_KEY = process.env.JWT_PRIVATE_KEY;

const SAMPLE_USERS = {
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

/**
 * Generate a JWT token for a specific user type.
 *
 * @param {string} userType
 * @param {number} expiresIn
 * @returns {string} JWT token
 */
const generateToken = (userType = "admin", expiresIn = null) => {
  const user = SAMPLE_USERS[userType];

  if (!user) {
    throw new Error(
      `Unknown user type: ${userType}. Available types: ${Object.keys(SAMPLE_USERS).join(", ")}`,
    );
  }

  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000), // Issued at
  };

  // Add expiration if specified
  if (expiresIn) {
    payload.exp = Math.floor(Date.now() / 1000) + expiresIn;
  }

  return jwt.sign(payload, PRIVATE_KEY, { algorithm: "RS256" });
};

export { generateToken };

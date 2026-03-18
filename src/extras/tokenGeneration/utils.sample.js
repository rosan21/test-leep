// COPY THIS FILE to `utils.js` before use and DO NOT commit `utils.js` to VCS.
// Usage: cp utils.sample.js utils.js
// This sample shows a safe local token generator that reads keys from env.

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// PRIVATE KEY handling:
// - If you store your key as base64 (recommended for .env), keep JWT_KEYS_BASE64=true
// - This sample decodes base64 -> utf8 and normalizes newlines for PEM format.
const PRIVATE_KEY = Buffer.from(process.env.JWT_PRIVATE_KEY || "", "base64")
  .toString("utf8")
  .replace(/\\n/g, "\n");

// Sample user configuration: override via env, or edit after copying to `utils.js`.
const SAMPLE_USERS = {
  admin: {
    id: process.env.SAMPLE_USER_ID || "<replace-with-id>",
    email: process.env.SAMPLE_USER_EMAIL || "<replace-with-email@example.com>",
  },
};

/**
 * generateToken(userType = 'admin', expiresInSeconds = null)
 * - Copies of this file should be edited locally to adjust sample users
 * - Use `node src/extras/tokenGeneration/generateToken.js` to print tokens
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
    iat: Math.floor(Date.now() / 1000),
  };

  if (expiresIn) {
    payload.exp = Math.floor(Date.now() / 1000) + expiresIn;
  }

  return jwt.sign(payload, PRIVATE_KEY, { algorithm: "RS256" });
};

export { generateToken };

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import { createPrivateKey } from "crypto";

const PRIVATE_KEY = Buffer.from(process.env.JWT_PRIVATE_KEY, "base64")
  .toString("utf8")
  .replace(/\\n/g, "\n");

const SAMPLE_USERS = {
  admin: {
    id: "54",
    email: "sthasuyash11photos@gmail.com",
  },
};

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

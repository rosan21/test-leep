# =====================
# Build Stage
# =====================
ARG NODE_VERSION=18
FROM node:${NODE_VERSION}-alpine AS builder

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache chromium build-base python3

# Copy only what's needed to install and build
COPY package*.json tsconfig.json ./
RUN npm ci

# Copy the rest of the code and build
COPY . .
RUN npm run build

# =====================
# Production Stage
# =====================
FROM node:${NODE_VERSION}-alpine AS production

# Only copy the built app and required files
WORKDIR /app

# Install Chromium for Puppeteer
RUN apk add --no-cache chromium

ENV NODE_ENV=production
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Copy only the required output and minimal package.json
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# Use non-root user
USER node

EXPOSE 9001
CMD ["node", "dist/server.js"]

# =====================
# Build Stage
# =====================
ARG NODE_VERSION=18
FROM node:${NODE_VERSION}-alpine AS builder

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache build-base python3

# Copy package files for dependency installation
COPY package*.json tsconfig.json ./

# Install ALL dependencies (including devDependencies for build)
RUN npm ci --include=dev

# Copy source code and build
COPY . .
# RUN npm run build
RUN mkdir dist


# Clean up dev dependencies and cache after build
RUN npm prune --omit=dev && \
    npm cache clean --force && \
    rm -rf ~/.npm

# Remove unnecessary files
RUN find node_modules -name "*.md" -delete && \
    find node_modules -name "*.txt" -delete && \
    find node_modules -name "*.map" -delete && \
    find node_modules -name "test" -type d -exec rm -rf {} + 2>/dev/null || true && \
    find node_modules -name "tests" -type d -exec rm -rf {} + 2>/dev/null || true && \
    find node_modules -name "*.test.js" -delete && \
    find node_modules -name "*.spec.js" -delete

# =====================
# Production Stage - Ultra Minimal
# =====================
FROM alpine:3.21 AS production

# Install minimal runtime dependencies
RUN apk add --no-cache \
    nodejs \
    npm \
    chromium \
    && rm -rf /var/cache/apk/* \
    && rm -rf /usr/share/man \
    && rm -rf /tmp/* \
    && rm -rf /var/tmp/*

# Create app directory
WORKDIR /app

# Create non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001

# Copy only necessary files from builder
COPY --from=builder --chown=nodejs:nodejs /app/dist ./dist
COPY --from=builder --chown=nodejs:nodejs /app/package*.json ./
COPY --from=builder --chown=nodejs:nodejs /app/node_modules ./node_modules

# Additional cleanup in production stage
RUN find node_modules -name "*.md" -delete && \
    find node_modules -name "*.txt" -delete && \
    find node_modules -name "CHANGELOG*" -delete && \
    find node_modules -name "README*" -delete && \
    find node_modules -name "LICENSE*" -delete && \
    rm -rf node_modules/.cache && \
    rm -rf /tmp/* && \
    rm -rf /var/tmp/*

# Set environment variables
ENV NODE_ENV=production
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

# Switch to non-root user
USER nodejs

# Expose port
EXPOSE 3000

# Optimized health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/api/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })" || exit 1

CMD ["node", "dist/server.js"]

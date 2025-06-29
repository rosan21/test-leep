# Step 1: Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy package.json and package-lock.json
COPY package*.json ./
COPY tsconfig.json ./

# Install Chrome for Puppeteer and build tools for TypeScript
RUN apk add --no-cache chromium build-base python3

ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Step 6: Install dependencies (including dev dependencies)
RUN npm install

# Step 7: Copy the rest of the application code
COPY . .

# Step 8: Build TypeScript code
RUN npm run build

# Step 10: Expose the port your app will run on
EXPOSE 9001

# Step 11: Run the application
CMD ["node", "dist/server.js"]
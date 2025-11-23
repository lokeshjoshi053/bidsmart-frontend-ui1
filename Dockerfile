FROM node:22-alpine

ARG ENV=prod
WORKDIR /app

# Install curl for health checks
RUN apk add --no-cache curl

# Copy package files first for better Docker layer caching
COPY package*.json ./
COPY tsconfig.* ./

# Install dependencies
RUN npm install

# Copy source code
COPY ./ ./

# Copy environment file
COPY .env.$ENV .env

# Build application
RUN npm run build

# Set Node.js options
ENV NODE_OPTIONS="--max-old-space-size=1024"

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD curl -f http://localhost:3000 || exit 1

# Start application
CMD ["npm", "start"]


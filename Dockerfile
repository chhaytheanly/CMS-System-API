# Stage 1: Build
FROM node:lts-alpine AS build

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

# Copy source code
COPY tsconfig*.json ./
COPY src ./src
COPY public ./public

# Build the NestJS project
RUN npm run build

# Ensure index.html also exists (in case you serve it as root)
RUN cp /app/src/index.html /app/public/index.html || true

# Stage 2: Production
FROM node:lts-alpine AS production
WORKDIR /app

# Create non-root user
RUN addgroup -S app && adduser -S app -G app

# Copy package files
COPY package.json package-lock.json ./

# Install production dependencies as root
RUN npm ci --only=production --legacy-peer-deps && \
    mkdir -p /app/node_modules && \
    chown -R app:app /app

# Copy built files from build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/public ./public

RUN mkdir -p /app/public/images && chown -R app:app /app/public

# Switch to non-root
USER app

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000
CMD ["node", "dist/main.js"]
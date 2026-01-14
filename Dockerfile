ARG NODE_VERSION=24
ARG PNPM_VERSION=10.28.0

FROM node:${NODE_VERSION} AS base

WORKDIR /app

# Install nest cli
RUN npm install -g @nestjs/cli

# Install node modules
COPY package*.json ./
RUN npm install

# Copy application code
COPY . .

# Build application
RUN npm run build

# Start the server
EXPOSE 3000
CMD [ "node", "dist/main" ]
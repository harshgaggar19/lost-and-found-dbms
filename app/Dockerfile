# --- STAGE 1: Build the React App ---
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
COPY pnpm-lock.yaml ./
RUN npm install -g pnpm
RUN pnpm install

# Copy the rest of the source code
COPY . .

# Run the build command to generate static files in /app/dist
RUN pnpm build

# --- STAGE 2: Serve with Nginx ---
FROM nginx:stable-alpine

# Copy the static files from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy our custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 for Nginx
EXPOSE 80

# The command to start Nginx
CMD ["nginx", "-g", "daemon off;"]
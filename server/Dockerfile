# Stage 1: Use an official Node.js runtime as a parent image
# Using alpine for a smaller image size
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and the lockfile to leverage Docker layer caching
COPY package*.json ./
COPY pnpm-lock.yaml ./

# Install pnpm and then install dependencies
RUN npm install -g pnpm
RUN pnpm install

# Copy the rest of your app's source code
COPY . .

# Expose the port your app runs on
EXPOSE 5001

# Define the command to run your app
CMD [ "pnpm", "start" ]
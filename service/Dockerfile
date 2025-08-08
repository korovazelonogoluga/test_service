# Dockerfile

# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
# and install dependencies. This is done separately to leverage
# Docker's layer caching, which speeds up builds.
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# The application listens on this port
EXPOSE 3000

# Run the application
CMD [ "npm", "start" ]

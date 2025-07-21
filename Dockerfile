# Use node:22-alpine (latest) as the base image for the build stage
FROM node:22-alpine AS build

# Install necessary dependencies for the build
RUN set -eux; \
    apk add --no-cache --virtual build-dependencies gnupg unzip wget; \
    apk add --no-cache bash curl git musl-locales musl-locales-lang openjdk11-jre py-pip python3 shellcheck;

# Set the working directory in the container to /app
WORKDIR /app

# Copy the .npmrc file into the container at /app
COPY .npmrc .

# Copy the package.json and package-lock.json files into the container at /app
COPY package*.json ./

# Install the project dependencies
RUN npm ci

# Copy the rest of the project files into the container at /app
COPY . .

# Declare the app build argument
ARG app

# Run the build command for the Angular application
RUN npx nx run ${app}:build:production

# Use nginx:1.27.0-alpine as the base image for the nginx stage
FROM nginx:1.27.0-alpine AS nginx

# Create a non-root user and group
RUN addgroup -S nginx-user && adduser -S nginx-user -G nginx-user

# Copy the nginx configuration file to the container
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Set the working directory in the container to /usr/share/nginx/html
WORKDIR /usr/share/nginx/html

# Define build argument for the application
ARG app

# Copy the built application from the build stage to the nginx html directory
COPY --from=build /app/dist/${app}/browser .

# Change ownership of the files and necessary directories to the non-root user
RUN chown -R nginx-user:nginx-user /usr/share/nginx/html \
    && chown -R nginx-user:nginx-user /var/cache/nginx \
    && chown -R nginx-user:nginx-user /var/log/nginx \
    && touch /var/run/nginx.pid \
    && chown -R nginx-user:nginx-user /var/run/nginx.pid

# Switch to the non-root user
USER nginx-user

# Expose port 80 for the application
EXPOSE 80

# Start nginx and serve the application
CMD ["nginx", "-g", "daemon off;"]
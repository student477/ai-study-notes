FROM node:18-alpine

WORKDIR /app

# Install backend dependencies
COPY backend/package*.json ./backend/
WORKDIR /app/backend
RUN npm install --production

# Copy backend source
COPY backend/src ./src

# Expose port
EXPOSE 5000

# Start backend
CMD ["npm", "start"]

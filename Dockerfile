# Dockerfile for cam

FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Copy prisma schema
COPY prisma ./prisma

# Copy source code and config files
COPY . ./

COPY prisma ./prisma/  

# Installation
RUN npm install
RUN npm install --save-dev tsx@^4.21.0
RUN npx prisma generate  

# Build the application
#RUN npm run build

EXPOSE 4000

CMD ["npm", "run"]

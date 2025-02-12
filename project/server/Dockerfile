# General Node Setup
FROM node:22.13.1-alpine AS base
WORKDIR /app

# Backend
FROM base AS server-dev
COPY . .
RUN npm install
EXPOSE 3000
CMD [ "npm", "run", "dev" ]
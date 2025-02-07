# General Node Setup
FROM node:22.13.1-alpine AS base
WORKDIR /app

# Frontend
FROM base AS client-dev
COPY client .
RUN npm install
EXPOSE 3001
CMD [ "npm", "run", "dev" ]
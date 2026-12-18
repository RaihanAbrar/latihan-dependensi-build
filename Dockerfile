# ---- Stage 1: build ----
FROM node:20.11.1-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY index.js ./

# ---- Stage 2: runtime ----
FROM node:20.11.1-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package*.json ./
COPY --from=build /app/index.js ./
USER node
EXPOSE 3000
CMD ["node", "index.js"]

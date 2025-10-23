# ==========================
# STAGE 1: Build TypeScript
# ==========================
FROM node:20 AS builder

WORKDIR /usr/src/app

# Copiamos definiciones y dependencias
COPY package*.json ./
COPY tsconfig.json ./

RUN npm install

# Copiamos el código fuente
COPY ./src ./src
COPY src/app.ts ./app.ts

# Compilamos TypeScript (genera /dist)
RUN npx tsc

# ==========================
# STAGE 2: Run App
# ==========================
FROM node:20

WORKDIR /usr/src/app

# Copiamos package.json y dist desde builder
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/dist ./dist

RUN npm install

EXPOSE 3000

CMD ["node", "dist/app.js"]

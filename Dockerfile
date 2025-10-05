# Template Dockerfile To Build Next.js Standalone
FROM node:23.11.0-alpine AS base

# -- [ 📦 Stage 1 • Install All Depedency ] --
# Install all depedency from package.json
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# 🐈 [Run CI For Install Clean] (More Recommend Option)
# RUN npm ci 
# 🐈 [Run Install Normal] (Recommend Option)
RUN npm install
# 👎 [Run Use --force Not Recommend For Production!]
# RUN npm install --force

# -- [ 🛠️ Stage 2 • Building Application ] --
# Copy all file for building apps
FROM base AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV STANDALONE_MODE=true
RUN npm run build

# -- [ 💻 Stage 3 • Production Server ] --
# Copy and running as image container (Production)
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static

# 🐈 Running!
EXPOSE 3000
CMD ["node", "server.js"]
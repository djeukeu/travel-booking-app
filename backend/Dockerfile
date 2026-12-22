ARG NODE_VERSION=26.15.1

FROM node:${NODE_VERSION}-alpine AS base
RUN apk add --no-cache openssl \
  && npm install --global yarn@1.22.22
WORKDIR /usr/app

FROM base AS build
COPY package.json yarn.lock tsconfig.json ./
COPY prisma ./prisma
RUN yarn install --frozen-lockfile
COPY src ./src
RUN yarn prisma generate
RUN yarn build

FROM base AS deps
COPY package.json yarn.lock ./
COPY prisma ./prisma
RUN yarn install --frozen-lockfile --production \
  && yarn prisma generate

FROM base
ENV NODE_ENV=production
COPY --from=deps  /usr/app/node_modules ./node_modules
COPY --from=build /usr/app/dist ./dist
COPY --from=build /usr/app/package.json ./
COPY --from=build /usr/app/prisma ./prisma
USER node
CMD ["yarn", "start"]
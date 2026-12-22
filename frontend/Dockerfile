ARG NODE_VERSION=26.15.1

FROM node:${NODE_VERSION}-alpine
RUN apk add --no-cache openssl \
  && npm install --global yarn@1.22.22
WORKDIR /usr/app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

FROM nginx:1.29-alpine-slim
COPY --from=0 /usr/app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
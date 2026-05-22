FROM node:21.6.0-alpine3.19 AS builder

WORKDIR /app

COPY . .

RUN npm install &&\
    npm ci &&\
    npm run build

FROM nginx:1.26.0-alpine

WORKDIR /app

COPY --from=builder /app/dist /app
COPY ./nginx/nginx.conf /etc/nginx/conf.d/default.conf

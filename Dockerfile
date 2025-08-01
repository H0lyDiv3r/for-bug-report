FROM node:20-alpine

WORKDIR /store_backend

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .
COPY build ./build

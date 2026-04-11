# stage 1 : build
FROM node:lts AS build
WORKDIR /app

# copy package files
COPY package.json package-lock.json ./

# install dependecies
RUN npm install

# copy source
COPY . .

# build
RUN npm run build

# Stage-2 : serve
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
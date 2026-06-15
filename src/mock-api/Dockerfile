FROM node:20-alpine

WORKDIR /app

RUN npm install -g json-server

COPY api-afastamentos.json .

EXPOSE 3000

CMD ["json-server", "--host", "0.0.0.0", "--watch", "api-afastamentos.json"]

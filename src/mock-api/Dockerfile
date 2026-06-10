FROM node:20-alpine

WORKDIR /app

RUN npm install -g json-server

COPY api-escala.json .

EXPOSE 3000

CMD ["json-server", "--host", "0.0.0.0", "--watch", "api-escala.json"]

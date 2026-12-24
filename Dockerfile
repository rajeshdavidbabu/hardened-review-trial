FROM node:22-slim
COPY . /app
CMD ["node", "/app/dist/index.js"]

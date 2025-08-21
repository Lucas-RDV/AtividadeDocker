FROM node:18
WORKDIR /AtividadeDocker
COPY . .
RUN npm install
EXPOSE 80
CMD ["node", "index.js"]

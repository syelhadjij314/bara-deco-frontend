FROM node:20-alpine

WORKDIR /app

# Désactiver la vérification SSL (antivirus intercepte le trafic)
RUN npm config set strict-ssl false

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
# Utilise une image officielle Node.js (choisis une version LTS)
FROM node:18-alpine

# Crée le dossier de l’application
WORKDIR /usr/src/app

# Copie les fichiers de dépendances
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie le reste du projet
COPY . .

# Expose le port sur lequel tourne ton API
EXPOSE 3000

# Commande par défaut au démarrage du container
CMD ["npm", "run", "start"]

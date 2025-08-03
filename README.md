{
  "name": "mass-balance-calculator",
  "version": "1.0.0",
  "description": "Aircraft Mass and Balance Calculator",
  "main": "server/index.js",
  "scripts": {
    "start": "node server/index.js",
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "server": "node server/index.js",
    "client": "npm start --prefix client",
    "dev-server": "cd server && nodemon index.js",
    "dev-client": "npm start --prefix client",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": ["aviation", "mass and balance", "react", "nodejs", "express"],
  "author": "Aviation Calculator",
  "license": "MIT",
  "dependencies": {
    "axios": "^0.24.0",
    "body-parser": "^1.19.0",
    "cors": "^2.8.5",
    "express": "^4.17.1",
    "i18next": "^21.0.0",
    "i18next-http-backend": "^1.4.0"
  },
  "devDependencies": {
    "concurrently": "^6.0.0",
    "nodemon": "^2.0.15"
  }
}

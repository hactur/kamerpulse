const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// Route de test
app.get('/api/health', (req, res) => {
res.json({ status: 'OK', message: 'KamerPulse API' });
});

// route
app.get('/', (req, res) => {
res.send('Bienvenue sur l\'API de KamerPulse');
});
console.log("URI:", process.env.MONGODB_URI);

// Connexion MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB connecte'))
.catch(err => console.error('Erreur MongoDB:', err));
app.listen(PORT, () => {
console.log(`Serveur demarre sur http://localhost:${PORT}`);

});
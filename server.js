// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const ingredientRoutes = require('./routes/ingredientRoutes');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir archivos estáticos desde la carpeta public
app.use(express.static('public'));

// Rutas
app.use('/api/ingredients', ingredientRoutes);
app.use('/api/recipes', recipeRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API de recetas funcionando' });
});

// Conexión a MongoDB
const MONGO_URI = 'mongodb://localhost:27017/recetas_db';

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log('✅ Conectado a MongoDB');

        const PORT = 3000;
        app.listen(PORT, () => {
            console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Error al conectar a MongoDB:', err);
    });

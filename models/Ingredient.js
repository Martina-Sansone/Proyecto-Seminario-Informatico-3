// models/Ingredient.js
const mongoose = require('mongoose');
const ingredientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'El nombre del ingrediente es obligatorio'],
        unique: true,
        lowercase: true,
        trim: true
    }
}, {
    timestamps: true // Agrega createdAt y updatedAt automáticamente
});
module.exports = mongoose.model('Ingredient', ingredientSchema);
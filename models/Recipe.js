// models/Recipe.js
const mongoose = require('mongoose');
const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    ingredients: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Ingredient', // Referencia al modelo Ingredient
        required: true
    }],
    time: {
        type: Number,  // Tiempo en minutos
        required: [true, 'El tiempo de preparación es obligatorio'],
        min: [1, 'El tiempo debe ser al menos 1 minuto']
    },
    difficulty: {
        type: String,
        required: true,
        enum: {
            values: ['facil', 'media', 'dificil'],
            message: 'La dificultad debe ser: facil, media o dificil'
        },
        lowercase: true
    }
}, {
    timestamps: true
});
module.exports = mongoose.model('Recipe', recipeSchema);
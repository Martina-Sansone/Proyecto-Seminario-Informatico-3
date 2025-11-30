// controllers/ingredientController.js
const Ingredient = require('../models/Ingredient');

// Crear un ingrediente
exports.createIngredient = async (req, res) => {
    try {
        const { name } = req.body;

        // Validar que venga el nombre
        if (!name) {
            return res.status(400).json({
                error: 'El nombre del ingrediente es obligatorio'
            });
        }

        // Crear el ingrediente
        const ingredient = new Ingredient({ name });
        await ingredient.save();

        res.status(201).json({
            message: 'Ingrediente creado exitosamente',
            data: ingredient
        });
    } catch (error) {
        // Si el error es de duplicado (código 11000 de MongoDB)
        if (error.code === 11000) {
            return res.status(400).json({
                error: 'Este ingrediente ya existe'
            });
        }
        res.status(500).json({
            error: 'Error al crear ingrediente',
            details: error.message
        });
    }
};

// Obtener todos los ingredientes
exports.getAllIngredients = async (req, res) => {
    try {
        const ingredients = await Ingredient.find().sort({ name: 1 });
        res.status(200).json({
            message: 'Ingredientes obtenidos exitosamente',
            count: ingredients.length,
            data: ingredients
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al obtener ingredientes',
            details: error.message
        });
    }
};

// Eliminar un ingrediente
exports.deleteIngredient = async (req, res) => {
    try {
        const { id } = req.params;

        const ingredient = await Ingredient.findByIdAndDelete(id);

        if (!ingredient) {
            return res.status(404).json({
                error: 'Ingrediente no encontrado'
            });
        }

        res.status(200).json({
            message: 'Ingrediente eliminado exitosamente',
            data: ingredient
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al eliminar ingrediente',
            details: error.message
        });
    }
};

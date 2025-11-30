// controllers/recipeController.js
const Recipe = require('../models/Recipe');
const Ingredient = require('../models/Ingredient');

// Crear una receta
exports.createRecipe = async (req, res) => {
    try {
        const { title, description, ingredients, time, difficulty } = req.body;

        // Validaciones básicas
        if (!title) {
            return res.status(400).json({
                error: 'El título es obligatorio'
            });
        }

        if (!ingredients || ingredients.length === 0) {
            return res.status(400).json({
                error: 'Debes agregar al menos un ingrediente'
            });
        }

        if (!time) {
            return res.status(400).json({
                error: 'El tiempo de preparación es obligatorio'
            });
        }

        if (!difficulty) {
            return res.status(400).json({
                error: 'La dificultad es obligatoria'
            });
        }

        // Verificar que todos los ingredientes existan
        const ingredientDocs = await Ingredient.find({ _id: { $in: ingredients } });
        if (ingredientDocs.length !== ingredients.length) {
            return res.status(400).json({
                error: 'Uno o más ingredientes no existen'
            });
        }

        // Crear la receta
        const recipe = new Recipe({
            title,
            description,
            ingredients,
            time,
            difficulty
        });

        await recipe.save();

        // Devolver la receta con los ingredientes poblados
        const populatedRecipe = await Recipe.findById(recipe._id).populate('ingredients');

        res.status(201).json({
            message: 'Receta creada exitosamente',
            data: populatedRecipe
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al crear receta',
            details: error.message
        });
    }
};

// Obtener todas las recetas (con filtros opcionales)
exports.getAllRecipes = async (req, res) => {
    try {
        const { difficulty, ingredient } = req.query;

        // Construir el filtro
        let filter = {};

        if (difficulty) {
            filter.difficulty = difficulty.toLowerCase();
        }

        if (ingredient) {
            filter.ingredients = ingredient;
        }

        // Buscar recetas y popular los ingredientes
        const recipes = await Recipe.find(filter)
            .populate('ingredients', 'name') // Solo traer el campo 'name' de ingredientes
            .sort({ createdAt: -1 }); // Más recientes primero

        res.status(200).json({
            message: 'Recetas obtenidas exitosamente',
            count: recipes.length,
            data: recipes
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al obtener recetas',
            details: error.message
        });
    }
};

// Obtener una receta por ID
exports.getRecipeById = async (req, res) => {
    try {
        const { id } = req.params;

        const recipe = await Recipe.findById(id).populate('ingredients');

        if (!recipe) {
            return res.status(404).json({
                error: 'Receta no encontrada'
            });
        }

        res.status(200).json({
            message: 'Receta obtenida exitosamente',
            data: recipe
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al obtener receta',
            details: error.message
        });
    }
};

// Actualizar una receta
exports.updateRecipe = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, ingredients, time, difficulty } = req.body;

        // Si se envían ingredientes, verificar que existan
        if (ingredients && ingredients.length > 0) {
            const ingredientDocs = await Ingredient.find({ _id: { $in: ingredients } });
            if (ingredientDocs.length !== ingredients.length) {
                return res.status(400).json({
                    error: 'Uno o más ingredientes no existen'
                });
            }
        }

        // Actualizar la receta
        const recipe = await Recipe.findByIdAndUpdate(
            id,
            { title, description, ingredients, time, difficulty },
            { new: true, runValidators: true } // new: devuelve el doc actualizado, runValidators: valida los datos
        ).populate('ingredients');

        if (!recipe) {
            return res.status(404).json({
                error: 'Receta no encontrada'
            });
        }

        res.status(200).json({
            message: 'Receta actualizada exitosamente',
            data: recipe
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al actualizar receta',
            details: error.message
        });
    }
};

// Eliminar una receta
exports.deleteRecipe = async (req, res) => {
    try {
        const { id } = req.params;

        const recipe = await Recipe.findByIdAndDelete(id);

        if (!recipe) {
            return res.status(404).json({
                error: 'Receta no encontrada'
            });
        }

        res.status(200).json({
            message: 'Receta eliminada exitosamente',
            data: recipe
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al eliminar receta',
            details: error.message
        });
    }
};

// routes/recipeRoutes.js
const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');

// POST /api/recipes - Crear receta
router.post('/', recipeController.createRecipe);

// GET /api/recipes - Obtener todas las recetas (con filtros opcionales)
router.get('/', recipeController.getAllRecipes);

// GET /api/recipes/:id - Obtener una receta por ID
router.get('/:id', recipeController.getRecipeById);

// PUT /api/recipes/:id - Actualizar receta
router.put('/:id', recipeController.updateRecipe);

// DELETE /api/recipes/:id - Eliminar receta
router.delete('/:id', recipeController.deleteRecipe);

module.exports = router;

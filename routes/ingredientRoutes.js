// routes/ingredientRoutes.js
const express = require('express');
const router = express.Router();
const ingredientController = require('../controllers/ingredientController');

// POST /api/ingredients - Crear ingrediente
router.post('/', ingredientController.createIngredient);

// GET /api/ingredients - Obtener todos
router.get('/', ingredientController.getAllIngredients);

// DELETE /api/ingredients/:id - Eliminar ingrediente
router.delete('/:id', ingredientController.deleteIngredient);

module.exports = router;

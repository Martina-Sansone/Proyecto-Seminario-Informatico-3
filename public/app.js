// === CONFIGURACIÓN ===
const API_URL = 'http://localhost:3000/api';

// === ELEMENTOS DEL DOM ===
// Formularios
const ingredientForm = document.getElementById('ingredient-form');
const recipeForm = document.getElementById('recipe-form');

// Inputs
const ingredientNameInput = document.getElementById('ingredient-name');
const recipeTitleInput = document.getElementById('recipe-title');
const recipeDescriptionInput = document.getElementById('recipe-description');
const recipeTimeInput = document.getElementById('recipe-time');
const recipeDifficultySelect = document.getElementById('recipe-difficulty');

// Listas
const ingredientsList = document.getElementById('ingredients-list');
const recipesList = document.getElementById('recipes-list');
const ingredientsCheckboxes = document.getElementById('ingredients-checkboxes');

// Filtros
const difficultyFilter = document.getElementById('difficulty-filter');

// Toast
const toast = document.getElementById('toast');

// === FUNCIONES DE NOTIFICACIÓN ===
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// === FUNCIONES DE INGREDIENTES ===

// Cargar todos los ingredientes
async function loadIngredients() {
    try {
        const response = await fetch(`${API_URL}/ingredients`);
        const data = await response.json();

        if (response.ok) {
            renderIngredientsList(data.data);
            renderIngredientsCheckboxes(data.data);
        } else {
            throw new Error(data.error || 'Error al cargar ingredientes');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('Error al cargar ingredientes', 'error');
    }
}

// Renderizar lista de ingredientes
function renderIngredientsList(ingredients) {
    if (ingredients.length === 0) {
        ingredientsList.innerHTML = '<p class="empty-state">No hay ingredientes. ¡Agrega uno arriba!</p>';
        return;
    }

    ingredientsList.innerHTML = ingredients
        .map(ingredient => `
            <div class="ingredient-item">
                <span class="ingredient-name">${ingredient.name}</span>
                <button 
                    class="btn btn-danger" 
                    onclick="deleteIngredient('${ingredient._id}')"
                    aria-label="Eliminar ${ingredient.name}"
                >
                    Eliminar
                </button>
            </div>
        `)
        .join('');
}

// Renderizar checkboxes de ingredientes para el formulario de recetas
function renderIngredientsCheckboxes(ingredients) {
    if (ingredients.length === 0) {
        ingredientsCheckboxes.innerHTML = '<p class="empty-state">Primero agrega ingredientes en la sección de arriba</p>';
        return;
    }

    ingredientsCheckboxes.innerHTML = ingredients
        .map(ingredient => `
            <div class="checkbox-item">
                <input 
                    type="checkbox" 
                    id="ingredient-${ingredient._id}" 
                    value="${ingredient._id}"
                    name="ingredients"
                >
                <label for="ingredient-${ingredient._id}">${ingredient.name}</label>
            </div>
        `)
        .join('');
}

// Crear ingrediente
async function createIngredient(name) {
    try {
        const response = await fetch(`${API_URL}/ingredients`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name })
        });

        const data = await response.json();

        if (response.ok) {
            showToast('Ingrediente creado exitosamente', 'success');
            loadIngredients();
            ingredientNameInput.value = '';
        } else {
            throw new Error(data.error || 'Error al crear ingrediente');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(error.message, 'error');
    }
}

// Eliminar ingrediente
async function deleteIngredient(id) {
    if (!confirm('¿Estás seguro de eliminar este ingrediente?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/ingredients/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            showToast('Ingrediente eliminado exitosamente', 'success');
            loadIngredients();
        } else {
            throw new Error(data.error || 'Error al eliminar ingrediente');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(error.message, 'error');
    }
}

// === FUNCIONES DE RECETAS ===

// Cargar todas las recetas
async function loadRecipes(difficulty = '') {
    try {
        let url = `${API_URL}/recipes`;
        if (difficulty) {
            url += `?difficulty=${difficulty}`;
        }

        const response = await fetch(url);
        const data = await response.json();

        if (response.ok) {
            renderRecipesList(data.data);
        } else {
            throw new Error(data.error || 'Error al cargar recetas');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('Error al cargar recetas', 'error');
    }
}

// Renderizar lista de recetas
function renderRecipesList(recipes) {
    if (recipes.length === 0) {
        recipesList.innerHTML = '<p class="empty-state">No hay recetas. ¡Crea una arriba!</p>';
        return;
    }

    recipesList.innerHTML = recipes
        .map(recipe => {
            const difficultyText = {
                'facil': 'Fácil',
                'media': 'Media',
                'dificil': 'Difícil'
            }[recipe.difficulty] || recipe.difficulty;

            const ingredientsHTML = recipe.ingredients
                .map(ing => `<span class="ingredient-tag">${ing.name}</span>`)
                .join('');

            return `
                <div class="recipe-card">
                    <div class="recipe-card-header">
                        <h3 class="recipe-title">${recipe.title}</h3>
                        <p class="recipe-description">${recipe.description || 'Sin descripción'}</p>
                    </div>
                    
                    <div class="recipe-meta">
                        <div class="recipe-meta-item">
                            Tiempo: ${recipe.time} min
                        </div>
                        <div class="difficulty-badge difficulty-${recipe.difficulty}">
                            ${difficultyText}
                        </div>
                    </div>
                    
                    <div class="recipe-ingredients">
                        <div class="recipe-ingredients-title">Ingredientes:</div>
                        <div class="ingredients-tags">
                            ${ingredientsHTML}
                        </div>
                    </div>
                    
                    <div class="recipe-actions">
                        <button 
                            class="btn btn-danger" 
                            onclick="deleteRecipe('${recipe._id}')"
                            aria-label="Eliminar ${recipe.title}"
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            `;
        })
        .join('');
}

// Crear receta
async function createRecipe(recipeData) {
    try {
        const response = await fetch(`${API_URL}/recipes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(recipeData)
        });

        const data = await response.json();

        if (response.ok) {
            showToast('Receta creada exitosamente', 'success');
            loadRecipes();
            recipeForm.reset();

            // Desmarcar todos los checkboxes
            document.querySelectorAll('input[name="ingredients"]').forEach(checkbox => {
                checkbox.checked = false;
            });
        } else {
            throw new Error(data.error || 'Error al crear receta');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(error.message, 'error');
    }
}

// Eliminar receta
async function deleteRecipe(id) {
    if (!confirm('¿Estás seguro de eliminar esta receta?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/recipes/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            showToast('Receta eliminada exitosamente', 'success');
            loadRecipes();
        } else {
            throw new Error(data.error || 'Error al eliminar receta');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(error.message, 'error');
    }
}

// === FUNCIONES AUXILIARES ===
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// === EVENT LISTENERS ===

// Formulario de ingredientes
ingredientForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = ingredientNameInput.value.trim();

    if (name) {
        createIngredient(name);
    }
});

// Formulario de recetas
recipeForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Obtener ingredientes seleccionados
    const selectedIngredients = Array.from(
        document.querySelectorAll('input[name="ingredients"]:checked')
    ).map(checkbox => checkbox.value);

    if (selectedIngredients.length === 0) {
        showToast('Debes seleccionar al menos un ingrediente', 'error');
        return;
    }

    const recipeData = {
        title: recipeTitleInput.value.trim(),
        description: recipeDescriptionInput.value.trim(),
        ingredients: selectedIngredients,
        time: parseInt(recipeTimeInput.value),
        difficulty: recipeDifficultySelect.value
    };

    createRecipe(recipeData);
});

// Filtro de dificultad
difficultyFilter.addEventListener('change', (e) => {
    loadRecipes(e.target.value);
});

// === INICIALIZACIÓN ===
document.addEventListener('DOMContentLoaded', () => {
    loadIngredients();
    loadRecipes();
});

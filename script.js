
        // Array to store all recipes
        let recipes = [];

        // Function to add a new recipe
        function addRecipe() {
            // Get values from input fields
            const name = document.getElementById('recipeName').value;
            const emoji = document.getElementById('recipeEmoji').value;
            const ingredients = document.getElementById('ingredients').value;
            const instructions = document.getElementById('instructions').value;

            // Check if all fields are filled
            if (!name || !ingredients || !instructions) {
                alert('Please fill in all fields!');
                return;
            }

            // Create recipe object
            const recipe = {
                id: Date.now(), // Unique ID using timestamp
                name: name,
                emoji: emoji || '🍽️', // Default emoji if none provided
                ingredients: ingredients,
                instructions: instructions
            };

            // Add to recipes array
            recipes.push(recipe);

            // Clear the form
            document.getElementById('recipeName').value = '';
            document.getElementById('recipeEmoji').value = '';
            document.getElementById('ingredients').value = '';
            document.getElementById('instructions').value = '';

            // Display all recipes
            displayRecipes();
        }

        // Function to delete a recipe
        function deleteRecipe(id) {
            // Filter out the recipe with matching ID
            recipes = recipes.filter(recipe => recipe.id !== id);
            displayRecipes();
        }

        // Function to display all recipes
        function displayRecipes() {
            const container = document.getElementById('recipeContainer');

            // If no recipes, show empty state
            if (recipes.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <h3>No recipes yet!</h3>
                        <p>Add your first recipe above to get started</p>
                    </div>
                `;
                return;
            }

            // Build HTML for all recipe cards
            let html = '';
            recipes.forEach(recipe => {
                html += `
                    <div class="recipe-card">
                        <div class="recipe-image">${recipe.emoji}</div>
                        <div class="recipe-content">
                            <div class="recipe-title">${recipe.name}</div>
                            <div class="recipe-section">
                                <h4>📝 Ingredients:</h4>
                                <p>${recipe.ingredients}</p>
                            </div>
                            <div class="recipe-section">
                                <h4>👨‍🍳 Instructions:</h4>
                                <p>${recipe.instructions}</p>
                            </div>
                            <button class="btn-delete" onclick="deleteRecipe(${recipe.id})">Delete Recipe</button>
                        </div>
                    </div>
                `;
            });

            container.innerHTML = html;
        }

        // Show empty state on page load
        displayRecipes();

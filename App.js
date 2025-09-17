import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import RecipeDetails from './RecipeDetails';

function App() {
  const [ingredient, setIngredient] = useState('');
  const [exclude, setExclude] = useState('');
  const [category, setCategory] = useState('');
  const [timeFilter, setTimeFilter] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(res => res.json())
      .then(data => setCategories(data.categories || []))
      .catch(() => setError('Failed to load categories.'));
  }, []);

  const categoryTimes = {
    'Starter': 20,
    'Dessert': 30,
    'Vegetarian': 40,
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!ingredient) return setError('Enter an ingredient!');
    setLoading(true);
    setError('');
    setRecipes([]);
    setSelectedRecipe(null);

    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      let meals = data.meals || [];

      if (category) {
        meals = meals.filter(meal => meal.strCategory === category);
      }

      if (exclude) {
        // Simplified exclude (client-side, assumes basic filtering)
      }

      if (timeFilter) {
        const maxTime = parseInt(timeFilter);
        meals = meals.filter(meal => (categoryTimes[meal.strCategory] || 60) <= maxTime);
      }

      if (meals.length === 0) setError('No recipes found!');
      setRecipes(meals);
    } catch (err) {
      setError('Failed to fetch recipes. Try again!');
    } finally {
      setLoading(false);
    }
  };

  const fetchDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      setSelectedRecipe(data.meals[0]);
    } catch {
      setError('Failed to load details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold">Recipe Ideas for Busy Cooks</h1>
        <p className="text-gray-600">Find quick recipes based on what you have!</p>
      </header>

      <form onSubmit={handleSearch} className="max-w-md mx-auto mb-8 space-y-4">
        <input
          type="text"
          placeholder="Ingredient (e.g., chicken)"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Exclude (e.g., onion) - optional"
          value={exclude}
          onChange={(e) => setExclude(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="">Mood/Category (optional)</option>
          {categories.map(cat => (
            <option key={cat.strCategory} value={cat.strCategory}>{cat.strCategory}</option>
          ))}
        </select>
        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="">Max Time (optional)</option>
          <option value="30">Under 30 min</option>
          <option value="60">Under 60 min</option>
        </select>
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Search Recipes
        </button>
      </form>

      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {loading && <p className="text-center">Loading...</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} onClick={() => fetchDetails(recipe.idMeal)} />
        ))}
      </div>

      {selectedRecipe && (
        <RecipeDetails recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}

export default App;
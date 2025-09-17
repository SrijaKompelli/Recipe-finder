import React from 'react';

function RecipeCard({ recipe, onClick }) {
  return (
    <div 
      className="bg-white rounded shadow p-4 cursor-pointer hover:shadow-lg transition"
      onClick={onClick}
    >
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-40 object-cover rounded mb-2" />
      <h2 className="text-xl font-semibold">{recipe.strMeal}</h2>
    </div>
  );
}

export default RecipeCard;
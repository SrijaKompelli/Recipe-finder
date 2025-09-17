import React from 'react';

function RecipeDetails({ recipe, onClose }) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (recipe[`strIngredient${i}`]) {
      ingredients.push(`${recipe[`strIngredient${i}`]} - ${recipe[`strMeasure${i}`]}`);
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded p-6 max-w-lg w-full max-h-96 overflow-y-auto">
        <button onClick={onClose} className="float-right text-red-500">Close</button>
        <h2 className="text-2xl font-bold mb-4">{recipe.strMeal}</h2>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-48 object-cover rounded mb-4" />
        <h3 className="font-semibold">Ingredients:</h3>
        <ul className="list-disc pl-5 mb-4">
          {ingredients.map((ing, idx) => <li key={idx}>{ing}</li>)}
        </ul>
        <h3 className="font-semibold">Instructions:</h3>
        <p className="text-gray-700">{recipe.strInstructions}</p>
      </div>
    </div>
  );
}

export default RecipeDetails;
import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FavoritesPage() {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      const favoriteIds = JSON.parse(saved);
      setFavorites(favoriteIds);
      
      favoriteIds.forEach(id => {
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
          .then(res => res.json())
          .then(data => {
            if (data.meals) {
              setFavoriteRecipes(prev => [...prev, data.meals[0]]);
            }
          });
      });
    }
  }, []);

  const toggleFavorite = (recipeId) => {
    const newFavorites = favorites.filter(id => id !== recipeId);
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setFavoriteRecipes(prev => prev.filter(recipe => recipe.idMeal !== recipeId));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">My Favorite Recipes</h1>
        <p className="text-xl text-gray-600">
          Your collection of saved recipes - {favoriteRecipes.length} recipe{favoriteRecipes.length !== 1 ? 's' : ''}
        </p>
      </div>

      {favoriteRecipes.length === 0 ? (
        <div className="text-center py-20">
          <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">No favorites yet</h2>
          <p className="text-gray-500 text-lg mb-8">Start exploring recipes and save your favorites!</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
          >
            Discover Recipes
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteRecipes.map(recipe => (
            <div
              key={recipe.idMeal}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg cursor-pointer"
              onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
            >
              <div className="relative">
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(recipe.idMeal);
                  }}
                  className="absolute top-2 right-2 p-2 rounded-full bg-red-500 text-white"
                >
                  <Heart className="w-5 h-5" fill="currentColor" />
                </button>
                <div className="absolute bottom-3 left-3">
                  <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    {recipe.strCategory}
                  </span>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-800 mb-2">
                  {recipe.strMeal}
                </h3>
                <p className="text-sm text-gray-600">{recipe.strCategory}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
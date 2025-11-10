import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ExternalLink } from 'lucide-react';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => setRecipe(data.meals[0]));
    
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, [id]);

  const toggleFavorite = () => {
    const newFavorites = favorites.includes(id)
      ? favorites.filter(fId => fId !== id)
      : [...favorites, id];
    
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure} ${ingredient}`.trim());
      }
    }
    return ingredients;
  };

  if (!recipe) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-3xl font-bold text-gray-800">{recipe.strMeal}</h1>
          <button
            onClick={toggleFavorite}
            className={`p-3 rounded-full ${
              favorites.includes(id) ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400'
            }`}
          >
            <Heart className="w-6 h-6" fill={favorites.includes(id) ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full rounded-lg"
            />
            
            <div className="mt-4 flex gap-2">
              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                {recipe.strCategory}
              </span>
              {recipe.strArea && (
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {recipe.strArea}
                </span>
              )}
            </div>

            {recipe.strYoutube && (
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                <ExternalLink className="w-4 h-4" />
                Watch Video
              </a>
            )}
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4">Ingredients</h2>
            <ul className="space-y-2 mb-8">
              {getIngredients().map((ingredient, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Instructions</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {recipe.strInstructions}
          </p>
        </div>
      </div>
    </div>
  );
}
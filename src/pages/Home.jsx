import { useState, useEffect } from 'react';
import { Search, Filter, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
      .then(res => res.json())
      .then(data => setRecipes(data.meals || []));
    
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(res => res.json())
      .then(data => setCategories(data.categories || []));
    
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (recipeId) => {
    const newFavorites = favorites.includes(recipeId)
      ? favorites.filter(id => id !== recipeId)
      : [...favorites, recipeId];
    
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.strMeal.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || recipe.strCategory === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8 bg-gradient-to-br from-gray-50 via-orange-50/30 to-red-50/30 min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-6 animate-pulse">
          Discover Amazing Recipes
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
          Explore thousands of delicious recipes from around the world. Find your next favorite meal!
        </p>
        <div className="mt-6 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
        </div>
      </div>
      
      <div className="mb-8 space-y-4 md:space-y-0 md:flex md:gap-4 max-w-4xl mx-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.idCategory} value={category.strCategory}>
                {category.strCategory}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRecipes.map(recipe => (
          <div
            key={recipe.idMeal}
            className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer transform hover:scale-105"
            onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
          >
            <div className="relative overflow-hidden">
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(recipe.idMeal);
                }}
                className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
                  favorites.includes(recipe.idMeal)
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-white/90 text-gray-400 hover:text-red-500 hover:bg-white'
                }`}
              >
                <Heart className="w-5 h-5" fill={favorites.includes(recipe.idMeal) ? 'currentColor' : 'none'} />
              </button>
              <div className="absolute bottom-3 left-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                  {recipe.strCategory}
                </span>
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="font-bold text-lg text-gray-800 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                {recipe.strMeal}
              </h3>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 font-medium">{recipe.strCategory}</p>
                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <span className="text-orange-600 text-xs">→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No recipes found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
import { Link } from 'react-router-dom';
import { Home, ChefHat } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="mb-8">
          <ChefHat className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">Recipe Not Found</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Looks like this recipe has gone missing from our kitchen! 
            Let's get you back to discovering delicious meals.
          </p>
        </div>
        
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, ChefHat } from 'lucide-react';

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-orange-600">
              <ChefHat className="w-8 h-8" />
              Recipe App
            </Link>
            
            <div className="flex gap-4">
              <Link
                to="/"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  location.pathname === '/'
                    ? 'bg-orange-100 text-orange-600'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                <Home className="w-5 h-5" />
                Home
              </Link>
              <Link
                to="/favorites"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  location.pathname === '/favorites'
                    ? 'bg-red-100 text-red-600'
                    : 'text-gray-600 hover:text-red-600'
                }`}
              >
                <Heart className="w-5 h-5" />
                Favorites
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}


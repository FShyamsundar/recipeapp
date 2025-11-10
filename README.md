# Recipe App

A modern, responsive recipe application built with React that allows users to browse, search, and save their favorite recipes using TheMealDB API.

## Features

- **Browse Recipes**: View a collection of recipes with images and details
- **Search & Filter**: Find recipes by name or filter by category
- **Recipe Details**: View complete recipe information including ingredients and instructions
- **Favorites**: Save and manage your favorite recipes (persists in localStorage)
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean Navigation**: Simple routing with back button functionality

## Tech Stack

- **React 19** - Frontend framework
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Styling and responsive design
- **Axios** - HTTP requests
- **Lucide React** - Icons
- **Vite** - Build tool and development server

## API

This project uses [TheMealDB API](https://www.themealdb.com/api.php) to fetch recipe data.

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd recipeapp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Navigation wrapper
│   └── NotFound.jsx        # 404 error page
├── pages/
│   ├── Home.jsx            # Main recipe listing page
│   ├── FavoritesPage.jsx   # Saved favorites page
│   └── RecipeDetails.jsx   # Individual recipe details
├── App.jsx                 # Main app component with routing
├── main.jsx               # App entry point
└── index.css              # Global styles
```

## Routes

- `/` - Home page with recipe grid, search, and filters
- `/favorites` - User's saved favorite recipes
- `/recipe/:id` - Individual recipe details page
- `/*` - 404 Not Found page

## Usage

### Browsing Recipes
- Visit the home page to see all available recipes
- Use the search bar to find specific recipes
- Filter recipes by category using the dropdown

### Viewing Recipe Details
- Click on any recipe card to view full details
- See ingredients, instructions, and cooking video (if available)
- Use the back button to return to your previous location

### Managing Favorites
- Click the heart icon on any recipe to add/remove from favorites
- Visit the Favorites page to see all saved recipes
- Favorites are automatically saved to your browser's local storage

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

This application works on all modern browsers that support ES6+ features.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.
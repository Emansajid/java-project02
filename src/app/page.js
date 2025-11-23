import RecipeCard from "./components/RecipeCard";

export default async function RecipesPage() {
  const res = await fetch("https://dummyjson.com/recipes");
  const data = await res.json();
  const recipes = data.recipes;

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">🍽 Recipes</h1>

      {/* ✅ Added max width and horizontal padding */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
}

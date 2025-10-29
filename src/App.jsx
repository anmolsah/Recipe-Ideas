import { useState } from "react";
import { ChefHat, AlertCircle } from "lucide-react";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import RecipeModal from "./components/RecipeModal";
import LoadingSpinner from "./components/LoadingSpinner";

function App() {
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMealId, setSelectedMealId] = useState(null);
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const handleSearch = async (ingredient) => {
    setIsLoading(true);
    setError(null);
    setMeals([]);
    setSearchPerformed(true);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
          ingredient
        )}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recipes. Please try again.");
      }

      const data = await response.json();

      if (data.meals) {
        setMeals(data.meals);
      } else {
        setMeals([]);
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching recipes.");
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch detailed recipe information
  const handleViewRecipe = async (mealId) => {
    setSelectedMealId(mealId);
    setIsLoadingDetails(true);
    setDetailsError(null);
    setRecipeDetails(null);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recipe details. Please try again.");
      }

      const data = await response.json();

      if (data.meals && data.meals[0]) {
        setRecipeDetails(data.meals[0]);
      } else {
        setDetailsError("Recipe details not found.");
      }
    } catch (err) {
      setDetailsError(
        err.message || "An error occurred while fetching recipe details."
      );
    } finally {
      setIsLoadingDetails(false);
    }
  };

  // Close modal
  const handleCloseModal = () => {
    setSelectedMealId(null);
    setRecipeDetails(null);
    setDetailsError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <ChefHat className="text-teal-600 drop-shadow-sm" size={42} />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div>
            </div>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-teal-700 to-blue-800 bg-clip-text text-transparent">
                Recipe Ideas
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full mx-auto mt-2"></div>
            </div>
          </div>
          <p className="text-center text-gray-600 mt-4 text-lg font-medium">
            Discover amazing recipes with ingredients you love
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search section */}
        <div className="flex justify-center mb-12">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Loading state */}
        {isLoading && <LoadingSpinner />}

        {/* Error state */}
        {error && !isLoading && (
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 p-8 rounded-2xl flex items-start gap-6 shadow-lg">
              <div className="bg-red-100 p-3 rounded-full">
                <AlertCircle className="text-red-600 flex-shrink-0" size={32} />
              </div>
              <div>
                <h3 className="text-red-800 font-bold text-xl mb-2">
                  Oops! Something went wrong
                </h3>
                <p className="text-red-700 text-lg">{error}</p>
                <p className="text-red-600 mt-2">
                  Please try again with a different ingredient.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* No results state */}
        {!isLoading && !error && searchPerformed && meals.length === 0 && (
          <div className="max-w-3xl mx-auto text-center py-16 animate-fade-in-up">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 p-10 rounded-2xl shadow-lg">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
                <AlertCircle
                  className="text-amber-600 mx-auto relative"
                  size={64}
                />
              </div>
              <h3 className="text-amber-800 font-bold text-2xl mb-4">
                🔍 No Recipes Found
              </h3>
              <p className="text-amber-700 text-lg mb-6">
                We couldn't find any recipes with that ingredient. Don't worry,
                let's try something else!
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {["pasta", "chicken", "beef", "fish", "vegetables"].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSearch(suggestion)}
                      className="bg-white hover:bg-amber-100 text-amber-700 px-4 py-2 rounded-lg transition-all duration-200 border border-amber-300 font-medium shadow-sm hover:shadow-md"
                    >
                      Try "{suggestion}"
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* Recipe results */}
        {!isLoading && !error && meals.length > 0 && (
          <div className="animate-fade-in-up">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-50 to-blue-50 px-8 py-4 rounded-2xl border border-teal-200 shadow-lg">
                <div className="w-3 h-3 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full animate-pulse"></div>
                <p className="text-gray-700 text-xl font-semibold">
                  Found{" "}
                  <span className="font-bold text-transparent bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-2xl">
                    {meals.length}
                  </span>{" "}
                  delicious {meals.length === 1 ? "recipe" : "recipes"} for you!
                  🎉
                </p>
              </div>
            </div>
            <RecipeList meals={meals} onViewRecipe={handleViewRecipe} />
          </div>
        )}

        {/* Welcome state */}
        {!searchPerformed && !isLoading && (
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full opacity-20 animate-pulse"></div>
              </div>
              <ChefHat
                className="text-teal-600 mx-auto relative z-10 drop-shadow-lg"
                size={80}
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Welcome to Recipe Ideas!
            </h2>
            <p className="text-gray-600 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Transform your ingredients into culinary masterpieces. Enter any
              ingredient above to discover amazing recipes you can make at home.
            </p>
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200/50 rounded-2xl p-8 shadow-lg">
              <p className="text-teal-800 font-semibold mb-6 text-lg">
                🍳 Popular ingredients to get you started:
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { name: "chicken", emoji: "🐔" },
                  { name: "rice", emoji: "🍚" },
                  { name: "pasta", emoji: "🍝" },
                  { name: "beef", emoji: "🥩" },
                  { name: "salmon", emoji: "🐟" },
                  { name: "tomato", emoji: "🍅" },
                  { name: "cheese", emoji: "🧀" },
                  { name: "mushroom", emoji: "🍄" },
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleSearch(item.name)}
                    className="group bg-white hover:bg-gradient-to-r hover:from-teal-500 hover:to-blue-500 text-teal-700 hover:text-white px-6 py-3 rounded-xl transition-all duration-300 border border-teal-200 font-semibold shadow-md hover:shadow-xl hover:scale-105 transform"
                  >
                    <span className="mr-2">{item.emoji}</span>
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Recipe modal */}
      {selectedMealId && (
        <RecipeModal
          mealId={selectedMealId}
          onClose={handleCloseModal}
          recipeDetails={recipeDetails}
          isLoading={isLoadingDetails}
          error={detailsError}
        />
      )}
    </div>
  );
}

export default App;

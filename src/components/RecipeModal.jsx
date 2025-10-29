import { useEffect } from "react";
import { X, ExternalLink, Loader2 } from "lucide-react";

// RecipeModal component shows detailed recipe information
function RecipeModal({ onClose, recipeDetails, isLoading, error }) {
  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Extract ingredients and measures from recipe details
  const getIngredients = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient, measure });
      }
    }
    return ingredients;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto animate-in fade-in duration-300">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-500 border border-gray-200">
          {/* Close button */}
          <button
            onClick={onClose}
            className="sticky top-6 float-right mr-6 bg-white/90 hover:bg-white text-gray-600 hover:text-gray-800 p-3 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl z-10 backdrop-blur-sm border border-gray-200"
          >
            <X size={24} />
          </button>

          {/* Loading state */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <Loader2
                  className="animate-spin text-teal-600 relative"
                  size={64}
                />
              </div>
              <p className="text-gray-600 text-lg mt-6 font-medium">
                Loading recipe details...
              </p>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="p-8">
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
                <p className="text-red-800 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Recipe details */}
          {recipeDetails && !isLoading && !error && (
            <div className="p-8">
              {/* Recipe image */}
              <div className="relative aspect-video overflow-hidden rounded-2xl mb-8 bg-gradient-to-br from-gray-100 to-gray-200 shadow-xl">
                <img
                  src={recipeDetails.strMealThumb}
                  alt={recipeDetails.strMeal}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Recipe name */}
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-teal-700 to-blue-800 bg-clip-text text-transparent mb-6 leading-tight">
                {recipeDetails.strMeal}
              </h2>

              {/* Category and Area */}
              <div className="flex flex-wrap gap-4 mb-8">
                {recipeDetails.strCategory && (
                  <span className="bg-gradient-to-r from-teal-100 to-teal-200 text-teal-800 px-6 py-3 rounded-full font-semibold shadow-md border border-teal-300">
                    🍽️ {recipeDetails.strCategory}
                  </span>
                )}
                {recipeDetails.strArea && (
                  <span className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-6 py-3 rounded-full font-semibold shadow-md border border-blue-300">
                    🌍 {recipeDetails.strArea}
                  </span>
                )}
              </div>

              {/* Ingredients section */}
              <div className="mb-10">
                <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  🥘 Ingredients
                </h3>
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 shadow-inner border border-gray-200">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {getIngredients(recipeDetails).map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-4 text-gray-700 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
                      >
                        <div className="w-3 h-3 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex-shrink-0"></div>
                        <span className="text-lg">
                          <span className="font-bold text-teal-700">
                            {item.measure}
                          </span>{" "}
                          <span className="text-gray-800">
                            {item.ingredient}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Instructions section */}
              <div className="mb-10">
                <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  👨‍🍳 Instructions
                </h3>
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 shadow-inner border border-orange-200">
                  <div className="prose max-w-none text-gray-800 leading-relaxed whitespace-pre-line text-lg font-medium">
                    {recipeDetails.strInstructions}
                  </div>
                </div>
              </div>

              {/* YouTube link */}
              {recipeDetails.strYoutube && (
                <div className="text-center">
                  <a
                    href={recipeDetails.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <ExternalLink size={24} />
                    🎥 Watch Cooking Video
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;

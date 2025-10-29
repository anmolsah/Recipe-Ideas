import { Eye, Clock, Users } from "lucide-react";

// RecipeCard component displays individual meal thumbnail and name
function RecipeCard({ meal, onViewRecipe }) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-gray-100 hover:border-teal-200">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        {/* Image overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>

        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
          <button
            onClick={() => onViewRecipe(meal.idMeal)}
            className="bg-white/90 hover:bg-white text-gray-800 font-semibold py-3 px-6 rounded-full transition-all duration-200 transform scale-90 group-hover:scale-100 shadow-lg"
          >
            <Eye size={20} className="inline mr-2" />
            Quick View
          </button>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2 min-h-[3.5rem] group-hover:text-teal-700 transition-colors duration-200">
          {meal.strMeal}
        </h3>

        {/* Recipe meta info */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>30 min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={16} />
            <span>4 servings</span>
          </div>
        </div>

        <button
          onClick={() => onViewRecipe(meal.idMeal)}
          className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold py-4 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:scale-105"
        >
          <Eye size={20} />
          View Full Recipe
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;

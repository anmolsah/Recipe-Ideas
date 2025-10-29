import RecipeCard from "./RecipeCard";

// RecipeList component displays grid of recipe cards
function RecipeList({ meals, onViewRecipe }) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {meals.map((meal, index) => (
          <div
            key={meal.idMeal}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <RecipeCard meal={meal} onViewRecipe={onViewRecipe} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeList;

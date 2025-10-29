import { useState, useRef, useEffect } from "react";
import { Search, Sparkles } from "lucide-react";

// SearchBar component for ingredient input
function SearchBar({ onSearch, isLoading }) {
  const [ingredient, setIngredient] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ingredient.trim()) {
      onSearch(ingredient.trim());
      inputRef.current?.blur();
    }
  };

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl">
      <div className="relative group">
        {/* Animated background glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${
            isFocused ? "opacity-30" : ""
          }`}
        ></div>

        {/* Main input container */}
        <div className="relative bg-white rounded-2xl shadow-xl border-2 border-transparent focus-within:border-teal-400 transition-all duration-300">
          {/* Sparkle icon */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 transition-colors duration-200">
            <Sparkles size={24} className={isFocused ? "text-teal-500" : ""} />
          </div>

          <input
            ref={inputRef}
            type="text"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="What ingredient do you have? (e.g., chicken, pasta, tomatoes...)"
            className="w-full pl-16 pr-20 py-6 text-lg bg-transparent rounded-2xl focus:outline-none placeholder-gray-400 text-gray-800 font-medium"
            disabled={isLoading}
          />

          {/* Search button */}
          <button
            type="submit"
            disabled={isLoading || !ingredient.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white p-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:cursor-not-allowed transform hover:scale-105 disabled:hover:scale-100"
          >
            <Search size={24} className={isLoading ? "animate-pulse" : ""} />
          </button>
        </div>

        {/* Helper text */}
        <p className="text-center text-gray-500 mt-4 text-sm font-medium">
          Press Enter or click search to find recipes
        </p>
      </div>
    </form>
  );
}

export default SearchBar;

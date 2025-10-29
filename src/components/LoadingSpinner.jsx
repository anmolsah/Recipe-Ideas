import { ChefHat, Sparkles } from "lucide-react";

// LoadingSpinner component for search loading state
function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      {/* Animated cooking scene */}
      <div className="relative mb-8">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full blur-xl opacity-30 animate-pulse"></div>

        {/* Main chef hat */}
        <div className="relative bg-white rounded-full p-6 shadow-xl">
          <ChefHat className="text-teal-600 animate-bounce" size={64} />
        </div>

        {/* Floating sparkles */}
        <Sparkles
          className="absolute -top-2 -right-2 text-yellow-400 animate-ping"
          size={24}
        />
        <Sparkles
          className="absolute -bottom-1 -left-3 text-blue-400 animate-ping animation-delay-300"
          size={20}
        />
        <Sparkles
          className="absolute top-1/2 -right-4 text-teal-400 animate-ping animation-delay-700"
          size={16}
        />
      </div>

      {/* Loading text with typing animation */}
      <div className="text-center">
        <p className="text-gray-700 text-xl font-semibold mb-2">
          Cooking up something delicious...
        </p>
        <p className="text-gray-500 text-lg">
          Searching our recipe collection
          <span className="animate-pulse">...</span>
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mt-6">
        <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce animation-delay-200"></div>
        <div className="w-3 h-3 bg-indigo-400 rounded-full animate-bounce animation-delay-400"></div>
      </div>
    </div>
  );
}

export default LoadingSpinner;

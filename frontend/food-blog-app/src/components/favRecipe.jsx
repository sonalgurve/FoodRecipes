import React from "react";

const favRecipes = [
  {
    id: 1,
    title: "Creamy Garlic Chicken",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
    description: "Creamy, delicious and full of rich garlic flavor.",
    time: "30 Minutes",
  },
  {
    id: 2,
    title: "Fresh Vegetable Salad",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    description: "Healthy, fresh and colorful salad for every meal.",
    time: "15 Minutes",
  },
  {
    id: 3,
    title: "Delicious Pasta",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    description: "Tasty homemade pasta with a creamy sauce.",
    time: "25 Minutes",
  },
];

const FavRecipe = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      {/* Page Heading */}
      <div className="text-center mb-10">
      

        <p className="text-gray-500 mt-3 text-sm">
          All your loved recipes in one place.
        </p>
      </div>

      {/* Recipe Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {favRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
          >
            <div className="relative">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-52 object-cover"
              />

              <button className="absolute top-4 right-4 bg-white text-red-500 rounded-full w-10 h-10 shadow flex items-center justify-center text-xl">
                ♥
              </button>
            </div>

            <div className="p-5">
              <div className="text-orange-500 text-sm mb-2">
                ⏱ {recipe.time}
              </div>

              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {recipe.title}
              </h2>

              <p className="text-gray-500 text-sm leading-6">
                {recipe.description}
              </p>

              <button className="mt-5 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-medium transition">
                View Recipe →
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default FavRecipe;

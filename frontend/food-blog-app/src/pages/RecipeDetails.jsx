import React from "react";

const RecipeDetails = () => {
  // Sample Recipe Data
  const recipe = {
    title: "Creamy Garlic Chicken",
    ingredients: "Chicken, Butter, Garlic, Cream, Salt, Black Pepper, Herbs",
    instructions: `1. Wash and clean the chicken properly.

2. Add salt, black pepper and herbs to the chicken.

3. Heat butter in a pan and add chopped garlic.

4. Add chicken and cook until golden brown.

5. Pour fresh cream and mix everything well.

6. Cook for 10 minutes until the sauce becomes creamy.

7. Serve hot with rice or bread.`,
    time: "30 Minutes",
    coverImage:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=1000",
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Small Banner */}
      <div className="bg-orange-50 py-8 text-center">
        <p className="text-orange-500 text-sm font-medium">
          Food Recipes / Recipe Details
        </p>

        <h1 className="text-3xl font-bold text-gray-800 mt-2">
          Recipe <span className="text-orange-500">Details</span>
        </h1>
      </div>

      {/* Recipe Content */}
      <div className="max-w-6xl mx-auto px-5 py-12">

        {/* Image */}
        <div className="rounded-3xl overflow-hidden">
          <img
            src={recipe.coverImage}
            alt={recipe.title}
            className="w-full h-72 md:h-[450px] object-cover"
          />
        </div>

        {/* Title and Time */}
        <div className="mt-8">
          <div className="flex items-center gap-3 text-orange-500 text-sm">
            <span>🍳 Homemade Recipe</span>
            <span>•</span>
            <span>⏱ {recipe.time}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-4">
            {recipe.title}
          </h1>

          <p className="text-gray-500 mt-3">
            Prepare this delicious recipe at home and enjoy a wonderful meal
            with your family.
          </p>
        </div>

        {/* Ingredients and Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">

          {/* Ingredients */}
          <div className="bg-white rounded-2xl shadow-sm p-7">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Ingredients
            </h2>

            <ul className="space-y-4">
              {recipe.ingredients.split(",").map((item, index) => (
                <li key={index} className="flex gap-3 text-gray-600">
                  <span className="text-orange-500">✓</span>
                  {item.trim()}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm p-7">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Cooking Instructions
            </h2>

            <div className="space-y-5">
              {recipe.instructions.split("\n\n").map((step, index) => (
                <div key={index} className="flex gap-4">
                  <span className="bg-orange-100 text-orange-600 w-9 h-9 rounded-full flex items-center justify-center font-bold shrink-0">
                    {index + 1}
                  </span>

                  <p className="text-gray-600 leading-7 pt-1">
                    {step.replace(/^\d+\.\s*/, "")}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Back Button */}
        <div className="text-center mt-12">
          <a
            href="/recipes"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            ← Back to Recipes
          </a>
        </div>

      </div>
    </div>
  );
};

export default RecipeDetails;
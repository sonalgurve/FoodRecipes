
import { useLoaderData } from "react-router-dom";
import { useState } from "react";

export default function RecipeCards({ limit }) {
  const { recipes } = useLoaderData();
  const allrecipes = limit
  ? recipes?.slice(-limit).reverse()
  : recipes;

    const [favourites, setFavourites] = useState([]);

  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };
  console.log(allrecipes);

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Popular Recipes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {
            allrecipes?.map((recipe, index) => {
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
                >
                  <div className="relative">
                     <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
                alt={recipe.title}
                className="w-full h-52 object-cover"
              />
               <button
                  onClick={() => toggleFavourite(recipe._id)}
                  className="absolute top-4 right-4 bg-white rounded-full w-11 h-11 flex items-center justify-center shadow-md hover:scale-110 transition"
                >
                  <i
                    className={`fa-solid fa-heart text-xl ${
                      favourites.includes(recipe._id)
                        ? "text-red-500"
                        : "text-gray-400"
                    }`}
                  ></i>
                </button>

                  </div>
              

                  <div className="p-6">
                  

                    <h3 className="text-xl font-bold text-gray-900">
                      {recipe.title}
                    </h3>

                    <p className="text-sm text-orange-500 font-medium mt-3">
                      Ingredients
                    </p>

                    <p className="text-gray-600 text-sm mt-1">
                      {recipe.ingredients}
                    </p>

                  
                    <p className="text-gray-500 text-sm mt-3 leading-6">
                   <i class="fa-brands fa-readme text-black"></i>   {recipe.instructions}
                    </p>

                    <p className="text-gray-500 text-sm mt-3 leading-6">
                    <i class="fa-solid fa-clock text-black"></i>  {recipe.time}
                    </p>

                    <div className="flex justify-end mt-5">
                      <a href="/RecipeDetails">
                        <button className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition">
                          View More →
                        </button>
                      </a>
                    </div>

                  </div>
                </div>
              )
            })
          }

        </div>
      </div>
    </section>
  );
}

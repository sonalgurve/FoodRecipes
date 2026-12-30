
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const favRecipe = () => {
  const navigate = useNavigate();

  const [favRecipes, setFavRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // Fetch Favourite Recipes
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchFavourites = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/favorite",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          const recipes = data.favorites.map(
            (item) => item.recipe
          );

          setFavRecipes(recipes);
        } else {
          console.log(data.message);
        }

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavourites();
  }, [token, navigate]);

  // Remove Favourite
  const removeFavourite = async (recipeId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/favorite/${recipeId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setFavRecipes((prev) =>
          prev.filter((recipe) => recipe._id !== recipeId)
        );
      } else {
        console.log(data.message);
      }

    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading favourites...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          My Favourite Recipes ❤️
        </h1>

        <p className="text-gray-500 mt-3 text-sm">
          All your loved recipes in one place.
        </p>
      </div>

      {favRecipes.length === 0 ? (

        <div className="text-center py-20">
          <i className="fa-regular fa-heart text-5xl text-gray-300"></i>

          <h2 className="text-xl font-bold text-gray-700 mt-5">
            No Favourite Recipes Yet
          </h2>

          <p className="text-gray-500 mt-2">
            Add your favourite recipes and enjoy them here.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600"
          >
            Explore Recipes →
          </button>
        </div>

      ) : (

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {favRecipes.map((recipe) => (
            <div
              key={recipe._id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
            >

              <div className="relative">

                <img
                  src={`http://localhost:5000/uploads/${recipe.coverImage}`}
                  alt={recipe.title}
                  className="w-full h-52 object-cover"
                />

                <button
                  onClick={() => removeFavourite(recipe._id)}
                  className="absolute top-4 right-4 bg-white text-red-500 rounded-full w-10 h-10 shadow flex items-center justify-center text-xl"
                >
                  <i className="fa-solid fa-heart"></i>
                </button>

              </div>

              <div className="p-5">

                <div className="text-orange-500 text-sm mb-2">
                  <i className="fa-solid fa-clock"></i>
                  {" "}{recipe.time}
                </div>

                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {recipe.title}
                </h2>

                <p className="text-gray-500 text-sm leading-6">
                  {recipe.ingredients}
                </p>

                <p className="text-gray-500 text-sm leading-6 mt-3">
                  {recipe.instructions}
                </p>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default favRecipe;


import { useLoaderData, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function RecipeCards({ limit }) {
  const { recipes } = useLoaderData();
  const navigate = useNavigate();

  const allrecipes = limit
    ? recipes?.slice(-limit).reverse()
    : recipes;

  const [favourites, setFavourites] = useState([]);
  const [loadingFav, setLoadingFav] = useState(false);

  const token = localStorage.getItem("token");

  // Fetch existing favourites
  useEffect(() => {
    if (!token) return;

    const getFavourites = async () => {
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
          const ids = data.favorites.map(
            (item) => item.recipe._id
          );

          setFavourites(ids);
        }
      } catch (error) {
        console.log(error);
      }
    };

    getFavourites();
  }, [token]);

  // Add or Remove Favourite
  const toggleFavourite = async (recipeId) => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (loadingFav) return;

    setLoadingFav(true);

    try {
      const isFavourite = favourites.includes(recipeId);

      const response = await fetch(
        isFavourite
          ? `http://localhost:5000/favorite/${recipeId}`
          : "http://localhost:5000/favorite",
        {
          method: isFavourite ? "DELETE" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          ...(!isFavourite && {
            body: JSON.stringify({ recipeId }),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      setFavourites((prev) =>
        isFavourite
          ? prev.filter((id) => id !== recipeId)
          : [...prev, recipeId]
      );

    } catch (error) {
      console.log(error);
    } finally {
      setLoadingFav(false);
    }
  };

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Popular Recipes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {allrecipes?.map((recipe) => (
            <div
              key={recipe._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <div className="relative">

                <img
                  src={`http://localhost:5000/uploads/${recipe.coverImage}`}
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
                  <i className="fa-brands fa-readme text-black"></i>
                  {" "}{recipe.instructions}
                </p>

                <p className="text-gray-500 text-sm mt-3 leading-6">
                  <i className="fa-solid fa-clock text-black"></i>
                  {" "}{recipe.time}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

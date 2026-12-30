import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function MyRecipes() {
    
const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this recipe?"
    );

    if (!confirmDelete) return;

    try {
        const token = localStorage.getItem("token");

        await axios.delete(
            `http://localhost:5000/recipe/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setRecipes((prevRecipes) =>
            prevRecipes.filter((recipe) => recipe._id !== id)
        );

        alert("Recipe deleted successfully ❤️");

    } catch (error) {
        alert(error.response?.data?.message || "Delete failed");
    }
};

  useEffect(() => {
    const fetchMyRecipes = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/recipe/my-recipes",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setRecipes(response.data.recipes);
      } catch (error) {
        console.log("Error fetching my recipes", error);
      }
    };

    fetchMyRecipes();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Recipes
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your delicious recipes here.
          </p>
        </div>

       <div className="bg-white rounded-2xl shadow-lg overflow-x-auto border border-gray-100">

  <table className="w-full min-w-[1100px] text-left border-collapse">

    <thead className="bg-orange-500 text-white">
      <tr>
        <th className="px-5 py-4 rounded-tl-xl">Image</th>
        <th className="px-5 py-4">Title</th>
        <th className="px-5 py-4">Ingredients</th>
        <th className="px-5 py-4">Instructions</th>
        <th className="px-5 py-4">Time</th>
        <th className="px-5 py-4 rounded-tr-xl">Action</th>
      </tr>
    </thead>

    <tbody>
      {recipes.map((recipe) => (
        <tr
          key={recipe._id}
          className="border-b border-gray-100 hover:bg-orange-50 transition"
        >

          <td className="px-5 py-4">
            <img
              src={`http://localhost:5000/uploads/${recipe.coverImage}`}
              alt={recipe.title}
              className="w-24 h-20 object-cover rounded-xl shadow-sm"
            />
          </td>

          <td className="px-5 py-4 font-semibold text-gray-800 min-w-[180px]">
            {recipe.title}
          </td>

          <td className="px-5 py-4 text-sm text-gray-600 min-w-[250px] whitespace-normal leading-6">
            {recipe.ingredients}
          </td>

          <td className="px-5 py-4 text-sm text-gray-600 min-w-[280px] whitespace-normal leading-6">
            {recipe.instructions}
          </td>

          <td className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap">
            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
              {recipe.time}
            </span>
          </td>

          <td className="px-5 py-4">
            <div className="flex items-center gap-2">

              <button
  onClick={() => navigate(`/edit-recipe/${recipe._id}`)}
  className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
>
  Edit
</button>

            <button
    onClick={() => handleDelete(recipe._id)}
    className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition"
>
    Delete
</button>

            </div>
          </td>

        </tr>
      ))}
    </tbody>

  </table>
</div>

      </div>
    </div>
  );
}
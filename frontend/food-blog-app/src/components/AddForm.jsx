
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function AddForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const [recipe, setRecipe] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    time: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch existing recipe for edit
  useEffect(() => {
    if (isEdit) {
      const fetchRecipe = async () => {
        try {
          const res = await axios.get(
            `http://localhost:5000/recipe/${id}`
          );

          const data = res.data.recipe;

          setRecipe({
            title: data.title,
            ingredients: data.ingredients,
            instructions: data.instructions,
            time: data.time || ""
          });

          if (data.coverImage) {
            setPreview(
              `http://localhost:5000/uploads/${data.coverImage}`
            );
          }

        } catch (error) {
          alert("Recipe not found");
          navigate("/my-recipes");
        }
      };

      fetchRecipe();
    }
  }, [id]);

  const handleChange = (e) => {
    setRecipe({
      ...recipe,
      [e.target.name]: e.target.value
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", recipe.title);
    formData.append("ingredients", recipe.ingredients);
    formData.append("instructions", recipe.instructions);
    formData.append("time", recipe.time);

    if (image) {
      formData.append("coverImage", image);
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (isEdit) {
        await axios.put(
          `http://localhost:5000/recipe/${id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Recipe updated successfully ❤️");

      } else {
        await axios.post(
          "http://localhost:5000/recipe",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Recipe added successfully ❤️");
      }

      navigate("/my-recipes");

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Recipe save failed");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 py-12 px-4">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        <div className="bg-orange-500 text-white px-8 py-10">

          <p className="text-orange-100 font-medium mb-2">
            FOOD RECIPES
          </p>

          <h1 className="text-4xl font-bold">
            {isEdit ? "Edit Your Recipe" : "Share Your Recipe"}
          </h1>

          <p className="mt-3 text-orange-100">
            {isEdit
              ? "Update your recipe details."
              : "Add your favourite dish and inspire others to cook."}
          </p>

        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">

          {/* Recipe Title */}
          <div>
            <label className="block font-semibold text-gray-800 mb-2">
              Recipe Name
            </label>

            <input
              type="text"
              name="title"
              value={recipe.title}
              onChange={handleChange}
              placeholder="e.g. Spicy Chicken Wings"
              className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
              required
            />
          </div>

          {/* Ingredients */}
          <div>
            <label className="block font-semibold text-gray-800 mb-2">
              Ingredients
            </label>

            <textarea
              name="ingredients"
              value={recipe.ingredients}
              onChange={handleChange}
              placeholder="Enter ingredients..."
              rows="4"
              className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
              required
            />
          </div>

          {/* Instructions */}
          <div>
            <label className="block font-semibold text-gray-800 mb-2">
              Cooking Instructions
            </label>

            <textarea
              name="instructions"
              value={recipe.instructions}
              onChange={handleChange}
              placeholder="Explain the cooking steps..."
              rows="5"
              className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className="block font-semibold text-gray-800 mb-2">
              Cooking Time
            </label>

            <input
              type="text"
              name="time"
              value={recipe.time}
              onChange={handleChange}
              placeholder="e.g. 30 Minutes"
              className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block font-semibold text-gray-800 mb-3">
              Recipe Cover Photo
            </label>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-orange-300 bg-orange-50 rounded-2xl p-6 cursor-pointer hover:bg-orange-100 transition">

              {preview ? (
                <img
                  src={preview}
                  alt="Recipe Preview"
                  className="w-full h-64 object-cover rounded-xl"
                />
              ) : (
                <>
                  <span className="text-4xl mb-3">📸</span>

                  <p className="font-semibold text-orange-600">
                    Upload Recipe Photo
                  </p>

                  <p className="text-gray-500 text-sm mt-2">
                    Click here to select an image
                  </p>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden"
                required={!isEdit}
              />
            </label>

            {isEdit && (
              <p className="text-gray-500 text-sm mt-2">
                Select a new image only if you want to change the existing photo.
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading
              ? "Saving Recipe..."
              : isEdit
                ? "Update Recipe →"
                : "Publish Recipe →"}
          </button>

        </form>
      </div>
    </div>
  );
}

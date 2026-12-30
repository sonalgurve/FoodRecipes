import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/home.jsx'
import Recipes from './pages/recipes'
import Footer from './components/Footer.jsx'
import Favourites from './pages/favourites.jsx'
import Login from './pages/login.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import RecipeDetails from './pages/RecipeDetails.jsx'
import axios from 'axios'
import ProtectedRoute from './pages/ProtectedRoute.jsx';
import Addfoodrecipe from './pages/Addfoodrecipe.jsx'
import MyRecipe from './pages/myRecipe.jsx'
const getRecipes = async () => {
  const response = await axios.get("http://localhost:5000/recipe");
  return response.data;
};

const router = createBrowserRouter([
  {
    path: "/", 
    element: <Header />,
    children: [
      { index: true, element: <Home />, loader: getRecipes },
         { path: "recipes", element: <Recipes />, loader: getRecipes },
      { path: "login", element: <Login /> },

      {
        element: <ProtectedRoute />,
        children: [
       
          { path: "favourites", element: <Favourites /> },
          { path: "recipe/:id", element: <RecipeDetails /> },
          { path: "add-recipe", element: <Addfoodrecipe/> },
          {path: "my-recipes", element: <MyRecipe/>},
          { path: "edit-recipe/:id", element: <Addfoodrecipe /> },
        ]
      },

      { path: "*", element: <ErrorPage /> }
    ]
  }
])

export default function App() {
  return <RouterProvider router={router} />
}
import React from 'react'
import {createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/home.jsx'
import Recipes from './pages/recipes'
import Footer from './components/Footer.jsx'
import Favourites from './pages/favourites.jsx'
import Login from './pages/login.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import RecipeDetails from './pages/RecipeDetails.jsx'
import axios from 'axios'

 const getRecipes = async () => {
   let allRecipes = []
    await axios.get("http://localhost:5000/recipe").then(response => {
      allRecipes = response.data;
    })
    return allRecipes;
  };
  
const router = createBrowserRouter([
  {path:"/", element:<Header/>, children:[
    {path:"/", element:<Home/>, loader:getRecipes},
    {path:"/recipes", element:<Recipes/>, loader:getRecipes},
    {path:"/favourites", element:<Favourites/>},
    {path:"/login", element:<Login/>},
    {path:"/recipe/:id", element:<RecipeDetails/>},
    {path:"*", element:<ErrorPage/>}
  ]}
])


export default function App() {

  return (
    <>
    <RouterProvider router={router}></RouterProvider>
  
    </>
  )
}

import React from 'react'
import { Outlet } from 'react-router-dom';


export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">

        {/* Left Side - Logo */}
        <div className="text-2xl font-bold text-orange-500">
          Food<span className="text-gray-900">Recipes</span>
        </div>

        {/* Right Side - Navigation */}
        <nav className="flex items-center gap-8">

          <a href="/" className="text-gray-700 hover:text-orange-500 transition">
            Home
          </a>

          <a href="/recipes" className="text-gray-700 hover:text-orange-500 transition">
            Recipes
          </a>

          <a href="/favourites" className="text-gray-700 hover:text-orange-500 transition">
            Favourite
          </a>

         <a href="/login">
          <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
            Login
          </button>
          </a>

        </nav>
      </div>
      <Outlet></Outlet>
    </header>
    
  );
}

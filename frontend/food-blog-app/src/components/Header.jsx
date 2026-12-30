import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom';


export default function Header() {
   const navigate = useNavigate();
  const isLogin = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };
  const user = JSON.parse(localStorage.getItem("user"));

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
           <a href="/my-recipes" className="text-gray-700 hover:text-orange-500 transition">
            My Recipes
          </a>
          {user && (
  <span className="text-orange-500 font-semibold">
    Hi, {user.username} 👋
  </span>
)}

          {isLogin ? (
            
              <button onClick={handleLogout}
                className="bg-orange-500 text-white px-5 py-2 rounded-full">
                Logout
              </button>
            ) : (
              <Link to="/login">
                <button className="bg-orange-500 text-white px-5 py-2 rounded-full">
                  Login
                </button>
              </Link>
            )}

        </nav>
      </div>
      <Outlet></Outlet>
    </header>
    
  );
}

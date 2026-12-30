import React from 'react'

export default function Hero() {
  return (
    <>
       <section className="min-h-screen bg-white flex items-center justify-center p-5">

      <div className="max-w-7xl w-full grid md:grid-cols-2 overflow-hidden rounded-3xl shadow-lg">

        {/* Left Content */}
        <div className="bg-[#e5f8fc] p-8 md:p-12 flex flex-col justify-center">

          {/* Badge */}
          <span className="bg-white rounded-full px-4 py-2 text-sm w-fit shadow-sm">
            🍲 Hot Recipes
          </span>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6 leading-tight">
            Spicy delicious
            <br />
            Chicken Wings
          </h1>

          {/* Description */}
          <p className="text-gray-500 mt-5 leading-7">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          {/* Recipe Info */}
          <div className="flex gap-3 mt-6">
            <span className="bg-[#d8eef2] px-4 py-2 rounded-full text-sm">
              ⏱ 30 Minutes
            </span>

            <span className="bg-[#d8eef2] px-4 py-2 rounded-full text-sm">
              🍴 Chicken
            </span>
          </div>

          {/* Author & Button */}
          <div className="flex flex-wrap items-center justify-between gap-5 mt-10">

            <div>
              <h4 className="font-semibold text-gray-800">
                Kathryn Murphy
              </h4>
              <p className="text-gray-500 text-sm mt-1">
                12 November 2021
              </p>
            </div>

          <a href="/add-recipe">
            <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
              Share Your Recipe →
            </button>
          </a>

          </div>
        </div>

        {/* Right Image */}
        <div className="relative min-h-[350px]">

          <img
            src="https://images.unsplash.com/photo-1527477396000-e27163b481c2"
            alt="Spicy Chicken Wings"
            className="w-full h-full object-cover"
          />

          {/* Circular Badge */}
          <div className="absolute top-8 left-8 bg-black text-white rounded-full w-20 h-20 flex items-center justify-center text-xs text-center font-bold border-4 border-white">
            100%<br />Fresh
          </div>

        </div>

      </div>

    </section>
    </>
  )
}

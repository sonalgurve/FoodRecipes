import React from "react";

const Banner = () => {
  return (
    <section className="bg-orange-50 py-10 px-6 text-center">
      <p className="text-orange-500 font-medium text-sm mb-2">
        Discover Delicious Food
      </p>

      <h1 className="text-3xl font-bold text-gray-800">
        Our <span className="text-orange-500">Recipes</span>
      </h1>

      <p className="text-gray-500 text-sm mt-3">
        Find your favorite recipes and make every meal special.
      </p>
    </section>
  );
};

export default Banner;
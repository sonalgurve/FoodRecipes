import React from "react";

const ErrorPage = () => {
  return (
    <section className="min-h-screen bg-orange-50 flex items-center justify-center px-6">

      <div className="text-center max-w-lg">

        <h1 className="text-9xl font-extrabold text-orange-500">
          404
        </h1>

        <h2 className="text-3xl font-bold text-gray-800 mt-5">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-500 mt-4 leading-7">
          The page you are looking for doesn't exist or
          may have been moved. Let's get you back to something delicious!
        </p>

        <a
          href="/"
          className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition"
        >
          ← Back to Home
        </a>

      </div>

    </section>
  );
};

export default ErrorPage;

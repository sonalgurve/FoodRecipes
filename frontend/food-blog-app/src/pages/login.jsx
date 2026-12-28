import React from "react";

const Login = () => {
  return (
    <section className="min-h-screen bg-orange-50 flex items-center justify-center px-5 py-12">

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-lg overflow-hidden">

        {/* Login Form */}
        <div className="p-8 md:p-12">
          <p className="text-orange-500 font-semibold text-sm mb-3">
            Welcome Back!
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Login
          </h2>

          <p className="text-gray-500 text-sm mb-8">
            Login to explore your favorite recipes.
          </p>

          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div className="text-right">
              <a href="#" className="text-sm text-orange-500">
                Forgot Password?
              </a>
            </div>

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition">
              Login
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-6 text-center">
            Don't have an account?{" "}
            <span className="text-orange-500 font-semibold cursor-pointer">
              Register Now
            </span>
          </p>
        </div>

        {/* Registration Form */}
        <div className="p-8 md:p-12 bg-orange-100">
          <p className="text-orange-500 font-semibold text-sm mb-3">
            Join Our Community
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Create Account
          </h2>

          <p className="text-gray-500 text-sm mb-8">
            Create your account and save delicious recipes.
          </p>

          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Create password"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <button className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-xl font-semibold transition">
              Create Account
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-6 text-center">
            Join us and discover something delicious!
          </p>
        </div>

      </div>
    </section>
  );
};

export default Login;
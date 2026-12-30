import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';


const Login = () => {
const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
  email: "",
  password: ""
});

const [signupData, setSignupData] = useState({
  username: "",
  email: "",
  password: ""
});

const [signupMsg, setSignupMsg] = useState("");
const [loginMsg, setLoginMsg] = useState("");

const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const res = await axios.post("http://localhost:5000/login", loginData);

        const data = res.data;

        if (data.token) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login successful!");
            
        } else {
            alert(data.message);
        }
if (data.token) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  navigate("/");
}
    } catch (error) {
    setLoginMsg(
        error.response?.data?.message || "Login failed"
    );
}
};

const handleSignup = async (e) => {
    e.preventDefault();

    setSignupMsg("");

    try {
        const res = await axios.post(
            "http://localhost:5000/signup",
            signupData
        );

        const data = res.data;

        if (data.token) {
            setSignupMsg("Account created successfully!");
        } else {
            setSignupMsg(data.message);
        }

    } catch (error) {
        setSignupMsg(
            error.response?.data?.message || "Signup failed"
        );
    }
};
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

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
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
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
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
            {loginMsg && (
    <p className="text-sm text-center mt-3 text-red-500">
        {loginMsg}
    </p>
)}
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

          <form  onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={signupData.username}
                onChange={(e) =>
                  setSignupData({ ...signupData, username: e.target.value })
                }
                placeholder="Enter your name"
                name="fullname"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={signupData.email}
                onChange={(e) =>
                  setSignupData({ ...signupData, email: e.target.value })
                }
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
                name="password"
                value={signupData.password}
                onChange={(e) =>
                  setSignupData({ ...signupData, password: e.target.value })
                }
                placeholder="Create password"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <button className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-xl font-semibold transition">
              Create Account
            </button>
            {signupMsg && (
    <p className="text-sm text-center mt-3 text-red-500">
        {signupMsg}
    </p>
)}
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
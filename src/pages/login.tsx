import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUsername, setError, loginSuccess } from "../store/authSlice";
import type { RootState } from "../store";

const FAKE_USER = { username: "admin", password: "1234" };

export default function Login() {
  const username = useSelector((state: RootState) => state.auth.username);
  const error = useSelector((state: RootState) => state.auth.error);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!username || !password) {
      dispatch(setError("Please fill in all fields."));
      return;
    }
    if (username !== FAKE_USER.username || password !== FAKE_USER.password) {
      dispatch(setError("Invalid username or password."));
      return;
    }
    localStorage.setItem("isLoggedIn", "true");
    dispatch(loginSuccess());
    navigate("/");
  };

  return (
    <div className="flex min-h-screen">
      <div className="flex flex-col justify-center items-start w-full md:w-1/2 bg-white p-10 md:p-20">
        <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
        <p className="text-gray-600 mb-8">
          Sign in to your account to continue
        </p>

        <form onSubmit={handleSubmit} className="w-full">
          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Username
            </label>
            <input
              type="text"
              placeholder="you@example.com"
              value={username}
              onChange={(e) => dispatch(setUsername(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>

      <div className="hidden md:flex w-1/2 bg-gray-50 items-center justify-center">
        <img
          src="./login.jpg"
          alt="Login Illustration"
          className="w-3/4 h-auto"
        />
      </div>
    </div>
  );
}

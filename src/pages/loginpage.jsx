
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import API_URL from "../services/api";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        setLoading(false);
      } else if (data.user.role !== role) {
        setError("Selected role does not match your account.");
        setLoading(false);
      } else {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        window.dispatchEvent(new Event("authChanged"));

        if (data.user.role === "guide") {
          navigate("/guide-dashboard");
        } else if (data.user.role === "patient") {
          navigate("/patient-dashboard");
        }
      }
    } catch {
      setError("Unable to connect to server. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-red-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 sm:p-8 shadow-lg">

        <h1 className="mb-2 text-center text-2xl sm:text-3xl font-bold text-gray-900">
          Welcome Back
        </h1>

        <p className="mb-6 sm:mb-8 text-center text-xs sm:text-sm text-gray-500">
          Login to your MediCare Connect account
        </p>

        {location.state && location.state.registered && (
          <p className="mb-4 text-center text-sm text-green-600">
            Registration successful! Please login.
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-3 pr-12 text-sm sm:text-base outline-none focus:border-red-500"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-red-600"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Login As
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500"
              required
            >
              <option value="">Select your role</option>
              <option value="guide">Guide</option>
              <option value="patient">Patient</option>
            </select>
          </div>

          {error && (
            <p className="text-sm text-red-600 break-words">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="mt-5 sm:mt-6 text-center text-xs sm:text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="cursor-pointer font-semibold text-red-600 hover:underline">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default LoginPage;

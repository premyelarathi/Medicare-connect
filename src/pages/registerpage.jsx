
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import API_URL from "../services/api";

function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const checks = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "One uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "One lowercase letter", valid: /[a-z]/.test(password) },
    { label: "One number", valid: /[0-9]/.test(password) },
    { label: "One special character", valid: /[^A-Za-z0-9]/.test(password) }
  ];

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!checks.every((check) => check.valid)) {
      setError("Please create a strong password.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL.replace(/\/+$/, "")}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          password,
          role
        })
      });

      const result = await response.text();
      let data = {};

      try {
        data = JSON.parse(result);
      } catch {
        data = { message: result };
      }

      if (!response.ok) {
        setError(data.message || `Registration failed. Status: ${response.status}`);
        return;
      }

      navigate("/login", { state: { registered: true } });

    } catch (error) {
      console.error("Registration Error:", error);
      setError("Unable to connect to server. Check your internet connection or server configuration.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-red-50 px-3 py-8 sm:px-6 sm:py-12">

      <div className="w-full max-w-md rounded-2xl bg-white p-5 sm:p-8 shadow-lg">

        <h1 className="mb-2 text-center text-2xl sm:text-3xl font-bold text-gray-900">
          Create Account
        </h1>

        <p className="mb-6 sm:mb-8 text-center text-xs sm:text-sm text-gray-500">
          Join MediCare Connect
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <div className="flex w-full">
              <span className="flex items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 px-3 sm:px-4 text-sm sm:text-base text-gray-600">
                +91
              </span>
              <input
                type="tel"
                placeholder="Enter 10-digit number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                pattern="[6-9][0-9]{9}"
                maxLength="10"
                className="min-w-0 flex-1 rounded-r-lg border border-gray-300 px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

            {password && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {checks.map((check) => (
                  <p
                    key={check.label}
                    className={`text-xs ${check.valid ? "text-green-600" : "text-gray-500"}`}
                  >
                    {check.valid ? "✓" : "○"} {check.label}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-3 pr-12 text-sm sm:text-base outline-none focus:border-red-500"
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-red-600"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Register As
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500"
              required
            >
              <option value="" disabled>Select your role</option>
              <option value="guide">Guide</option>
              <option value="patient">Patient</option>
            </select>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 break-words">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full cursor-pointer rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Create Account"}
          </button>

        </form>

        <p className="mt-5 sm:mt-6 text-center text-xs sm:text-sm text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="cursor-pointer font-semibold text-red-600 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default RegisterPage;

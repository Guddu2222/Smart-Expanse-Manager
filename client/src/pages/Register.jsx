import React, { useState, useContext } from "react";
import authBg from "../assets/authBg.png";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import { toast } from "react-toastify";

import Logo from "../components/common/Logo";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("role", "owner");

      await register(formData);
      navigate("/verify-email", { state: { email } });
    } catch (error) {
      toast.error(error.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-full h-screen flex items-center justify-center p-4"
      style={{
        backgroundImage: `url(${authBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Glass Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl px-8 py-10 border border-white/10 flex flex-col items-center">
        {/* Logo */}
        <div className="mb-6 cursor-pointer" onClick={() => navigate('/')}>
          <Logo showSubtitle={true} />
        </div>

        <h2 className="text-xl font-semibold text-center text-white mb-6">
          Create Your Account
        </h2>

        <form className="space-y-5" onSubmit={handleSignUp}>
        
          <input
            type="text"
            placeholder="Enter your Name"
            className="w-full bg-transparent border border-white/40 rounded-full px-5 py-3 text-white placeholder-white/70 focus:outline-none focus:border-blue-400 transition"
            required
            onChange={(e) => setName(e.target.value)}
            value={name}
          />

          <input
            type="email"
            placeholder="Email address"
            className="w-full bg-transparent border border-white/40 rounded-full px-5 py-3 text-white placeholder-white/70 focus:outline-none focus:border-blue-400 transition"
            required
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />

          {/* Password Field */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-6 py-3 rounded-full bg-transparent border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-blue-400 transition"
              required
              onChange={(e) => setPassword(e.target.value)}
              value={password} 
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70 cursor-pointer select-none text-xl"
            >
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-gray-900 py-3 rounded-full font-semibold hover:bg-blue-400 hover:text-white transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-white/70 text-sm mt-6">
          Already have an account?{" "}
          <span 
            className="text-blue-400 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;

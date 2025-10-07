import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "react-toastify";

const LoginModal = ({ closeModal }) => {
  const { login, signup, updateUserProfile } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || (isSignup && !displayName)) {
      toast.error("Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      if (isSignup) {
        await signup(email, password);
        if (displayName) await updateUserProfile({ displayName });
        toast.success("Account created successfully!");
      } else {
        await login(email, password);
        toast.success("Logged in successfully!");
      }
      closeModal();
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gradient-to-r from-orange-400 via-orange-600 to-purple-700 p-6 rounded-xl w-[90%] max-w-md relative shadow-xl">
        <h2 className="text-3xl font-bold text-white mb-4 text-center">{isSignup ? "Sign Up" : "Login"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignup && (
            <input
              type="text"
              placeholder="Display Name"
              className="p-3 rounded bg-gray-900 text-white focus:outline-none border border-gray-700"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded bg-gray-900 text-white focus:outline-none border border-gray-700"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-gray-900 text-white focus:outline-none border border-gray-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-white text-purple-700 font-bold py-2 rounded-lg shadow-md hover:shadow-xl transition"
          >
            {loading ? "Processing..." : isSignup ? "Sign Up" : "Login"}
          </button>
        </form>
        <p className="text-gray-200 mt-4 text-center">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            className="text-yellow-300 cursor-pointer font-semibold"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </span>
        </p>
        <button
          onClick={closeModal}
          className="absolute top-3 right-3 text-white text-2xl font-bold"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default LoginModal;

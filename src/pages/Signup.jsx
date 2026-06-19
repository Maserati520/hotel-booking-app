import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    // Simulate successful registration
    navigate("/login");
  };

  return (
    <div className="font-sans min-h-screen bg-neutral-50 flex flex-col justify-between">
      {/* Simple logo header */}
      <header className="bg-primary text-white py-4 border-b border-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <svg
              className="w-8 h-8 text-accent fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7 14c1.66 0 3-1.34 3-3S8.66 8 7 8s-3 1.34-3 3 1.34 3 3 3zm0-4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm12-3h-8v8H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4zm2 8H11V9h8c1.1 0 2 .9 2 2v2z" />
            </svg>
            <span>StayEasy</span>
          </Link>
          <Link to="/" className="text-sm hover:underline">
            Back to home
          </Link>
        </div>
      </header>

      {/* Auth Main Card */}
      <main className="flex-1 flex items-center justify-center p-4 my-8">
        <div className="bg-white border border-neutral-200 rounded-lg p-8 w-full max-w-[420px] shadow-sm space-y-6">
          <h2 className="text-xl md:text-2xl font-extrabold text-neutral-800">
            Create an account
          </h2>
          
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-800 text-xs p-3 rounded font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none focus:ring-1 focus:ring-accent-blue"
                placeholder="Enter email address"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none focus:ring-1 focus:ring-accent-blue"
                placeholder="Create password"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                }}
                className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none focus:ring-1 focus:ring-accent-blue"
                placeholder="Confirm password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-accent-blue hover:bg-accent-hover text-white py-3 rounded font-bold text-sm transition-colors cursor-pointer mt-2"
            >
              Register
            </button>
          </form>

          {/* Social Auth Mock Buttons */}
          <div className="space-y-4 pt-4 border-t border-neutral-200">
            <p className="text-center text-xs text-neutral-400 font-medium">
              or create account with one of these options
            </p>

            <div className="grid grid-cols-2 gap-3">
              {/* Google */}
              <button
                type="button"
                onClick={() => navigate("/")}
                className="border border-neutral-300 rounded hover:bg-neutral-50 py-2.5 flex items-center justify-center gap-2 text-xs font-bold text-neutral-700 cursor-pointer transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.9h6.69c-.29 1.5-1.14 2.77-2.4 3.61v3h3.86c2.27-2.08 3.59-5.15 3.59-8.44z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3a7.14 7.14 0 0 1-11.75-3.81H.385v3.1A12 12 0 0 0 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M4.32 14.28a7.18 7.18 0 0 1 0-4.56V6.62H.385a12 12 0 0 0 0 10.76l3.935-3.1z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43A11.93 11.93 0 0 0 12 0 12 12 0 0 0 .385 6.62l3.935 3.1c.95-2.85 3.6-4.97 6.68-4.97z"
                  />
                </svg>
                <span>Google</span>
              </button>

              {/* Facebook */}
              <button
                type="button"
                onClick={() => navigate("/")}
                className="border border-neutral-300 rounded hover:bg-neutral-50 py-2.5 flex items-center justify-center gap-2 text-xs font-bold text-neutral-700 cursor-pointer transition-colors"
              >
                <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Facebook</span>
              </button>
            </div>
          </div>

          <div className="pt-2 text-center text-xs text-neutral-500 font-medium">
            Already have an account?{" "}
            <Link to="/login" className="text-accent-blue font-bold hover:underline">
              Sign in here
            </Link>
          </div>
        </div>
      </main>

      {/* Auth Simple Footer */}
      <footer className="bg-neutral-100 text-center py-6 border-t border-neutral-200 text-xs text-neutral-500">
        <p className="mb-2">© 2026 StayEasy. All rights reserved.</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="hover:underline">Privacy Statement</a>
          <a href="#" className="hover:underline">Terms & conditions</a>
        </div>
      </footer>
    </div>
  );
}

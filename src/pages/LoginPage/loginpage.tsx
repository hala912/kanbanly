import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import { Link, useNavigate } from "react-router-dom";

export function LoginTest() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const user = useAuth();
  const handleLogin = () => {
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }
    user.login(email, password).catch((err) => {
      setError(err.message);
    });
  
     navigate("/boards");
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-4"
      style={{
        backgroundImage: "radial-gradient(circle, #1C1B1B 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="w-full max-w-sm overflow-hidden rounded-xl bg-[#1C1B1B] ring-1 ring-neutral-800">
        <div className="h-2 bg-gradient-to-r from-blue-600 to-sky-500" />

        <div className="flex flex-col gap-4 px-6 py-8">
          <div>
            <h1 className="text-2xl font-semibold text-neutral-100">Kanbanly</h1>
            <p className="mt-1 text-sm text-neutral-400">Log in to your boards.</p>
          </div>

          <input
            className="rounded-md border border-neutral-700 bg-[#0A0A0A] px-3 py-2 text-sm text-neutral-100 placeholder-neutral-500 outline-none focus:border-blue-500"
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="rounded-md border border-neutral-700 bg-[#0A0A0A] px-3 py-2 text-sm text-neutral-100 placeholder-neutral-500 outline-none focus:border-blue-500"
            placeholder="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            className="w-full rounded bg-blue-500 py-2 text-white hover:bg-blue-600"
            onClick={handleLogin}
          >
            Log in
          </button>

          <p className="text-center text-sm text-neutral-400">
            No account?{" "}
            <Link to="/signup" className="text-blue-400 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
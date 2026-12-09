import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import { Link, useNavigate } from "react-router-dom";
import { Camera } from "lucide-react";

export default function SignUp() {
  const [name, setUsername] = useState("");
  const [avatar, setAvatar] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const user = useAuth();
  const handlesignupbutton = () => {
    user
      .signup(name, avatar, email, password)
      .then(() => navigate("/")) // or wherever logged-in users land
      .catch((err) => setError(err.message));
  };
  const preview =
    avatar ||
    (name
      ? `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}`
      : "");
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-4"
      style={{
        backgroundImage:
          "radial-gradient(circle, #1C1B1B 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="w-full max-w-sm overflow-hidden rounded-xl bg-[#1C1B1B] ring-1 ring-neutral-800">
        <div className="h-2 bg-gradient-to-r from-blue-600 to-sky-500" />

        <form
          className="flex flex-col gap-4 px-6 py-8"
          onSubmit={(e) => {
            e.preventDefault();
            // Handle sign up logic here
          }}
        >
          <div>
            <h2 className="text-2xl font-semibold text-neutral-100">Sign Up</h2>
            <p className="mt-1 text-sm text-neutral-400">
              Create your Kanbanly account.
            </p>
          </div>

          <div className=" flex items-end gap-4">
            <button
              type="button"
              className="group relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-neutral-200 text-2xl font-semibold text-neutral-600 ring-4 ring-white"
              aria-label="Change profile picture"
              onClick={() => {
                setAvatar(prompt("Enter avatar URL") || "");
              }}
            >
              {avatar ? (
                <img
                  src={avatar}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={preview}
                  alt=""
                  className="h-full w-full object-cover"
                />
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                <Camera className="h-6 w-6 text-white" />
              </span>
            </button>

            <div className="flex flex-col  gap-1">
              <label
                htmlFor="username"
                className="text-xs font-medium uppercase tracking-wide text-neutral-400"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                className="rounded-md border border-neutral-700 bg-[#0A0A0A] px-3 py-2 text-sm text-neutral-100 outline-none focus:border-blue-500"
                value={name}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="text-xs font-medium uppercase tracking-wide text-neutral-400"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              className="rounded-md border border-neutral-700 bg-[#0A0A0A] px-3 py-2 text-sm text-neutral-100 outline-none focus:border-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-xs font-medium uppercase tracking-wide text-neutral-400"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              className="rounded-md border border-neutral-700 bg-[#0A0A0A] px-3 py-2 text-sm text-neutral-100 outline-none focus:border-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full rounded bg-blue-500 py-2 text-white hover:bg-blue-600"
            onClick={handlesignupbutton}
          >
            Sign Up
          </button>

          <p className="text-center text-sm text-neutral-400">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { buildApiUrl, API_ENDPOINTS } from "../../config/api";

const Login = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(buildApiUrl(API_ENDPOINTS.LOGIN), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // ✅ store auth data
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.8 },
      });

      tl.from(".auth-shell", { opacity: 0, y: 30 })
        .from(".auth-field", { opacity: 0, y: 20, stagger: 0.12 }, "-=0.4")
        .from(".auth-cta", { opacity: 0, y: 20 }, "-=0.4")
        .from(".auth-footer", { opacity: 0, y: 10 }, "-=0.5");
    },
    { scope: containerRef }
  );

  return (
    <main className="min-h-screen bg-linear-to-b from-black via-slate-950 to-black text-slate-100 flex items-center justify-center px-4">
      {/* Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-10 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl" />
      </div>

      <div ref={containerRef} className="w-full max-w-md auth-shell">
        {/* Heading */}
        <div className="mb-8 text-center space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Lecture Notes AI
          </div>
          <h1 className="text-2xl font-semibold text-slate-50">
            Welcome back
          </h1>
          <p className="text-sm text-slate-400">
            Log in to access your smart notes, mind maps, and quizzes.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6 shadow-[0_0_50px_rgba(124,58,237,0.3)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="auth-field space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Email
              </label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="auth-field space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Password
              </label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="auth-cta mt-2 inline-flex w-full items-center justify-center rounded-xl bg-linear-to-r from-violet-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-white"
            >
              Log in
            </button>
          </form>

          <p className="mt-5 text-xs text-slate-400 text-center">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-violet-300 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;

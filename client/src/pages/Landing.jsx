import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Header from "../components/common/Header";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Landing = () => {
  const heroRef = useRef(null);
  const featureRef = useRef(null);

  // Hero + illustration intro animation
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

      tl.from(".hero-badge", { opacity: 0, y: -20 })
        .from(".hero-title", { opacity: 0, y: 30 }, "-=0.6")
        .from(".hero-subtitle", { opacity: 0, y: 20 }, "-=0.7")
        .from(".hero-cta", { opacity: 0, y: 20, stagger: 0.15 }, "-=0.7")
        .from(".hero-meta", { opacity: 0, y: 20 }, "-=0.6")
        .from(".hero-flow-item", { opacity: 0, y: 40, stagger: 0.1 }, "-=0.6");
    },
    { scope: heroRef }
  );

  // Features scroll animation
  useGSAP(
    () => {
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: featureRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.7,
        ease: "power2.out",
      });
    },
    { scope: featureRef }
  );

  return (
    <main className="min-h-screen bg-linear-to-b from-black via-slate-950 to-black text-slate-100">
      {/* Hero */}
      <Header />
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/5"
      >
        {/* Glow background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="absolute -bottom-40 -right-32 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-wide hero-badge">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-slate-200">AI-powered study workspace</span>
            </div>

            <div>
              <h1 className="hero-title text-4xl lg:text-5xl font-semibold tracking-tight text-slate-50">
                Turn lectures into <span className="text-violet-400">smart notes</span> in seconds
              </h1>
              <p className="hero-subtitle mt-4 text-lg text-slate-300 max-w-xl">
                Automatically transcribe, summarize, and generate study material from live or recorded lectures so you never miss a concept again.
              </p>
            </div>

            <div className="hero-cta flex flex-wrap gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-violet-500 to-indigo-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:-translate-y-0.5 transition"
              >
                Get Started Free
                <span className="text-xs opacity-80">• under 1 min</span>
              </Link>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/70 bg-slate-900/40 px-5 py-3 text-sm font-medium text-slate-100 hover:border-violet-500/70 hover:bg-slate-900/70 transition"
              >
                Upload Lecture
              </Link>
            </div>

            <div className="hero-meta flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="h-7 w-7 rounded-full bg-linear-to-br from-violet-500 to-indigo-500 border border-black/70" />
                  <div className="h-7 w-7 rounded-full bg-linear-to-br from-emerald-500 to-cyan-500 border border-black/70" />
                  <div className="h-7 w-7 rounded-full bg-linear-to-br from-fuchsia-500 to-rose-500 border border-black/70" />
                </div>
                <span>Trusted by students across CS, Medical & Engineering.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Real‑time transcription & summaries.</span>
              </div>
            </div>
          </div>

          {/* Illustration */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-linear-to-br from-slate-900/80 via-slate-950/90 to-black/90 p-6 shadow-[0_0_60px_rgba(124,58,237,0.25)]">
              <div className="flex items-center justify-between gap-4">
                {["Audio", "Text", "Summary", "Mind Map", "Quiz"].map(
                  (label, i) => (
                    <div
                      key={label}
                      className="hero-flow-item flex-1 flex flex-col items-center text-center px-1"
                    >
                      <div className="relative w-14 h-14 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-violet-500/10 to-indigo-500/5" />
                        <span className="relative text-sm font-semibold text-violet-300">
                          {label[0]}
                        </span>
                      </div>
                      <div className="mt-3 text-xs font-medium text-slate-200">
                        {label}
                      </div>
                      {i < 4 && (
                        <div className="mt-2 text-xs text-violet-400/60">➜</div>
                      )}
                    </div>
                  )
                )}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Preview</span>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] uppercase tracking-wide text-violet-300">
                    AI generated
                  </span>
                </div>
                <div className="mt-3 rounded-xl bg-slate-900/80 p-3">
                  <div className="text-sm text-slate-200">
                    “Optimizing machine learning pipelines for scalable lecture
                    summarization across large cohorts and multi‑speaker sessions…”
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Key concepts auto‑extracted • 12 flashcards</span>
                    <span className="text-violet-300">View smart notes →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        ref={featureRef}
        className="max-w-7xl mx-auto px-6 py-16 lg:py-20"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-50">
              Everything you need to study smarter
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-xl">
              Capture any lecture once and turn it into transcripts, summaries,
              concept maps, and quizzes in a single workspace.
            </p>
          </div>
          <div className="text-xs text-slate-500">
            No credit card required • Works with Zoom, Meet, Teams & offline
            recordings
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {[
            { t: "Speech-to-Text", d: "Studio-grade transcription with timestamps." },
            { t: "AI Summaries", d: "Bullet summaries tuned for exams." },
            { t: "Smart Notes", d: "Editable, linked notes by topic." },
            { t: "Visual Mind Maps", d: "Auto-generated concept relationships." },
            { t: "Auto Quizzes", d: "MCQs & short answers from your content." },
          ].map((f) => (
            <div
              key={f.t}
              className="feature-card group rounded-2xl border border-slate-800/70 bg-slate-950/70 p-5 shadow-sm hover:border-violet-500/60 hover:-translate-y-1 hover:shadow-violet-500/20 transition"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-violet-500/20 to-indigo-500/10 text-sm font-semibold text-violet-300">
                {f.t.split(" ")[0][0]}
              </div>
              <div className="mt-4 text-sm font-semibold text-slate-50">
                {f.t}
              </div>
              <div className="mt-2 text-xs text-slate-400">{f.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-white/5 bg-slate-950/60">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h3 className="text-2xl font-semibold text-slate-50">
            How it works
          </h3>
          <div className="mt-8 grid sm:grid-cols-3 gap-6">
            {[
              {
                n: "1",
                t: "Upload or record",
                d: "Add lecture audio, video, or join live sessions.",
              },
              {
                n: "2",
                t: "AI transcription",
                d: "High-accuracy speech‑to‑text with speaker labels.",
              },
              {
                n: "3",
                t: "Generate study material",
                d: "Summaries, mind maps, flashcards, and quizzes in one click.",
              },
            ].map((s) => (
              <div
                key={s.n}
                className="flex gap-4 items-start rounded-2xl bg-slate-900/60 p-5 border border-slate-800/70"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-indigo-500 text-sm font-semibold text-white">
                  {s.n}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-50">
                    {s.t}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h3 className="text-2xl font-semibold text-slate-50">Why students love it</h3>
        <div className="mt-6 grid sm:grid-cols-3 gap-6">
          {[
            {
              t: "Save hours weekly",
              d: "Stop rewriting lectures. Focus on practicing and revision instead.",
            },
            {
              t: "Understand deeper",
              d: "Clear summaries, visuals, and spaced quizzes improve retention.",
            },
            {
              t: "Never miss a point",
              d: "Timestamped highlights and search let you jump to any moment.",
            },
          ].map((b) => (
            <div
              key={b.t}
              className="rounded-2xl bg-slate-950/70 p-6 border border-slate-800/70"
            >
              <div className="text-lg font-semibold text-slate-50">
                {b.t}
              </div>
              <div className="mt-2 text-sm text-slate-400">{b.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-white/5 bg-slate-950/70">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-semibold text-slate-50">
            What students say
          </h3>
          <div className="mt-6 grid sm:grid-cols-3 gap-6">
            {[
              {
                n: '"Saved me hours each week — concise and accurate."',
                a: "Maya, CS",
              },
              {
                n: '"My revision sessions are much more focused now."',
                a: "Jordan, Biology",
              },
              {
                n: '"Quizzes helped me test understanding before every exam."',
                a: "Priyanka, Engineering",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="rounded-2xl bg-slate-900/80 p-6 border border-slate-800/70"
              >
                <div className="text-sm text-slate-200">{t.n}</div>
                <div className="mt-3 text-xs font-semibold text-slate-400">
                  {t.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;

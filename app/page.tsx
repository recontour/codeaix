"use client";

import { useState } from "react";
import { EXPLANATIONS } from "./data/explanations";

// Dummy explanation strings for each experience level
const DUMMY_EXPLANATIONS = EXPLANATIONS;

const FEATURES = [
  {
    icon: "⚡",
    title: "AI-Powered",
    description: "Instant code analysis tailored to your skill level",
  },
  {
    icon: "🎓",
    title: "Learn Faster",
    description: "From basics to advanced patterns",
  },
  {
    icon: "💡",
    title: "Clear Insights",
    description: "Understand every line of code",
  },
];

type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export default function CodeAix() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [code, setCode] = useState("");
  const [level, setLevel] = useState<ExperienceLevel>("beginner");
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCode("");
    setExplanation(null);
    setLevel("beginner");
  };

  const handleExplainCode = async () => {
    if (!code.trim()) return;

    setIsLoading(true);
    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const explanations = DUMMY_EXPLANATIONS[level];
    const randomIndex = Math.floor(Math.random() * explanations.length);
    setExplanation(explanations[randomIndex]);
    setIsLoading(false);
  };

  // Login Screen - Professional Landing Page
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6">
          <div className="text-center max-w-2xl w-full">
            {/* Logo/Title */}
            <div className="mb-8">
              <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
                CodeAix
              </div>
              <p className="text-xl text-slate-300 font-medium">
                Understand Any Code, Master Any Language
              </p>
            </div>

            {/* Subheading */}
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              Get AI-powered explanations tailored to your skill level. From
              learning the basics to mastering advanced patterns, CodeAix breaks
              down complex code into clear, understandable insights.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {FEATURES.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 transition-colors"
                >
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h3 className="font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={handleLogin}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-blue-500/50 hover:scale-105 mb-6"
            >
              Get Started Free
            </button>

            {/* Info Text */}
            <p className="text-sm text-slate-500">
              No account needed. Start explaining code instantly.
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-800 py-6 px-4 text-sm text-slate-500 text-center">
          <p>Built to help developers understand code better, faster.</p>
        </footer>
      </div>
    );
  }

  // Main Dashboard - Professional UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              CodeAix
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              AI Code Explainer
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition-colors border border-slate-700 hover:border-slate-600"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Input - Wider on larger screens */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Code Input Section */}
            <div className="rounded-lg bg-slate-800/50 border border-slate-700 p-6 hover:border-slate-600 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">📝</span>
                <label className="block text-sm font-semibold text-white">
                  Paste Your Code
                </label>
              </div>
              <p className="text-xs text-slate-400 mb-4">
                Paste any code snippet you'd like us to explain. We support
                JavaScript, Python, Java, C++, and more.
              </p>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="// Paste your code here...&#10;// Example: const sum = (a, b) => a + b;"
                className="w-full h-72 p-4 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm leading-relaxed transition-colors"
              />
              <p className="text-xs text-slate-500 mt-3">
                💡 Tip: Longer code snippets will get more detailed
                explanations.
              </p>
            </div>

            {/* Level & Button Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Level Selector */}
              <div className="sm:col-span-2 rounded-lg bg-slate-800/50 border border-slate-700 p-6 hover:border-slate-600 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">🎓</span>
                  <label className="block text-sm font-semibold text-white">
                    Your Experience Level
                  </label>
                </div>
                <p className="text-xs text-slate-400 mb-4">
                  We'll customize explanations to match your skill level.
                </p>
                <div className="space-y-2">
                  {(["beginner", "intermediate", "advanced"] as const).map(
                    (lv) => (
                      <label
                        key={lv}
                        className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-slate-700/50 transition-colors border border-transparent hover:border-slate-600"
                      >
                        <input
                          type="radio"
                          name="level"
                          value={lv}
                          checked={level === lv}
                          onChange={(e) =>
                            setLevel(e.target.value as ExperienceLevel)
                          }
                          className="w-4 h-4 cursor-pointer accent-blue-500"
                        />
                        <span className="text-white font-medium capitalize">
                          {lv}
                        </span>
                        <span className="text-xs text-slate-500">
                          {lv === "beginner" && "• Just starting out"}
                          {lv === "intermediate" && "• Some experience"}
                          {lv === "advanced" && "• Expert level"}
                        </span>
                      </label>
                    ),
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="flex flex-col justify-end">
                <button
                  onClick={handleExplainCode}
                  disabled={!code.trim() || isLoading}
                  className="w-full px-6 py-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all flex flex-col items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/50 disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <span className="animate-spin text-2xl">⟳</span>
                      <span className="text-sm">Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-2xl">✨</span>
                      <span>Explain Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-1 flex flex-col">
            {/* Explanation Result */}
            <div className="rounded-lg bg-gradient-to-br from-slate-800/70 to-slate-800/40 border border-slate-700 p-6 flex flex-col h-full hover:border-slate-600 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">💭</span>
                <label className="block text-sm font-semibold text-white">
                  Explanation
                </label>
              </div>

              <div className="flex-1 overflow-y-auto">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center h-full gap-3">
                    <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-slate-400">
                      Analyzing your code...
                    </p>
                  </div>
                ) : explanation ? (
                  <div className="space-y-4">
                    <p className="text-slate-100 leading-relaxed text-sm">
                      {explanation}
                    </p>
                    <button
                      onClick={handleExplainCode}
                      className="w-full px-3 py-2 text-xs font-medium text-blue-400 hover:text-blue-300 border border-blue-400/50 hover:border-blue-400 rounded-lg transition-colors bg-blue-400/5 hover:bg-blue-400/10"
                    >
                      Get Another Explanation
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-2 text-center">
                    <p className="text-2xl">📌</p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Paste your code and click "Explain Code" to get started.
                    </p>
                  </div>
                )}
              </div>

              {/* Info Card */}
              <div className="mt-6 pt-4 border-t border-slate-700">
                <div className="text-xs text-slate-400 space-y-2">
                  <div>
                    🎯 <strong>Pro tip:</strong> Adjust your experience level
                    for different explanation depths.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

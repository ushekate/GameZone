"use client";
import { useState } from "react";

export default function HardReactQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is React Fiber?", a: "A reimplementation of React’s core algorithm for better rendering", options: ["Styling system", "Data layer", "A reimplementation of React’s core algorithm for better rendering", "A new React hook"] },
    { q: "Which hook replaces componentDidUpdate?", a: "useEffect", options: ["useState", "useMemo", "useEffect", "useCallback"] },
    { q: "What is Context API used for?", a: "Passing data deeply without props", options: ["Routing", "Animation", "Passing data deeply without props", "Fetching data"] },
    { q: "What does React.lazy() do?", a: "Dynamically load a component", options: ["Lazy state update", "Dynamically load a component", "Cache component", "Delay mounting"] },
    { q: "What is Suspense used for?", a: "Handle lazy loading fallback UI", options: ["Routing", "Error handling", "Handle lazy loading fallback UI", "Performance tuning"] },
    { q: "What is the purpose of useReducer?", a: "Manage complex state logic", options: ["Manage context", "Manage async code", "Manage complex state logic", "Render JSX"] },
    { q: "What is the difference between useMemo and useCallback?", a: "useMemo caches values; useCallback caches functions", options: ["They’re identical", "useMemo caches functions", "useMemo caches values; useCallback caches functions", "useCallback is for DOM"] },
    { q: "React.memo() helps in?", a: "Preventing unnecessary re-renders", options: ["Making API calls", "Styling", "Preventing unnecessary re-renders", "Adding props"] },
    { q: "What does Reconciliation mean?", a: "Comparing virtual DOM trees to update real DOM", options: ["Combining CSS files", "Data fetching", "Comparing virtual DOM trees to update real DOM", "Rendering lists"] },
    { q: "React Portal allows rendering where?", a: "Outside parent DOM hierarchy", options: ["In another file", "Outside parent DOM hierarchy", "In root element", "In virtual DOM only"] },
  ];

  const handleAnswer = (opt) => {
    if (opt === questions[index].a) setScore(score + 1);
    setIndex(index + 1);
  };

  if (index >= questions.length)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-xl">Your Score: {score} / {questions.length}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">⚛️ React - Hard Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-red-500 hover:bg-red-600 rounded-lg py-2 text-lg">
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-gray-400">Question {index + 1} of {questions.length}</p>
      </div>
    </div>
  );
}

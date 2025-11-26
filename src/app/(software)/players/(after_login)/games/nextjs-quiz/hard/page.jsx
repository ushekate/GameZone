"use client";
import { useState } from "react";

export default function HardNextQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which hook replaces getServerSideProps in server components?", a: "No hook needed (server-side code directly)", options: ["useServerData", "useEffect", "No hook needed (server-side code directly)", "getDataServer"] },
    { q: "Which folder handles middleware in Next.js?", a: "root directory (middleware.js)", options: ["app/middleware", "server/middleware", "root directory (middleware.js)", "pages/middleware"] },
    { q: "What’s the new Next.js 13 data fetching method?", a: "async/await in Server Components", options: ["getStaticProps", "fetchData()", "async/await in Server Components", "API routes only"] },
    { q: "Which function generates metadata dynamically?", a: "generateMetadata", options: ["createHead", "setHead", "generateMetadata", "pageHead"] },
    { q: "What is the default rendering mode in Next.js 13?", a: "Server-side Rendering", options: ["Static", "CSR", "Server-side Rendering", "Hybrid"] },
    { q: "What’s used for loading state in dynamic routes?", a: "loading.jsx", options: ["spinner.jsx", "loading.jsx", "load.js", "fetch.jsx"] },
    { q: "How do you define a route group?", a: "(folderName)", options: ["{folder}", "(folderName)", "[folder]", "group(folder)"] },
    { q: "Which feature allows partial rendering of layouts?", a: "Parallel Routes", options: ["Dynamic Routes", "Parallel Routes", "Segment Routing", "Partial Rendering"] },
    { q: "Which component is used to handle not found pages?", a: "not-found.jsx", options: ["error.jsx", "not-found.jsx", "404.jsx", "page404.jsx"] },
    { q: "What is the new routing system in Next.js 13 called?", a: "App Router", options: ["Page Router", "Dynamic Router", "App Router", "Hybrid Router"] },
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
      <h1 className="text-3xl font-bold mb-6">🔥 Hard Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-red-500 hover:bg-red-600 rounded-lg py-2 text-lg">{opt}</button>
          ))}
        </div>
        <p className="mt-4 text-center text-gray-400">Question {index + 1} of {questions.length}</p>
      </div>
    </div>
  );
}

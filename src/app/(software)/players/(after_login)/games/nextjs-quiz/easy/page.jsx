"use client";
import { useState } from "react";

export default function EasyNextQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is Next.js primarily used for?", a: "Server-side rendering with React", options: ["Static HTML generation", "Server-side rendering with React", "Backend database management", "Mobile app development"] },
    { q: "Which company developed Next.js?", a: "Vercel", options: ["Google", "Meta", "Vercel", "Microsoft"] },
    { q: "Which command creates a new Next.js app?", a: "npx create-next-app", options: ["npm init next", "npx create-next-app", "yarn new next", "npm start next"] },
    { q: "What is the default folder for pages in Next.js?", a: "app or pages", options: ["src", "app or pages", "public", "components"] },
    { q: "What file is used for global CSS in Next.js?", a: "globals.css", options: ["style.css", "global.css", "globals.css", "main.css"] },
    { q: "Which hook is used for navigation in Next.js?", a: "useRouter", options: ["useNavigate", "useRouter", "useHistory", "useRoute"] },
    { q: "Which folder contains static assets like images?", a: "public", options: ["assets", "images", "public", "static"] },
    { q: "What is used to pre-render pages at build time?", a: "Static Generation", options: ["Client Rendering", "Static Generation", "Hydration", "Dynamic Loading"] },
    { q: "What function is used for fetching data at build time?", a: "getStaticProps", options: ["getServerSideProps", "getStaticProps", "fetchData", "getData"] },
    { q: "Which extension is used for React components?", a: ".jsx", options: [".js", ".html", ".jsx", ".ts"] },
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
      <h1 className="text-3xl font-bold mb-6">⚡ Easy Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-green-500 hover:bg-green-600 rounded-lg py-2 text-lg">{opt}</button>
          ))}
        </div>
        <p className="mt-4 text-center text-gray-400">Question {index + 1} of {questions.length}</p>
      </div>
    </div>
  );
}

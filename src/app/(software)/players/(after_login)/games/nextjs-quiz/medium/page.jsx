"use client";
import { useState } from "react";

export default function MediumNextQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which function is used for server-side rendering?", a: "getServerSideProps", options: ["getStaticProps", "getServerSideProps", "fetchServerProps", "getData"] },
    { q: "What does the 'use client' directive indicate?", a: "Component should run on the client side", options: ["Server-only code", "Static component", "Client-side component", "Middleware code"] },
    { q: "What hook is used to fetch search parameters?", a: "useSearchParams", options: ["useParams", "useSearchParams", "usePathname", "useRouter"] },
    { q: "Which folder in Next.js 13 handles route segments?", a: "app", options: ["routes", "src", "pages", "app"] },
    { q: "What does dynamic routing use in file names?", a: "[brackets]", options: ["<tags>", "(parentheses)", "[brackets]", "{curly braces}"] },
    { q: "Which function is used to generate static paths?", a: "getStaticPaths", options: ["getRoutes", "getStaticPaths", "generatePaths", "createPaths"] },
    { q: "Which hook provides current pathname in Next.js 13?", a: "usePathname", options: ["useRouter", "usePathname", "useParams", "useSearchParams"] },
    { q: "What folder is used for reusable UI elements?", a: "components", options: ["ui", "common", "components", "shared"] },
    { q: "How do you enable TypeScript in Next.js?", a: "Add tsconfig.json", options: ["Add next.config.js", "Install Babel", "Add tsconfig.json", "Enable in package.json"] },
    { q: "What is the recommended image optimization component?", a: "<Image>", options: ["<Img>", "<Picture>", "<Image>", "<photo>"] },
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
      <h1 className="text-3xl font-bold mb-6">🧠 Medium Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-yellow-500 hover:bg-yellow-600 rounded-lg py-2 text-lg">{opt}</button>
          ))}
        </div>
        <p className="mt-4 text-center text-gray-400">Question {index + 1} of {questions.length}</p>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";

export default function EasyReactQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is React primarily used for?", a: "Building user interfaces", options: ["Database management", "Building user interfaces", "Server-side logic", "Networking"] },
    { q: "React is a ___?", a: "JavaScript library", options: ["Framework", "Programming language", "Markup language", "JavaScript library"] },
    { q: "Who developed React?", a: "Facebook", options: ["Google", "Twitter", "Facebook", "Microsoft"] },
    { q: "Which hook is used for managing state?", a: "useState", options: ["useEffect", "useState", "useContext", "useRef"] },
    { q: "JSX stands for?", a: "JavaScript XML", options: ["Java Syntax Extension", "JavaScript XML", "JSON Syntax Extension", "JavaScript Extension"] },
    { q: "How do you create a React app quickly?", a: "npx create-react-app myApp", options: ["npm create react", "npx create-react-app myApp", "npm react start", "npx react-app"] },
    { q: "Which function renders React elements?", a: "ReactDOM.render()", options: ["render()", "ReactDOM.render()", "App.render()", "React.start()"] },
    { q: "Which of these is a class component?", a: "extends React.Component", options: ["function MyApp()", "extends React.Component", "const App = () => {}", "MyApp.run()"] },
    { q: "Which keyword is used to export a component?", a: "export", options: ["export", "release", "send", "share"] },
    { q: "React components should return ___?", a: "JSX", options: ["HTML", "JSX", "CSS", "JavaScript only"] },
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
      <h1 className="text-3xl font-bold mb-6">⚛️ React - Easy Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-green-500 hover:bg-green-600 rounded-lg py-2 text-lg">
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-gray-400">Question {index + 1} of {questions.length}</p>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";

export default function MediumReactQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which hook is used for side effects?", a: "useEffect", options: ["useState", "useRef", "useEffect", "useMemo"] },
    { q: "What is the correct syntax for conditional rendering?", a: "{condition && <Component />}", options: ["if(condition)<Component>", "{condition ? <Component />}", "{condition && <Component />}", "<Component if={condition}>"] },
    { q: "What is the virtual DOM?", a: "A lightweight copy of the real DOM", options: ["Database", "Real DOM", "A lightweight copy of the real DOM", "Server memory"] },
    { q: "How do you pass data to child components?", a: "Via props", options: ["state", "context", "props", "hooks"] },
    { q: "Which hook allows performance optimization?", a: "useMemo", options: ["useMemo", "useCallback", "useState", "useReducer"] },
    { q: "Which hook allows functional components to access context?", a: "useContext", options: ["useEffect", "useContext", "useRef", "useStore"] },
    { q: "Which lifecycle method runs after render in class components?", a: "componentDidMount", options: ["componentDidUpdate", "componentWillMount", "componentDidMount", "render"] },
    { q: "Which statement is true about keys in lists?", a: "They help identify which items changed", options: ["They style items", "They change order", "They are for sorting", "They help identify which items changed"] },
    { q: "What is React.Fragment used for?", a: "Grouping elements without extra DOM node", options: ["Adding CSS", "Looping data", "Grouping elements without extra DOM node", "Defining layout"] },
    { q: "What will useEffect(() => {}, []) do?", a: "Run only once after first render", options: ["Run every render", "Run only once after first render", "Run every 5s", "Never run"] },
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
      <h1 className="text-3xl font-bold mb-6">⚛️ React - Medium Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-yellow-500 hover:bg-yellow-600 rounded-lg py-2 text-lg">
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-gray-400">Question {index + 1} of {questions.length}</p>
      </div>
    </div>
  );
}

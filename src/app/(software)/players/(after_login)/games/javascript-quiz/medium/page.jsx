"use client";
import { useState } from "react";

export default function MediumHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

const questions = [
  { question: "Which keyword declares a block-scoped variable?", options: ["var", "let", "const", "static"], answer: "let" },
  { question: "What is the result of typeof null?", options: ["null", "undefined", "object", "number"], answer: "object" },
  { question: "Which method converts JSON string into an object?", options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "parse.JSON()"], answer: "JSON.parse()" },
  { question: "How do you write an arrow function?", options: ["() -> {}", "() => {}", "() -> []", "() = {}"], answer: "() => {}" },
  { question: "What will `2 + '2'` output?", options: ["4", "'22'", "NaN", "undefined"], answer: "'22'" },
  { question: "Which method adds new items to an array?", options: ["add()", "push()", "insert()", "append()"], answer: "push()" },
  { question: "Which comparison operator checks both value and type?", options: ["==", "===", "!=", "!=="], answer: "===" },
  { question: "How do you write an if statement?", options: ["if i==5 then", "if (i == 5)", "if i = 5", "if i equal 5"], answer: "if (i == 5)" },
  { question: "Which built-in method sorts elements of an array?", options: ["sort()", "order()", "arrange()", "list()"], answer: "sort()" },
  { question: "Which loop is guaranteed to run at least once?", options: ["for", "while", "do...while", "foreach"], answer: "do...while" },
];

  const handleAnswer = (opt) => {
    if (opt === questions[index].answer) setScore(score + 1);
    setIndex(index + 1);
  };

  if (index >= questions.length) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-xl">Your Score: {score} / {questions.length}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">🧠 Medium Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].question}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              className="bg-yellow-500 hover:bg-yellow-600 rounded-lg py-2 text-lg"
            >
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-gray-400">
          Question {index + 1} of {questions.length}
        </p>
      </div>
    </div>
  );
}
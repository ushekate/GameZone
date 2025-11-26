"use client";
import { useState } from "react";

export default function MediumCQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is the size of int data type in C?", a: "4 bytes", options: ["2 bytes", "4 bytes", "8 bytes", "Depends on compiler"] },
    { q: "Which function is used to allocate memory dynamically?", a: "malloc()", options: ["malloc()", "alloc()", "memalloc()", "memory()"] },
    { q: "Which keyword is used to define a constant in C?", a: "const", options: ["final", "static", "const", "constant"] },
    { q: "Which of the following is not a loop in C?", a: "foreach", options: ["for", "while", "do-while", "foreach"] },
    { q: "Which operator is used for pointer dereferencing?", a: "*", options: ["@", "*", "&", "%"] },
    { q: "Which function compares two strings?", a: "strcmp()", options: ["strcat()", "strcmp()", "strlen()", "strcpy()"] },
    { q: "Which storage class is used to make a variable global?", a: "extern", options: ["auto", "static", "extern", "register"] },
    { q: "What is the correct format specifier for float?", a: "%f", options: ["%d", "%f", "%lf", "%s"] },
    { q: "Which statement is used to exit from a loop early?", a: "break", options: ["exit", "stop", "break", "return"] },
    { q: "Which function is used to clear the output screen?", a: "clrscr()", options: ["clear()", "clrscr()", "reset()", "cls()"] },
  ];

  const handleAnswer = (opt) => {
    if (opt === questions[index].a) setScore(score + 1);
    setIndex(index + 1);
  };

  if (index >= questions.length) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-xl">Your Score: {score} / {questions.length}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">🧠 Medium Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-yellow-500 hover:bg-yellow-600 rounded-lg py-2 text-lg">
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

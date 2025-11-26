"use client";
import { useState } from "react";

export default function HardCQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which operator cannot be overloaded in C?", a: "All operators can’t be overloaded in C", options: ["+", "-", "=", "All operators can’t be overloaded in C"] },
    { q: "What is the purpose of the 'volatile' keyword?", a: "Prevents compiler optimization on variables", options: ["Increases speed", "Prevents optimization", "Stores data in cache", "None"] },
    { q: "Which function is used to release memory allocated by malloc?", a: "free()", options: ["delete()", "remove()", "free()", "release()"] },
    { q: "What is recursion?", a: "Function calling itself", options: ["Loop inside function", "Function calling itself", "Infinite loop", "None"] },
    { q: "What will 'sizeof(char)' return?", a: "1", options: ["1", "2", "4", "Depends on system"] },
    { q: "Which keyword is used to define macros?", a: "#define", options: ["#define", "#macro", "macro", "define"] },
    { q: "What is a segmentation fault?", a: "Accessing invalid memory location", options: ["Syntax error", "Memory overflow", "Accessing invalid memory", "Divide by zero"] },
    { q: "What is the time complexity of binary search?", a: "O(log n)", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"] },
    { q: "Which function terminates a C program?", a: "exit()", options: ["stop()", "break()", "exit()", "end()"] },
    { q: "What is a dangling pointer?", a: "Pointer pointing to freed memory", options: ["Null pointer", "Pointer pointing to freed memory", "Pointer without value", "Garbage pointer"] },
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
      <h1 className="text-3xl font-bold mb-6">🔥 Hard Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-red-500 hover:bg-red-600 rounded-lg py-2 text-lg">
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

"use client";
import { useState } from "react";

export default function EasyPythonQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is the correct file extension for Python files?", a: ".py", options: [".pyt", ".pt", ".py", ".python"] },
    { q: "Which keyword is used to create a function in Python?", a: "def", options: ["func", "define", "def", "function"] },
    { q: "How do you output data in Python?", a: "print()", options: ["echo()", "printf()", "print()", "disp()"] },
    { q: "Which character is used for comments?", a: "#", options: ["//", "#", "/* */", "--"] },
    { q: "What is the correct way to create a variable?", a: "x = 5", options: ["int x = 5", "x = 5", "let x = 5", "var x = 5"] },
    { q: "Which data type is used to store text?", a: "str", options: ["char", "str", "text", "string"] },
    { q: "How do you create a list in Python?", a: "[1, 2, 3]", options: ["{1,2,3}", "[1,2,3]", "(1,2,3)", "<1,2,3>"] },
    { q: "Which function gives the length of a list?", a: "len()", options: ["count()", "length()", "len()", "size()"] },
    { q: "How do you start a while loop in Python?", a: "while condition:", options: ["while (condition)", "while condition:", "loop(condition)", "while {condition}"] },
    { q: "How do you insert comments in Python code?", a: "# This is a comment", options: ["// comment", "# This is a comment", "<!-- comment -->", "/* comment */"] },
  ];

  const handleAnswer = (opt) => {
    if (opt === questions[index].a) setScore(score + 1);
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
      <h1 className="text-3xl font-bold mb-6">🐍 Easy Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              className="bg-green-500 hover:bg-green-600 rounded-lg py-2 text-lg"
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

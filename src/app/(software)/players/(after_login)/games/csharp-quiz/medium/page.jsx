"use client";
import { useState } from "react";

export default function MediumCSharpQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which keyword is used to inherit a class in C#?", a: ":", options: ["extends", "inherits", ":", "->"] },
    { q: "What is boxing in C#?", a: "Converting a value type to object type", options: ["Converting object to value", "Converting value to object", "Copying value", "None"] },
    { q: "Which collection allows key-value pairs?", a: "Dictionary", options: ["List", "Array", "Dictionary", "Queue"] },
    { q: "What keyword is used to handle exceptions?", a: "try-catch", options: ["try-catch", "if-else", "throw", "catch-finally"] },
    { q: "Which keyword makes a class accessible from other assemblies?", a: "public", options: ["internal", "private", "protected", "public"] },
    { q: "Which C# statement is used to exit from a loop?", a: "break", options: ["exit", "break", "stop", "return"] },
    { q: "Which type of class cannot be instantiated?", a: "abstract class", options: ["abstract class", "sealed class", "static class", "base class"] },
    { q: "What is the size of int in C#?", a: "4 bytes", options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"] },
    { q: "Which keyword is used to define constants?", a: "const", options: ["var", "let", "constant", "const"] },
    { q: "Which access modifier restricts access to the same class?", a: "private", options: ["protected", "private", "public", "internal"] },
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

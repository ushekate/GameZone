"use client";
import { useState } from "react";

export default function EasyJavaQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which keyword is used to define a class in Java?", a: "class", options: ["define", "class", "struct", "object"] },
    { q: "What is the extension of compiled Java files?", a: ".class", options: [".java", ".class", ".exe", ".obj"] },
    { q: "Which method is the entry point of a Java program?", a: "main()", options: ["start()", "run()", "main()", "execute()"] },
    { q: "Which symbol is used to end a statement in Java?", a: ";", options: [":", ";", ".", ","] },
    { q: "Which data type is used to store true or false?", a: "boolean", options: ["bool", "boolean", "int", "String"] },
    { q: "Which operator is used to compare two values?", a: "==", options: ["=", "==", "equals", "!="] },
    { q: "Which of these is not a primitive data type?", a: "String", options: ["int", "float", "String", "boolean"] },
    { q: "How do you create an object in Java?", a: "new", options: ["create", "object", "new", "instance"] },
    { q: "Which keyword is used to inherit a class?", a: "extends", options: ["implements", "extends", "inherits", "super"] },
    { q: "Which company developed Java?", a: "Sun Microsystems", options: ["IBM", "Sun Microsystems", "Microsoft", "Oracle"] },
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
      <h1 className="text-3xl font-bold mb-6">🟢 Easy Level</h1>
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

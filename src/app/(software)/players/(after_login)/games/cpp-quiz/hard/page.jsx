"use client";
import { useState } from "react";

export default function HardCppQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which feature allows defining functions outside a class but still associated with it?", a: "Friend function", options: ["Static function", "Friend function", "Virtual function", "Inline function"] },
    { q: "What is the use of virtual functions?", a: "Runtime polymorphism", options: ["Compile time polymorphism", "Runtime polymorphism", "Encapsulation", "Memory allocation"] },
    { q: "Which keyword prevents inheritance?", a: "final", options: ["stop", "final", "sealed", "private"] },
    { q: "Which function is called automatically when an object is destroyed?", a: "Destructor", options: ["Constructor", "Destructor", "Finalize", "Delete"] },
    { q: "Which type of inheritance involves multiple base classes?", a: "Multiple inheritance", options: ["Single", "Hierarchical", "Multiple", "Hybrid"] },
    { q: "What does STL stand for?", a: "Standard Template Library", options: ["Standard Type Library", "System Template Language", "Standard Template Library", "Simple Template Logic"] },
    { q: "Which keyword creates a constant pointer?", a: "const", options: ["fix", "const", "static", "final"] },
    { q: "Which operator cannot be overloaded?", a: "::", options: ["++", "+", "::", "=="] },
    { q: "Which cast is safest in C++?", a: "dynamic_cast", options: ["static_cast", "reinterpret_cast", "dynamic_cast", "const_cast"] },
    { q: "Which of the following is used to define templates?", a: "template", options: ["model", "template", "define", "struct"] },
  ];

  const handleAnswer = (opt) => {
    if (opt === questions[index].a) setScore(score + 1);
    setIndex(index + 1);
  };

  if (index >= questions.length)
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-xl">Your Score: {score} / {questions.length}</p>
      </div>
    );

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
        <p className="mt-4 text-gray-400 text-center">
          Question {index + 1} of {questions.length}
        </p>
      </div>
    </div>
  );
}

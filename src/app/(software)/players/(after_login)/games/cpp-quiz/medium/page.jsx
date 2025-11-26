"use client";
import { useState } from "react";

export default function MediumCppQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which keyword is used to inherit a class?", a: ":", options: ["extends", "inherits", ":", "->"] },
    { q: "Which concept allows using the same function name for different purposes?", a: "Polymorphism", options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"] },
    { q: "Which operator is overloaded for input in C++?", a: ">>", options: ["<<", ">>", "::", "+"] },
    { q: "Which memory allocation operator is used in C++?", a: "new", options: ["malloc", "allocate", "new", "init"] },
    { q: "Which function releases memory allocated by new?", a: "delete", options: ["free", "delete", "remove", "clear"] },
    { q: "Which of these is a user-defined data type?", a: "class", options: ["int", "float", "class", "char"] },
    { q: "Which concept hides data implementation details?", a: "Encapsulation", options: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"] },
    { q: "Which keyword is used to handle exceptions?", a: "try", options: ["throw", "catch", "try", "handle"] },
    { q: "Which operator is used for pointer dereference?", a: "*", options: ["&", "*", "%", "$"] },
    { q: "Which header defines string class?", a: "<string>", options: ["<cstring>", "<text>", "<string>", "<str>"] },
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
        <p className="mt-4 text-gray-400 text-center">
          Question {index + 1} of {questions.length}
        </p>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";

export default function HardCSharpQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which feature in C# allows a class to have multiple methods with the same name?", a: "Method Overloading", options: ["Method Overriding", "Method Hiding", "Method Overloading", "Encapsulation"] },
    { q: "What is the base class of all types in C#?", a: "object", options: ["System", "Base", "object", "class"] },
    { q: "Which keyword prevents a class from being inherited?", a: "sealed", options: ["static", "sealed", "abstract", "final"] },
    { q: "What is the purpose of the 'using' statement?", a: "To automatically dispose resources", options: ["To include namespaces", "To manage memory", "To automatically dispose resources", "To define scope"] },
    { q: "Which keyword defines an interface?", a: "interface", options: ["abstract", "interface", "protocol", "implements"] },
    { q: "Which method is called before an object is destroyed?", a: "Finalize()", options: ["Dispose()", "Close()", "End()", "Finalize()"] },
    { q: "What is the CLR in .NET?", a: "Common Language Runtime", options: ["C Sharp Language Runtime", "Common Language Runtime", "Common Logic Runner", "Code Level Runtime"] },
    { q: "Which concept allows treating objects of different types as the same base type?", a: "Polymorphism", options: ["Abstraction", "Encapsulation", "Polymorphism", "Inheritance"] },
    { q: "Which C# keyword is used to define asynchronous methods?", a: "async", options: ["await", "thread", "async", "background"] },
    { q: "Which keyword is used to explicitly call a base class constructor?", a: "base", options: ["super", "base", "this", "parent"] },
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
      <h1 className="text-3xl font-bold mb-6">🔥 Hard Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              className="bg-red-500 hover:bg-red-600 rounded-lg py-2 text-lg"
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

"use client";
import { useState } from "react";

export default function HardPythonQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is the output of: [x for x in range(3)]?", a: "[0, 1, 2]", options: ["[1,2,3]", "[0,1,2]", "(0,1,2)", "{0,1,2}"] },
    { q: "Which keyword is used to inherit a class?", a: "class Derived(Base):", options: ["extends", "inherits", "class Derived(Base):", "super"] },
    { q: "What is the purpose of decorators in Python?", a: "Modify the behavior of functions or methods", options: ["Add variables", "Loop control", "Modify function behavior", "Error handling"] },
    { q: "Which module is used for regular expressions?", a: "re", options: ["regex", "re", "regexp", "pyregex"] },
    { q: "What is the output of: type({})?", a: "dict", options: ["list", "set", "tuple", "dict"] },
    { q: "What does *args allow in a function?", a: "Variable number of positional arguments", options: ["Default arguments", "Keyword args", "Variable number of positional arguments", "None"] },
    { q: "What is a lambda function?", a: "Anonymous function", options: ["Loop function", "Recursive function", "Anonymous function", "Built-in function"] },
    { q: "What does the 'with' statement do?", a: "Simplifies resource management", options: ["Defines a loop", "Imports a module", "Simplifies resource management", "Declares a variable"] },
    { q: "Which of these is a Python web framework?", a: "Django", options: ["Laravel", "Spring", "Django", "React"] },
    { q: "What is GIL in Python?", a: "Global Interpreter Lock", options: ["Global Integer Library", "Global Interpreter Lock", "General Input Logger", "Graphics Integration Layer"] },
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

"use client";
import { useState } from "react";

export default function MediumPythonQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is the output of: print(2 ** 3)?", a: "8", options: ["6", "8", "9", "23"] },
    { q: "Which keyword is used for exception handling?", a: "try", options: ["catch", "try", "error", "throw"] },
    { q: "Which method is used to add an element to a list?", a: "append()", options: ["add()", "insert()", "append()", "push()"] },
    { q: "What is the output of: len('Python')?", a: "6", options: ["5", "6", "7", "Error"] },
    { q: "What keyword is used to define a class in Python?", a: "class", options: ["object", "define", "class", "structure"] },
    { q: "Which operator is used for floor division?", a: "//", options: ["/", "%", "//", "**"] },
    { q: "What is the data type of: (10,)?", a: "tuple", options: ["list", "tuple", "set", "dict"] },
    { q: "Which function converts a string to lowercase?", a: "lower()", options: ["downcase()", "tolower()", "lower()", "case()"] },
    { q: "What is the output of: bool(0)?", a: "False", options: ["True", "False", "0", "None"] },
    { q: "What keyword is used to import modules?", a: "import", options: ["include", "import", "require", "use"] },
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

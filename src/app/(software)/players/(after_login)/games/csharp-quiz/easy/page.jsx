"use client";
import { useState } from "react";

export default function EasyCSharpQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is the file extension of a C# source code file?", a: ".cs", options: [".c", ".cpp", ".cs", ".java"] },
    { q: "Which company developed C#?", a: "Microsoft", options: ["Apple", "IBM", "Microsoft", "Google"] },
    { q: "C# runs on which framework?", a: ".NET Framework", options: [".NET Framework", "Java Platform", "Python Framework", "Node.js"] },
    { q: "Which symbol is used to indicate a single-line comment in C#?", a: "//", options: ["//", "#", "/* */", "--"] },
    { q: "Which data type is used to store true/false values in C#?", a: "bool", options: ["boolean", "bool", "int", "char"] },
    { q: "What keyword is used to define a class in C#?", a: "class", options: ["struct", "object", "class", "define"] },
    { q: "Which method serves as the entry point of a C# program?", a: "Main()", options: ["Start()", "Init()", "Main()", "Run()"] },
    { q: "What is the correct way to write a 'Hello World' in C#?", a: "Console.WriteLine(\"Hello World\");", options: ["echo('Hello World');", "print('Hello World');", "Console.WriteLine(\"Hello World\");", "System.out.println('Hello World');"] },
    { q: "Which keyword is used to create an object in C#?", a: "new", options: ["create", "make", "new", "build"] },
    { q: "Which operator is used to compare two values in C#?", a: "==", options: ["=", "==", "===", "!="] },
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

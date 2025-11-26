"use client";
import { useState } from "react";

export default function MediumJavaQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Which keyword is used to prevent inheritance?", a: "final", options: ["static", "final", "const", "private"] },
    { q: "Which of these is a wrapper class for int?", a: "Integer", options: ["Int", "Number", "Integer", "Float"] },
    { q: "Which package contains the Random class?", a: "java.util", options: ["java.io", "java.util", "java.math", "java.lang"] },
    { q: "Which method is used to get input from user?", a: "next()", options: ["input()", "get()", "read()", "next()"] },
    { q: "What is the default value of int?", a: "0", options: ["null", "0", "undefined", "1"] },
    { q: "Which access modifier makes a member visible in all classes?", a: "public", options: ["private", "public", "protected", "default"] },
    { q: "Which keyword is used to call parent class constructor?", a: "super", options: ["this", "super", "extends", "base"] },
    { q: "What is the output type of System.out.println()?", a: "void", options: ["int", "void", "String", "boolean"] },
    { q: "Which keyword is used to define an interface?", a: "interface", options: ["abstract", "interface", "implements", "extends"] },
    { q: "Which class is the superclass of all Java classes?", a: "Object", options: ["Object", "Main", "Base", "Super"] },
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
      <h1 className="text-3xl font-bold mb-6">🟡 Medium Level</h1>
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

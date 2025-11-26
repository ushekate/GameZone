"use client";
import { useState } from "react";

export default function EasyCQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Who is the father of C language?", a: "Dennis Ritchie", options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"] },
    { q: "C language was developed at?", a: "AT&T Bell Laboratories", options: ["MIT", "AT&T Bell Laboratories", "Microsoft", "Google Labs"] },
    { q: "Which symbol is used to denote a preprocessor directive?", a: "#", options: ["$", "#", "@", "%"] },
    { q: "What is the file extension of C programs?", a: ".c", options: [".cpp", ".class", ".c", ".cs"] },
    { q: "Which function is used to print output in C?", a: "printf()", options: ["cout<<", "System.out.println()", "print()", "printf()"] },
    { q: "What is the default return type of main()?", a: "int", options: ["int", "void", "float", "char"] },
    { q: "Which header file is used for input and output?", a: "stdio.h", options: ["stdlib.h", "stdio.h", "string.h", "math.h"] },
    { q: "Which operator is used for address-of?", a: "&", options: ["*", "&", "@", "%"] },
    { q: "C programs are converted into machine code using?", a: "Compiler", options: ["Assembler", "Interpreter", "Compiler", "Loader"] },
    { q: "Which character terminates a statement in C?", a: ";", options: [".", ":", ";", ","] },
  ];

  const handleAnswer = (opt) => {
    if (opt === questions[index].a) setScore(score + 1);
    setIndex(index + 1);
  };

  if (index >= questions.length) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-xl">Your Score: {score} / {questions.length}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">🧩 Easy Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-green-500 hover:bg-green-600 rounded-lg py-2 text-lg">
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

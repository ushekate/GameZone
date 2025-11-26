"use client";
import { useState } from "react";

export default function EasyCppQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Who developed the C++ programming language?", a: "Bjarne Stroustrup", options: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Guido van Rossum"] },
    { q: "Which of these is a correct comment in C++?", a: "// comment", options: ["# comment", "/* comment */", "// comment", "<!-- comment -->"] },
    { q: "What is the file extension for C++ source files?", a: ".cpp", options: [".cp", ".cxx", ".cpp", ".ccp"] },
    { q: "Which operator is used to insert data into output stream?", a: "<<", options: ["<<", ">>", "::", "<>"] },
    { q: "What does OOP stand for?", a: "Object Oriented Programming", options: ["Object Open Program", "Object Oriented Programming", "Operator Oriented Process", "Object Order Programming"] },
    { q: "Which keyword is used to define a class?", a: "class", options: ["object", "define", "class", "struct"] },
    { q: "Which of these is a loop structure in C++?", a: "for", options: ["next", "loop", "for", "iterate"] },
    { q: "Which header file is used for input and output?", a: "iostream", options: ["iostream", "stdio.h", "conio.h", "fstream"] },
    { q: "Which function is the entry point of every C++ program?", a: "main()", options: ["start()", "execute()", "main()", "run()"] },
    { q: "Which operator is used for comments?", a: "//", options: ["//", "/*", "#", "<!"] },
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
      <h1 className="text-3xl font-bold mb-6">💡 Easy Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].q}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} className="bg-green-500 hover:bg-green-600 rounded-lg py-2 text-lg">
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

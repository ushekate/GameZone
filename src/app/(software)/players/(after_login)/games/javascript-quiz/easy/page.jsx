"use client";
import { useState } from "react";

export default function EasyJavascriptQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

const questions = [
  { question: "What does JS stand for?", options: ["Java Syntax", "JavaScript", "Just Script", "Jolly Script"], answer: "JavaScript" },
  { question: "Inside which HTML element do we put JavaScript?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], answer: "<script>" },
  { question: "How do you create a function in JavaScript?", options: ["function myFunction()", "def myFunction()", "create myFunction()", "func myFunction()"], answer: "function myFunction()" },
  { question: "Which symbol is used for comments?", options: ["//", "/* */", "#", "<!-- -->"], answer: "//" },
  { question: "How do you declare a variable?", options: ["var name", "variable name", "v name", "dim name"], answer: "var name" },
  { question: "Which keyword is used to create a constant?", options: ["var", "let", "constant", "const"], answer: "const" },
  { question: "How can you write 'Hello' in an alert box?", options: ["msg('Hello')", "alert('Hello')", "prompt('Hello')", "msgBox('Hello')"], answer: "alert('Hello')" },
  { question: "Which operator is used for addition?", options: ["+", "*", "-", "/"], answer: "+" },
  { question: "Which event occurs when a user clicks a button?", options: ["onchange", "onclick", "onmouseclick", "onhover"], answer: "onclick" },
  { question: "How do you call a function named `startGame`?", options: ["call startGame", "call(startGame)", "startGame()", "run startGame()"], answer: "startGame()" },
];

  const handleAnswer = (opt) => {
    if (opt === questions[index].answer) setScore(score + 1);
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
      <h1 className="text-3xl font-bold mb-6">🧮 Easy Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].question}</h2>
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

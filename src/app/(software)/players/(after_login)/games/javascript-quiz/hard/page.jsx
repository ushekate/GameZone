"use client";
import { useState } from "react";

export default function HardHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

const questions = [
  { question: "What is the value of `this` in a regular function (non-arrow)?", options: ["Global object", "Undefined", "Depends on how function is called", "Always window"], answer: "Depends on how function is called" },
  { question: "What does `call()` method do?", options: ["Calls a function immediately with given `this`", "Delays function call", "Creates a copy of function", "Defines new method"], answer: "Calls a function immediately with given `this`" },
  { question: "Which method is used to remove the last element of an array?", options: ["pop()", "shift()", "splice()", "slice()"], answer: "pop()" },
  { question: "What is a closure in JavaScript?", options: ["A function inside another function that remembers outer variables", "A function that runs once", "A private variable", "A callback function"], answer: "A function inside another function that remembers outer variables" },
  { question: "What will be output of `[1,2,3] + [4,5,6]`?", options: ["[1,2,3,4,5,6]", "'1,2,34,5,6'", "Error", "undefined"], answer: "'1,2,34,5,6'" },
  { question: "Which of these is NOT a primitive type?", options: ["Number", "Boolean", "Object", "String"], answer: "Object" },
  { question: "What is the output of `typeof NaN`?", options: ["number", "NaN", "undefined", "object"], answer: "number" },
  { question: "How can you create a Promise?", options: ["new Promise()", "Promise.create()", "createPromise()", "new promise[]"], answer: "new Promise()" },
  { question: "Which method executes code after a delay?", options: ["setTimeout()", "delay()", "wait()", "setInterval()"], answer: "setTimeout()" },
  { question: "Which ES6 feature allows unpacking arrays/objects?", options: ["Spread/Destructuring", "Hoisting", "Callbacks", "Closures"], answer: "Spread/Destructuring" },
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
      <h1 className="text-3xl font-bold mb-6">🔥 Hard Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].question}</h2>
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
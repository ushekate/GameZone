"use client";
import { useState } from "react";

export default function HardJavaQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is the parent class of all exception classes?", a: "Throwable", options: ["Exception", "Error", "Throwable", "RuntimeException"] },
    { q: "Which collection class allows you to store unique elements?", a: "Set", options: ["List", "Set", "ArrayList", "Vector"] },
    { q: "What is the output of 10/0 in Java?", a: "ArithmeticException", options: ["0", "Infinity", "ArithmeticException", "NaN"] },
    { q: "What is JVM responsible for?", a: "Executing Java bytecode", options: ["Compiling code", "Executing Java bytecode", "Linking classes", "Parsing source code"] },
    { q: "Which keyword is used for exception handling?", a: "try", options: ["throw", "try", "catch", "final"] },
    { q: "Which interface provides total ordering on objects?", a: "Comparable", options: ["Comparator", "Comparable", "Iterable", "Cloneable"] },
    { q: "Which keyword is used to stop a thread?", a: "stop()", options: ["exit()", "kill()", "stop()", "terminate()"] },
    { q: "What is method overloading?", a: "Same method name with different parameters", options: ["Same name & return type", "Same name with different parameters", "Different classes", "Same body"] },
    { q: "What is the purpose of the transient keyword?", a: "Prevents serialization", options: ["For threads", "Prevents serialization", "For static methods", "For synchronization"] },
    { q: "Which collection is synchronized?", a: "Vector", options: ["ArrayList", "Vector", "HashMap", "LinkedList"] },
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
      <h1 className="text-3xl font-bold mb-6">🔴 Hard Level</h1>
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

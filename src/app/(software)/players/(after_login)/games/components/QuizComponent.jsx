"use client";
import { useState } from "react";

export default function QuizComponent({ title, level, questions, color }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (opt) => {
    if (opt === questions[index].answer) setScore(score + 1);
    setIndex(index + 1);
  };

  if (index >= questions.length) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white text-center">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-xl mb-8">
          Your Score: {score} / {questions.length}
        </p>
        <button
          onClick={() => window.history.back()}
          className="bg-indigo-500 hover:bg-indigo-600 px-6 py-2 rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">
        {title} - {level} Level
      </h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].question}</h2>
        <div className="grid gap-3">
          {questions[index].options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              className={`${color} hover:opacity-90 rounded-lg py-2 text-lg transition`}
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

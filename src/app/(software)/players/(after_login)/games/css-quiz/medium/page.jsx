"use client";
import { useState } from "react";

export default function MediumHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

const questions = [
  { question: "Which property controls the z-order of positioned elements?", options: ["stack", "z-order", "z-index", "order"], answer: "z-index" },
  { question: "What value of display creates a block-level flex container?", options: ["block", "inline", "flex", "grid"], answer: "flex" },
  { question: "Which property sets the space inside an element’s border?", options: ["margin", "padding", "spacing", "gap"], answer: "padding" },
  { question: "How can you create a circle in CSS?", options: ["border-radius:100%", "shape:circle", "round:50%", "radius:circle"], answer: "border-radius:100%" },
  { question: "Which CSS property is used for shadows?", options: ["text-shadow", "shadow", "box-shadow", "background-shadow"], answer: "box-shadow" },
  { question: "What does `position: relative` mean?", options: ["Moves freely", "Static position", "Positioned relative to its normal position", "Fixed to viewport"], answer: "Positioned relative to its normal position" },
  { question: "Which shorthand defines all margin sides?", options: ["margin-all", "margin", "margin-sides", "padding"], answer: "margin" },
  { question: "Which property sets the flex direction?", options: ["direction", "flex-direction", "layout", "flow"], answer: "flex-direction" },
  { question: "Which value of position makes an element stay fixed while scrolling?", options: ["absolute", "relative", "fixed", "sticky"], answer: "fixed" },
  { question: "Which selector targets an element with both `.a` and `.b`?", options: [".a .b", ".a,.b", ".a.b", ".a+b"], answer: ".a.b" },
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
      <h1 className="text-3xl font-bold mb-6">🧠 Medium Level</h1>
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl mb-4">{questions[index].question}</h2>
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

"use client";
import { useState } from "react";

export default function HardHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

const questions = [
  { question: "What does the `:nth-child(odd)` selector do?", options: ["Selects even elements", "Selects odd elements", "Selects first element", "None"], answer: "Selects odd elements" },
  { question: "Which CSS feature enables grid-based layouts?", options: ["Flexbox", "CSS Grid", "Float", "Position"], answer: "CSS Grid" },
  { question: "What is the default flex direction?", options: ["row", "column", "row-reverse", "column-reverse"], answer: "row" },
  { question: "Which pseudo-class styles an element when hovered?", options: [":hover", ":focus", ":active", ":link"], answer: ":hover" },
  { question: "How do you apply styles only on screens below 600px width?", options: ["@small-screen", "@media(max-width:600px)", "@screen600", "@responsive"], answer: "@media(max-width:600px)" },
  { question: "Which CSS function is used for color transparency?", options: ["rgba()", "alpha()", "opacity()", "transparency()"], answer: "rgba()" },
  { question: "What property makes text unselectable?", options: ["user-select", "no-select", "disable-select", "text-select"], answer: "user-select" },
  { question: "How to align flex items vertically?", options: ["align-items", "justify-content", "align-content", "flex-align"], answer: "align-items" },
  { question: "Which property creates a smooth animation?", options: ["transition", "animation", "transform", "motion"], answer: "transition" },
  { question: "Which property specifies the name of the grid area?", options: ["grid-template", "grid-area", "grid-name", "grid-part"], answer: "grid-area" },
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

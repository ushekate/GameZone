"use client";
import { useState } from "react";

export default function EasyHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

const questions = [
  { question: "What does CSS stand for?", options: ["Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style Syntax"], answer: "Cascading Style Sheets" },
  { question: "Which property is used to change text color?", options: ["font-color", "text-color", "color", "fgcolor"], answer: "color" },
  { question: "Which property is used to change background color?", options: ["bgcolor", "background", "background-color", "color"], answer: "background-color" },
  { question: "How do you center text in CSS?", options: ["align:center", "text-align:center", "center-text", "font:center"], answer: "text-align:center" },
  { question: "Which unit is relative to font size of the element?", options: ["px", "em", "cm", "pt"], answer: "em" },
  { question: "Which property changes font size?", options: ["font-style", "font-size", "text-size", "font-weight"], answer: "font-size" },
  { question: "What is the default position value?", options: ["absolute", "relative", "static", "fixed"], answer: "static" },
  { question: "How to make text bold?", options: ["font:bold", "style:bold", "font-weight:bold", "text:bold"], answer: "font-weight:bold" },
  { question: "Which property controls spacing between letters?", options: ["letter-spacing", "word-spacing", "line-height", "spacing"], answer: "letter-spacing" },
  { question: "Which selector targets all `<p>` elements?", options: ["p{}", ".p{}", "#p{}", "*p{}"], answer: "p{}" },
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













// import QuizPage from "../../components/QuizPage";

// const questions = [
//   { question: "What does CSS stand for?", options: ["Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style Syntax"], answer: "Cascading Style Sheets" },
//   { question: "Which property is used to change text color?", options: ["font-color", "text-color", "color", "fgcolor"], answer: "color" },
//   { question: "Which property is used to change background color?", options: ["bgcolor", "background", "background-color", "color"], answer: "background-color" },
//   { question: "How do you center text in CSS?", options: ["align:center", "text-align:center", "center-text", "font:center"], answer: "text-align:center" },
//   { question: "Which unit is relative to font size of the element?", options: ["px", "em", "cm", "pt"], answer: "em" },
//   { question: "Which property changes font size?", options: ["font-style", "font-size", "text-size", "font-weight"], answer: "font-size" },
//   { question: "What is the default position value?", options: ["absolute", "relative", "static", "fixed"], answer: "static" },
//   { question: "How to make text bold?", options: ["font:bold", "style:bold", "font-weight:bold", "text:bold"], answer: "font-weight:bold" },
//   { question: "Which property controls spacing between letters?", options: ["letter-spacing", "word-spacing", "line-height", "spacing"], answer: "letter-spacing" },
//   { question: "Which selector targets all `<p>` elements?", options: ["p{}", ".p{}", "#p{}", "*p{}"], answer: "p{}" },
// ];

// export default function Page() {
//   return <QuizPage title="CSS Quiz - Easy Level" questions={questions} />;
// }

"use client";
import { useState } from "react";

export default function HardHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
  { q: "Which HTML5 element is used for self-contained content like a blog post?", a: "<article>", options: ["<section>", "<div>", "<article>", "<aside>"] },
  { q: "What is the purpose of the <main> element?", a: "It specifies the main content of the document", options: ["Defines sidebar", "Specifies main content", "Contains footer", "Defines navigation"] },
  { q: "Which tag is used to draw graphics on the web?", a: "<canvas>", options: ["<draw>", "<graphic>", "<canvas>", "<svg>"] },
  { q: "Which HTML element provides a hint to the user about expected input?", a: "placeholder", options: ["title", "placeholder", "label", "alt"] },
  { q: "What does the 'autocomplete' attribute in forms do?", a: "Controls whether the browser should autocomplete fields", options: ["Adds animation", "Stores cookies", "Controls autocomplete", "Formats input"] },
  { q: "What tag defines the relationship between a document and an external resource?", a: "<link>", options: ["<meta>", "<link>", "<rel>", "<style>"] },
  { q: "What is the use of the <meta> tag?", a: "Provides metadata about the HTML document", options: ["Shows links", "Displays data", "Provides metadata", "Adds images"] },
  { q: "Which tag defines embedded sound?", a: "<audio>", options: ["<sound>", "<media>", "<audio>", "<voice>"] },
  { q: "Which attribute specifies that an input field must be filled before submitting?", a: "required", options: ["validate", "required", "checked", "must"] },
  { q: "Which tag defines a client-side image map?", a: "<map>", options: ["<map>", "<usemap>", "<imagemap>", "<area>"] },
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

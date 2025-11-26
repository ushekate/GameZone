"use client";
import { useState } from "react";

export default function MediumHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
  { q: "Which HTML attribute specifies an alternate text for an image?", a: "alt", options: ["title", "alt", "src", "longdesc"] },
  { q: "How can you make a numbered list?", a: "<ol>", options: ["<ul>", "<ol>", "<dl>", "<list>"] },
  { q: "Which element is used for a dropdown list?", a: "<select>", options: ["<input type='list'>", "<select>", "<dropdown>", "<option>"] },
  { q: "What is the correct HTML for a checkbox?", a: "<input type='checkbox'>", options: ["<checkbox>", "<input type='check'>", "<input type='checkbox'>", "<check>"] },
  { q: "How do you create a text area in HTML?", a: "<textarea>", options: ["<input type='text'>", "<textbox>", "<textarea>", "<input type='textarea'>"] },
  { q: "What is the purpose of the <fieldset> tag?", a: "To group related elements in a form", options: ["To add border to form", "To group related elements in a form", "To reset form", "To submit data"] },
  { q: "Which tag defines a caption for a table?", a: "<caption>", options: ["<title>", "<caption>", "<thead>", "<summary>"] },
  { q: "What is the correct HTML for including an external CSS file?", a: "<link rel='stylesheet' href='style.css'>", options: ["<css src='style.css'>", "<stylesheet>style.css</stylesheet>", "<link rel='stylesheet' href='style.css'>", "<style src='style.css'>"] },
  { q: "What tag defines a navigation link section?", a: "<nav>", options: ["<menu>", "<navigation>", "<nav>", "<section>"] },
  { q: "Which HTML tag is used to play video?", a: "<video>", options: ["<media>", "<movie>", "<video>", "<mp4>"] },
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

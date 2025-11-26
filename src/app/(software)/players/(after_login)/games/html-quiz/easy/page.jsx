"use client";
import { useState } from "react";

export default function EasyHtmlQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

const questions = [
  { q: "What does HTML stand for?", a: "Hyper Text Markup Language", options: ["High Text Machine Language", "Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"] },
  { q: "Who is making the Web standards?", a: "World Wide Web Consortium", options: ["Microsoft", "Mozilla", "Google", "World Wide Web Consortium"] },
  { q: "Choose the correct HTML element for the largest heading:", a: "<h1>", options: ["<heading>", "<h6>", "<h1>", "<head>"] },
  { q: "What is the correct HTML element for inserting a line break?", a: "<br>", options: ["<break>", "<lb>", "<br>", "<b>"] },
  { q: "What is the correct HTML for adding a background color?", a: "<body style='background-color:yellow;'>", options: ["<body bg='yellow'>", "<background>yellow</background>", "<body style='background-color:yellow;'>", "<body color='yellow'>"] },
  { q: "Which tag is used for a hyperlink?", a: "<a>", options: ["<a>", "<link>", "<href>", "<url>"] },
  { q: "What tag is used for a numbered list?", a: "<ol>", options: ["<ul>", "<ol>", "<li>", "<list>"] },
  { q: "What tag creates a table row?", a: "<tr>", options: ["<table>", "<tr>", "<td>", "<th>"] },
  { q: "What tag displays an image?", a: "<img>", options: ["<image>", "<pic>", "<img>", "<src>"] },
  { q: "Which tag defines important text?", a: "<strong>", options: ["<b>", "<i>", "<important>", "<strong>"] },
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














// "use client";
// import { useState } from "react";

// const questions = [
//   { q: "What does HTML stand for?", a: "Hyper Text Markup Language", options: ["High Text Machine Language", "Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"] },
//   { q: "Who is making the Web standards?", a: "World Wide Web Consortium", options: ["Microsoft", "Mozilla", "Google", "World Wide Web Consortium"] },
//   { q: "Choose the correct HTML element for the largest heading:", a: "<h1>", options: ["<heading>", "<h6>", "<h1>", "<head>"] },
//   { q: "What is the correct HTML element for inserting a line break?", a: "<br>", options: ["<break>", "<lb>", "<br>", "<b>"] },
//   { q: "What is the correct HTML for adding a background color?", a: "<body style='background-color:yellow;'>", options: ["<body bg='yellow'>", "<background>yellow</background>", "<body style='background-color:yellow;'>", "<body color='yellow'>"] },
//   { q: "Which tag is used for a hyperlink?", a: "<a>", options: ["<a>", "<link>", "<href>", "<url>"] },
//   { q: "What tag is used for a numbered list?", a: "<ol>", options: ["<ul>", "<ol>", "<li>", "<list>"] },
//   { q: "What tag creates a table row?", a: "<tr>", options: ["<table>", "<tr>", "<td>", "<th>"] },
//   { q: "What tag displays an image?", a: "<img>", options: ["<image>", "<pic>", "<img>", "<src>"] },
//   { q: "Which tag defines important text?", a: "<strong>", options: ["<b>", "<i>", "<important>", "<strong>"] },
// ];

// export default function HTMLEasyQuiz() {
//   const [current, setCurrent] = useState(0);
//   const [score, setScore] = useState(0);
//   const [finished, setFinished] = useState(false);

//   const handleAnswer = (opt) => {
//     if (opt === questions[current].a) setScore(score + 1);
//     const next = current + 1;
//     if (next < questions.length) setCurrent(next);
//     else setFinished(true);
//   };

//   if (finished)
//     return (
//       <div className="min-h-screen bg-green-900 flex flex-col justify-center items-center text-white">
//         <h1 className="text-3xl font-bold mb-4">Quiz Completed 🎉</h1>
//         <p className="text-xl">Your Score: {score} / {questions.length}</p>
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-8">
//       <h2 className="text-2xl font-bold mb-6">HTML Easy Level</h2>
//       <p className="text-lg mb-4">{questions[current].q}</p>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
//         {questions[current].options.map((opt) => (
//           <button key={opt} onClick={() => handleAnswer(opt)} className="bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl">
//             {opt}
//           </button>
//         ))}
//       </div>
//       <p className="mt-4 text-gray-400">Question {current + 1} of {questions.length}</p>
//     </div>
//   );
// }

"use client";
import { useRouter } from "next/navigation";

export default function JavascriptQuizPage() {
  const router = useRouter();

  const handleLevelClick = (level) => {
    router.push(`/players/games/javascript-quiz/${level}`);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-8">🧮 JAVASCRIPT Quiz</h1>
      <h2 className="text-lg text-gray-400 mb-6">Choose Difficulty</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {["easy", "medium", "hard"].map((level) => (
          <button
            key={level}
            onClick={() => handleLevelClick(level)}
            className={`rounded-2xl py-4 px-8 text-xl font-semibold shadow-md hover:scale-105 transition-transform ${
              level === "easy"
                ? "bg-green-500 hover:bg-green-600"
                : level === "medium"
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}














// "use client";
// import { useState } from "react";

// export default function QuizPage({ title, questions }) {
//   const [current, setCurrent] = useState(0);
//   const [score, setScore] = useState(0);
//   const [showResult, setShowResult] = useState(false);

//   const handleAnswer = (isCorrect) => {
//     if (isCorrect) setScore(score + 1);
//     const next = current + 1;
//     if (next < questions.length) setCurrent(next);
//     else setShowResult(true);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex flex-col justify-center items-center p-4">
//       <h1 className="text-3xl font-bold mb-6 text-indigo-700">{title}</h1>

//       {!showResult ? (
//         <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
//           <h2 className="text-lg font-semibold mb-4">
//             Q{current + 1}. {questions[current].question}
//           </h2>
//           <div className="space-y-3">
//             {questions[current].options.map((opt, i) => (
//               <button
//                 key={i}
//                 onClick={() => handleAnswer(opt === questions[current].answer)}
//                 className="w-full bg-indigo-100 hover:bg-indigo-200 rounded-lg p-3 text-left"
//               >
//                 {opt}
//               </button>
//             ))}
//           </div>
//         </div>
//       ) : (
//         <div className="text-center bg-white p-6 rounded-xl shadow-lg">
//           <h2 className="text-2xl font-bold text-indigo-700 mb-4">Quiz Complete!</h2>
//           <p className="text-lg">Your Score: {score} / {questions.length}</p>
//         </div>
//       )}
//     </div>
//   );
// }

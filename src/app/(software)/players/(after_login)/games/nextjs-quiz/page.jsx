"use client";
import { useRouter } from "next/navigation";

export default function NextjsQuizPage() {
  const router = useRouter();

  const handleLevelClick = (level) => {
    router.push(`/players/games/nextjs-quiz/${level}`);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-8">⚡ Next.js Quiz</h1>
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

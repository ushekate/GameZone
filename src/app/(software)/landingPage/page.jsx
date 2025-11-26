'use client';
import React from "react";
import { useRouter } from "next/navigation";

const HeroSection = () => {
    const router = useRouter();

    const handleExploreGames = () => {
        router.push("/players/login");
    };

  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-indigo-900 to-slate-900">
      <h1 className="text-5xl font-bold mb-4">Play. Compete. Win.</h1>
      <p className="text-lg text-gray-300 mb-6 max-w-xl">
        Experience the best online games with friends and players worldwide.
      </p>
      <button onClick={handleExploreGames} className="bg-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-500 transition">
        Explore Games
      </button>
    </section>
  );
};

export default HeroSection;

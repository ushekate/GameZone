'use client';

import Link from 'next/link';

const games = [
  // {
  //   name: 'Maths Quiz',
  //   slug: 'maths-quiz',
  //   description: 'Test your math skills with this quiz game!',
  // },
  // {
  //   name: 'Science Quiz',
  //   slug: 'science-quiz',
  //   description: 'Test your science knowledge with this quiz game!',
  // },
  // {
  //   name: 'Gk Quiz',
  //   slug: 'gk-quiz',
  //   description: 'Test your general knowledge with this quiz game!',
  // },
  {
    name: 'HTML Quiz',
    slug: 'html-quiz',
    description: 'Test your HTML knowledge with this quiz game!',
  },
  {
    name: 'CSS Quiz',
    slug: 'css-quiz',
    description: 'Test your CSS knowledge with this quiz game!',
  },
  {
    name: 'JavaScript Quiz',
    slug: 'javascript-quiz',
    description: 'Test your JavaScript knowledge with this quiz game!',
  },
  {
    name: 'React Quiz',
    slug: 'react-quiz',
    description: 'Test your React knowledge with this quiz game!',
  },
  {
    name: 'Next.js Quiz',
    slug: 'nextjs-quiz',
    description: 'Test your Next.js knowledge with this quiz game!',
  },
  {
    name: 'Python Quiz',
    slug: 'python-quiz',
    description: 'Test your Python knowledge with this quiz game!',
  },
  {
    name: 'Java Quiz',
    slug: 'java-quiz',
    description: 'Test your Java knowledge with this quiz game!',
  },
  {
    name: 'C++ Quiz',
    slug: 'c++-quiz',
    description: 'Test your C++ knowledge with this quiz game!',
  },
  {
    name: 'C# Quiz',
    slug: 'c#-quiz',
    description: 'Test your C# knowledge with this quiz game!',
  },
  {
    name: 'C Quiz',
    slug: 'c-quiz',
    description: 'Test your C knowledge with this quiz game!',
  },
  {
    name: 'PHP Quiz',
    slug: 'php-quiz',
    description: 'Test your PHP knowledge with this quiz game!',
  },
  {
    name: 'SQL Quiz',
    slug: 'sql-quiz',
    description: 'Test your SQL knowledge with this quiz game!',
  },
  {
    name: 'Ruby Quiz',
    slug: 'ruby-quiz',
    description: 'Test your Ruby knowledge with this quiz game!',
  },
  // {
  //   name: 'Tic Tac Toe',
  //   slug: 'tic-tac-toe',
  //   description: 'Play the classic Tic Tac Toe game!',
  // },
  // {
  //   name: 'Memory Match',
  //   slug: 'memory-match',
  //   description: 'Find matching pairs in this fun memory game.',
  // },
  // {
  //   name: 'Rock Paper Scissors',
  //   slug: 'rock-paper-scissors',
  //   description: 'Rock, paper, scissors against the computer!',
  // },
  // {
  //   name: 'Snake',
  //   slug: 'snake',
  //   description: 'Snake Game'
  // },
  // {
  //   name: 'Brain Buzz',
  //   slug: 'brainbuzz',
  //   description: 'A game of quick thinking and fast reflexes.',
  // },
  // {
  //   name: 'Study Sprint',
  //   slug: 'study-sprint',
  //   description: 'A timed study session with a fun twist.',
  // },
  // {
  //   name: 'Vault Unlock',
  //   slug: 'vault-unlock',
  //   description: 'A challenging puzzle game.',
  // },
  // {
  //   name: '2048 Puzzple',
  //   slug: '2048Game',
  //   description: 'A number puzzle game.',
  // },
  // {
  //   name: 'Flappy Bird',
  //   slug: 'flappybird',
  //   description: 'A classic game of avoiding obstacles.',
  // },
  // {
  //   name: 'Pong',
  //   slug: 'pong',
  //   description: 'A classic game of table tennis.',
  // },
  // {
  //   name: 'Tetris',
  //   slug: 'tetris',
  //   description: 'A classic game of falling blocks.',
  // },
  // {
  //   name: 'Space Invaders',
  //   slug: 'spaceinvaders',
  //   description: 'A classic game of shooting aliens.',
  // },
  // {
  //   name: 'Whack-a-Mole',
  //   slug: 'WhackAMole',
  //   description: 'A classic game of whacking moles.',
  // }
];

export default function GamesHub() {
  return (
    <main className="element1 min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-center text-blue-700 pt-10 mb-10">Play Games</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-10">
        {games.map((game) => (
          <div
            key={game.slug}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between"
          >
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">{game.name}</h2>
            <p className="text-gray-600 mb-4">{game.description}</p>
            <Link
              href={`/players/games/${game.slug}`}
              className="inline-block text-center bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
            >
              Play
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}


// app/dashboard/components/CourseCastle.tsx
"use client";

import Link from "next/link";

interface CourseCastleProps {
  title: string;
  href: string;
  progress: number;       // 0–100
  mastery: string;        // e.g. "Novice", "Adept", "Master"
  proficiency: string;    // e.g. "Amateur", "Skilled"
  ranking: string;        // e.g. "Unranked", "Bronze", "Gold"
}

export default function CourseCastle({
  title,
  href,
  progress,
  mastery,
  proficiency,
  ranking,
}: CourseCastleProps) {
  return (
    <Link href={href}>
      <div className="group w-56 bg-blue-900 rounded-lg shadow-lg p-4 hover:bg-indigo-600 transition-all cursor-pointer">
        {/* Castle icon */}
        <div className="text-5xl mb-2 text-center">🏰</div>

        {/* Course title */}
        <h2 className="text-center text-white font-bold text-lg mb-3">
          {title}
        </h2>

        {/* Stats section */}
        <div className="space-y-1 text-sm text-gray-300">
          {/* Progress bar */}
          <div>
            <span className="block text-xs">Progress</span>
            <div className="w-full bg-gray-700 rounded h-2">
              <div
                className="bg-green-500 h-2 rounded"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <p>Mastery: <span className="font-semibold">{mastery}</span></p>
          <p>Proficiency: <span className="font-semibold">{proficiency}</span></p>
          <p>Ranking: <span className="font-semibold">{ranking}</span></p>
        </div>
      </div>
    </Link>
  );
}

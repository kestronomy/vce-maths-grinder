'use client'; 

import Link from "next/link";
export default function Homepage() {
  return (
    <>
      <header className="flex items-center gap-3 py-2 px-4 w-full bg-black/50 backdrop-blur z-20 border-">
        <img
          src="/Bazaart_20251002_091105_499_cleanup__2_-removebg-preview.png"
          alt="VCE Maths Grinder Logo"
          className="w-20 h-20 object-contain"
        />
        <span className="text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-500 to-pink-400" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>VCE Maths Grinder</span>
      </header>
      <div className="font-sans relative min-h-screen p-20 pb-20">
        <main className="flex flex-col gap-[32px] row-start-2 items-center md:items-start">
          <h1 className="-4xl font-black text-center md:text-ltexteft">Make VCE Maths like an adventure, not torture.</h1>
          <p className="mt-2 text-lg text-center md:text-left max-w-xl">Master Methods and Specialist with our engaging lessons and games! ♥</p>
          <div className="flex flex-col md:flex-row gap-4 mt-6 mb-2 items-center">
            <div className="flex-1 flex gap-4">
                      <Link
                        href="/signup"
                        className="rounded-full bg-blue-900 hover:bg-blue-500 text-white font-semibold px-8 py-3 text-lg transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
                      >
                        Get Started
                      </Link>
                      <Link
                        href="/login"
                        className="rounded-full bg-gray-300 hover:bg-gray-400 text-blue-900 font-semibold px-8 py-3 text-lg transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
                      >
                        I have an account
                      </Link>
            </div>
            <div className="flex-1 flex justify-end">
              <img
                src="/121747033.avif"
                alt="Student looking at maths on chalkboard"
                className="w-80 h-56 object-cover rounded-xl shadow-lg md:ml-16 md:mr-[-80px]"
              />
            </div>
          </div>
        </main>
        <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center relative">
        </footer>
      </div>
      <div className="sm:p-20">
        <h1 className="text-4xl font-bold text-blue-300 text-center mb-6 mt-16">Content</h1>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          <div className="flex-1 bg-white/80 rounded-2xl shadow-lg p-8 flex flex-col gap-4 border border-gray-200">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Methods Units 1-4</h2>
            <p className="text-gray-700 mb-2">Topics covered:</p>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>Functions, Relations, Graphs</li>
              <li>Algebra, Number, Structure</li>
              <li>Calculus</li>
              <li>Probability, Data Analysis, Statistics</li>
              <li>Trigonometry</li>
              <li>And more...</li>
            </ul>
          </div>
          <div className="flex-1 bg-white/80 rounded-2xl shadow-lg p-8 flex flex-col gap-4 border border-gray-200">
            <h2 className="text-2xl font-bold text-purple-800 mb-2">Specialist Units 1-4</h2>
            <p className="text-gray-700 mb-2">Topics covered:</p>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>Discrete maths</li>
              <li>Algebra, Proofs, Logic</li>
              <li>Trigonometry, Vectors</li>
              <li>Functions, Complex numbers</li>
              <li>Advanced Calculus</li>
              <li>Probability, Data Analysis, Statistics</li>
              <li>And more...</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="sm:p-20">
        <h1 className="text-4xl font-bold text-blue-300 text-center mb-6 mt-16">Why Choose Us?</h1>
      
          <li className="text gray-500 mb-20 text-center">Effective comprehensive lessons, interactive and adaptive quizzes, in-depth explanations, engaging activities like maths-related games to help students understand and prepare better for tests</li>
          <li className="text gray-500 mb-20 text-center">Backed up by science to support students to develop their cognitive, problem-solving, and memory skills to nurture their academic endeavours</li>
          <li className="text gray-500 mb-20 text-center">Especially targeted for younger students by making education fun, engaging, and addicting</li>
      </div>
    </>
  );
}

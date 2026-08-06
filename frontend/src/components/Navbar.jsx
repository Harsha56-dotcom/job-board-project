import React from 'react';

export default function Navbar({ activePage, setActivePage }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActivePage && setActivePage('home')}>
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">
            J
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Job<span className="text-indigo-600">Board</span>
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-3">
          <button
            onClick={() => setActivePage && setActivePage('home')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activePage === 'home'
                ? 'text-slate-900 bg-slate-100'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Find Jobs
          </button>
          <button
            onClick={() => setActivePage && setActivePage('dashboard')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-sm hover:shadow"
          >
            Recruiter Portal
          </button>
        </nav>
      </div>
    </header>
  );
}
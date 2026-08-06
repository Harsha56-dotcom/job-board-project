import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  // This helps us know which page is active to highlight the right button
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">
            J
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Job<span className="text-indigo-600">Board</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-3">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/') 
                ? 'text-slate-900 bg-slate-100'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Find Jobs
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-sm hover:shadow"
          >
            Recruiter Portal
          </Link>
        </nav>
      </div>
    </header>
  );
}
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* The Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tight">
          JobBoard.
        </Link>
        
        {/* The Navigation Links */}
        <div className="flex gap-6 items-center">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
            Find Jobs
          </Link>
          <Link 
            to="/dashboard" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
          >
            Recruiter Portal
          </Link>
        </div>
      </div>
    </nav>
  );
}
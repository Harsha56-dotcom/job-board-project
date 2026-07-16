import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; // 1. Import the Navbar
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import JobDetails from './pages/JobDetails';

function App() {
  return (
    <BrowserRouter>
      {/* A layout wrapper to give the whole app a light gray background */}
      <div className="min-h-screen bg-gray-50">
        
        {/* 2. Place Navbar above the Routes */}
        <Navbar /> 
        
        {/* 3. Wrap routes in a main tag to center the page content */}
        <main className="max-w-7xl mx-auto w-full pt-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/job/:id" element={<JobDetails />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
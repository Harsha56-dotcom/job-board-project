import { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';

export default function Home() {
  // 1. Set up state variables
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState('All');

  // 2. Fetch data from the backend when the component loads
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('https://job-board-project-0nhv.onrender.com/api/jobs');
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      }
    };
    fetchJobs();
  }, []); // The empty array means this only runs once when the page loads

  // 3. Filter logic
  const filteredJobs = filter === 'All' 
    ? jobs 
    : jobs.filter((job) => job.type === filter);

  // 4. Render the UI
  return (
    <div className="px-6 pb-12">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Find your next tech role.
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Discover remote and local opportunities matching your skills.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex justify-center gap-4 mb-8">
        {['All', 'Full-time', 'Part-time', 'Remote'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              filter === type 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Job Grid */}
      {filteredJobs.length === 0 ? (
        <p className="text-center text-gray-500">No jobs found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>
          <p className="text-gray-600 font-medium">{job.company}</p>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
          {job.type}
        </span>
      </div>
      
      <div className="mt-4 text-sm text-gray-500 flex gap-4">
        <span>📍 {job.location}</span>
        <span>💰 {job.salary}</span>
      </div>

      <div className="mt-6">
        <Link 
          to={`/job/${job.id}`}
          className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
        >
          View Details &rarr;
        </Link>
      </div>
    </div>
  );
}
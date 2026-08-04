import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 1. New state to track if we are editing an existing job (holds the ID)
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '', company: '', type: 'Full-time', location: '', salary: '', description: ''
  });

  const fetchJobs = async () => {
    try {
      const response = await fetch('https://job-board-project-0nhv.onrender.com/api/jobs');
      const data = await response.json();
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Helper function to safely close and reset the modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditId(null);
    setFormData({ title: '', company: '', type: 'Full-time', location: '', salary: '', description: '' });
  };

  // 2. Updated Submit: Handles both POST (Create) and PUT (Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editId

         ? `https://job-board-project-0nhv.onrender.com/api/jobs/${editId}`
         : 'https://job-board-project-0nhv.onrender.com/api/jobs';

      const method = editId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        closeModal();
        fetchJobs(); 
      }
    } catch (error) {
      console.error('Error saving job:', error);
    }
  };

  // 3. Populate form for Editing
  const handleEdit = (job) => {
    setFormData(job); // Fills the form with the existing job data
    setEditId(job.id); // Tells handleSubmit to use PUT instead of POST
    setIsModalOpen(true);
  };

  // 4. Handle Deleting with a confirmation prompt
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) return;

    try {
      const response = await fetch(`https://job-board-project-0nhv.onrender.com/api/jobs/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) fetchJobs();
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  return (
    <div className="px-6 pb-12 max-w-7xl mx-auto">
      <div className="flex justify-between items-center py-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Recruiter Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your job postings here.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md font-medium transition-colors"
        >
          + Post New Job
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
              <th className="p-4 font-semibold">Job Title</th>
              <th className="p-4 font-semibold">Company</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold">Location</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-gray-900 font-medium">{job.title}</td>
                <td className="p-4 text-gray-600">{job.company}</td>
                <td className="p-4 text-gray-600">{job.type}</td>
                <td className="p-4 text-gray-600">{job.location}</td>
                <td className="p-4 flex justify-end gap-3">
                  <button onClick={() => handleEdit(job)} className="text-blue-600 hover:text-blue-800 font-medium">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(job.id)} className="text-red-600 hover:text-red-800 font-medium">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 w-full max-w-lg shadow-xl">
            {/* Dynamic Modal Title */}
            <h2 className="text-2xl font-bold mb-6">
              {editId ? 'Edit Job Posting' : 'Post a New Job'}
            </h2>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input required name="title" value={formData.title} onChange={handleChange} placeholder="Job Title" className="border p-2 rounded w-full" />
              <input required name="company" value={formData.company} onChange={handleChange} placeholder="Company Name" className="border p-2 rounded w-full" />
              
              <div className="flex gap-4">
                <select name="type" value={formData.type} onChange={handleChange} className="border p-2 rounded w-1/2">
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Remote">Remote</option>
                </select>
                <input required name="location" value={formData.location} onChange={handleChange} placeholder="Location" className="border p-2 rounded w-1/2" />
              </div>

              <input required name="salary" value={formData.salary} onChange={handleChange} placeholder="Salary" className="border p-2 rounded w-full" />
              <textarea required name="description" value={formData.description} onChange={handleChange} placeholder="Job Description" rows="4" className="border p-2 rounded w-full"></textarea>
              
              <div className="flex justify-end gap-4 mt-4">
                <button type="button" onClick={closeModal} className="text-gray-500 hover:text-gray-700 font-medium px-4">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-medium">
                  {/* Dynamic Button Text */}
                  {editId ? 'Update Job' : 'Post Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
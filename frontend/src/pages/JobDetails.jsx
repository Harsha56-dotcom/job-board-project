import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // New States for Application Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', resume: '' });

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/jobs/${id}`);
        const data = await response.json();
        setJob(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('https://job-board-project-0nhv.onrender.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: id,
          applicant_name: formData.name,
          applicant_email: formData.email,
          resume_link: formData.resume
        })
      });
      if (response.ok) {
        alert("Application submitted successfully!");
        setIsModalOpen(false);
      }
    } catch (error) {
      alert("Error submitting application");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 pb-12">
      <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block">&larr; Back to Job Board</Link>
      
      <div className="bg-white p-8 rounded-lg shadow-sm border">
        <h1 className="text-3xl font-bold">{job.title}</h1>
        <p className="text-gray-600 mt-2">{job.company} • {job.location}</p>
        <p className="mt-6 text-gray-700 whitespace-pre-line">{job.description}</p>
        
        {/* Trigger Button */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-md font-semibold"
        >
          Apply Now
        </button>
      </div>

      {/* Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Apply for {job.title}</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input required placeholder="Full Name" className="border p-2 rounded" onChange={(e) => setFormData({...formData, name: e.target.value})} />
              <input required type="email" placeholder="Email Address" className="border p-2 rounded" onChange={(e) => setFormData({...formData, email: e.target.value})} />
              <input required placeholder="Link to Resume (e.g. Google Drive)" className="border p-2 rounded" onChange={(e) => setFormData({...formData, resume: e.target.value})} />
              <div className="flex gap-4 mt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="text-gray-500">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded flex-1">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
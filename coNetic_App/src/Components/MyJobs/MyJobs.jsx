import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJobId, setSelectedJobId] = useState(null);
const navigate = useNavigate();

const jobsPerPage = 4; 

const totalPages = Math.ceil(jobs.length / jobsPerPage);

const paginatedJobs = jobs.slice(
  (currentPage - 1) * jobsPerPage,
  currentPage * jobsPerPage
);
const handlePageChange = (page) => {
  if (page >= 1 && page <= totalPages) {
    setCurrentPage(page);
  }
};
const markJobAsCompleted = async (jobId) => {
  const token = localStorage.getItem("token");

  try {
    await axios.post(
      "http://localhost:5017/api/Job/CompleteJob",
      {
        jobId: jobId,
        isCompleted: true,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === jobId ? { ...job, isCompleted: true } : job
      )
    );
  } catch (err) {
    console.error(" Failed to mark job as completed:", err.response?.data || err.message);
    alert("Failed to complete job. Please try again.");
  }
};



  useEffect(() => {
    const fetchMyJobs = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('You are not logged in.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get('http://localhost:5017/api/Job/GetMyJobs', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
          }
        });

        setJobs(response.data || []);
      } catch (err) {
        console.error(' Failed to fetch jobs:', err);
        setError('Failed to fetch your jobs.');
      } finally {
        setLoading(false);
      }
    };

    fetchMyJobs();
  }, []);



  if (loading) return   <div className="flex justify-center items-center h-32">
        <i className="fas fa-spinner fa-spin text-cyan-400 text-2xl"></i>
      </div>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-3 ">
     <div className="flex justify-between items-center mb-4">
  <h2 className="text-xl font-bold text-gray-800">
    <i className="fa-regular fa-address-card"></i> My Posted Jobs
  </h2>
  <button
   onClick={() => navigate('/FindFreelancers', { state: { source: 'postNow' } })}
    className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded text-sm font-medium shadow"
  >
    <i className="fas fa-plus-circle mr-1"></i> Post Now
  </button>
</div>

      {jobs.length === 0 ? (
       <p className="text-center text-gray-400 mt-10">You haven't posted any jobs yet. Start by creating one!</p>
      ) : (
    paginatedJobs.map((job) => (
  <div
    key={job.id}
   onClick={() => navigate('/FindFreelancers', { state: { source: 'jobClick', jobId: job.id } })}
    className="cursor-pointer bg-white border border-gray-200 rounded-lg p-5 shadow-md hover:shadow-lg transition-shadow duration-300 mb-4"
  >
<div className="flex items-center justify-between">
  <h3 className="text-lg font-bold text-cyan-600 capitalize">
    {job.jobTitle}
  </h3>

  {!job.isCompleted ? (
    <button
      onClick={(e) => {
        e.stopPropagation();
        markJobAsCompleted(job.id);
      }}
      className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
    >
      Mark as Completed
    </button>
  ) : (
    <span className="text-sm text-green-600 font-semibold flex items-center gap-1">
      <i className="fa-regular fa-circle-check"></i> Completed
    </span>
  )}
</div>

    
    <p className="text-gray-800 text-sm"><strong>Role:</strong> {job.role}</p>
    <p className="text-gray-700 text-sm mb-2 line-clamp-3"><strong>Description:</strong> {job.jobDescription}</p>
    <div className="flex flex-wrap gap-2 mt-2">
      {job.skills?.map((skill, idx) => (
        <span key={idx} className="bg-cyan-100 text-black text-xs font-medium mr-2 px-2.5 py-0.5 rounded">
          {skill}
        </span>
      ))}
    </div>
    <p className="text-xs text-gray-500 mt-2">
      Posted on: {new Date(job.startDate).toLocaleDateString("en-US", { dateStyle: "medium" })}
    </p>
  </div>
)
      ))}
      {totalPages > 1 && (
  <div className="flex justify-center mt-6">
    <ul className="inline-flex -space-x-px text-sm">
      <li>
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-s-lg hover:bg-gray-100"
        >
          Previous
        </button>
      </li>

      {Array.from({ length: totalPages }, (_, i) => (
        <li key={i}>
          <button
            onClick={() => handlePageChange(i + 1)}
            className={`px-3 h-8 leading-tight border ${
              currentPage === i + 1
                ? 'text-blue-600 bg-blue-50 border-gray-300'
                : 'text-gray-500 bg-white hover:bg-gray-100 border-gray-300'
            }`}
          >
            {i + 1}
          </button>
        </li>
      ))}

      <li>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100"
        >
          Next
        </button>
      </li>
    </ul>
  </div>
)}

    </div>
  );
}

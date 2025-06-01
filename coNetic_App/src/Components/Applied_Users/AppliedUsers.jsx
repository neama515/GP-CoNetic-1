import React, { useEffect, useState } from 'react';
import axios from 'axios';
import person from '../../Images/image.png';
import { useNavigate } from 'react-router-dom';

export default function AppliedUsers({ jobId }) {
  const [appliedUsers, setAppliedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 4;

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppliedUsers = async () => {
      const token = localStorage.getItem('token');
      if (!token || !jobId) return;

      try {
        const response = await axios.get(`http://localhost:5017/api/Job/GetAppliededUsers`, {
          params: { jobId },
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });

        setAppliedUsers(response.data || []);
      } catch (err) {
        setError('Failed to fetch applied users.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAppliedUsers();
  }, [jobId]);

  const totalPages = Math.ceil(appliedUsers.length / usersPerPage);
  const paginatedUsers = appliedUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  if (loading) return  <div className="flex justify-center items-center h-32">
    <i className="fas fa-spinner fa-spin text-cyan-400 text-2xl"></i>
  </div>;
  if (error) return <p className="text-red-600 text-center">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-4">
     
      {appliedUsers.length === 0 ? (
        <p className="text-gray-500 text-center">No users have applied to this job yet.</p>
      ) : (
        <>
         <h2 className="text-xl font-semibold mb-4 text-gray-800">Users Applied to This Job</h2>
          {paginatedUsers.map((user, idx) => (
            <div
              key={idx}
              className="relative bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition duration-300 mb-4 p-5 flex items-center justify-between gap-4"
            >
              <img
                src={user.image || person}
                alt={user.fullName}
                className="w-20 h-20 rounded-full border object-cover cursor-pointer"
                onClick={() => navigate(`/profile/${user.id}`)}
              />
              <div className="flex-1">
                <h3 className="text-lg font-extrabold text-cyan-600">{user.fullName}</h3>
                <p className="text-sm text-gray-800">{user.jobRole}</p>
                <p className="text-xs text-gray-600">{user.city}, {user.country}</p>
                <div className="flex flex-wrap mt-2 gap-2">
                  {user.skills?.map((skill, i) => (
                    <span key={i} className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Pagination */}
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
        </>
      )}
    </div>
  );
}

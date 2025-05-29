import React, { useEffect, useState } from 'react';
import axios from 'axios';
import person from '../../Images/image.png';
import { useNavigate } from 'react-router-dom';

export default function Card() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();


  const usersPerPage = 4;
  const totalPages = Math.ceil(users.length / usersPerPage);
  const paginatedUsers = users.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  
    useEffect(() => {
    const fetchUsers = async () => {
    const jobId = localStorage.getItem('createdJobId');
    console.log('📦 Retrieved jobId:', jobId);

      const token = localStorage.getItem('token');
      if (!jobId || !token) return;

      setLoading(true);
      setError('');

      try {
        const response = await axios.post(
          'http://localhost:5017/api/Recommender/users-for-job',
          { jobId },
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          }
        );
        setUsers(response.data || []);
      } catch (err) {
        setError('Failed to fetch users.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);
  const handleInvite = async (userId) => {
  const token = localStorage.getItem('token');
  const jobId = localStorage.getItem('createdJobId');


  if (!token || !userId || !jobId) {
    console.error('Missing required data to send invite.');
    return;
  }

  try {
    const response = await axios.post(
      'http://localhost:5017/api/Job/InviteUser',
      {
        userId,
        jobId
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    console.log(' Invite sent successfully:', response.data);
    alert('User invited successfully!');
  } catch (err) {
    console.error(' Failed to send invite:', err);
    alert('Failed to invite user. Check console for more info.');
  }
};


  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {loading && <p className="text-blue-600">Loading users...</p>}
      {/* {error && <p className="text-red-600">{error}</p>} */}

      {!loading && users.length === 0 && (
        <p className="text-gray-500 text-center">No recommended users found for this job.</p>
      )}

      {paginatedUsers.map((user, index) => (
      <div  key={index} className=" relative bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition duration-300 mb-4 p-5 flex items-center justify-between gap-4 ">

         <img
  src={user.image ? user.image : person}
  alt={user.fullName}
  className="w-20 h-20  rounded-full border object-cover cursor-pointer "
  onClick={() => navigate(`/profile/${user.id}`)}
  
/>

         <div className="flex-1">
  <h3 className="text-lg font-extrabold text-cyan-600">{user.fullName}</h3>
  <p className="text-sm text-gray-800">{user.jobRole}</p>
  <p className="text-xs text-gray-600">{user.city}, {user.country}</p>

          <div className="flex flex-wrap items-center gap-2 text-xs mt-2">
    <span className="text-cyan-600 font-semibold"><i className="fa-solid fa-check"></i> Available now</span>
    <span className="text-black font-semibold">Rating: {user.rating}</span>
  </div>
            <div className="flex flex-wrap mt-2 gap-2">
              {user.skills?.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 ">
         <button
  onClick={() => handleInvite(user.id)}
  className="absolute top-4 right-4 bg-cyan-600 text-white rounded px-2 py-1 text-sm hover:bg-cyan-700 transition duration-300  "
>
  Invite to Job
</button>
          </div>
        </div>
      ))}

      {/* Pagination */}
      {users.length > usersPerPage && (
        <nav aria-label="Page navigation" className="flex justify-center mt-6">
          <ul className="inline-flex -space-x-px text-sm">
            <li>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                className="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700"
              >
                Previous
              </button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => (
              <li key={i}>
                <button
                  onClick={() => handlePageChange(i + 1)}
                  className={`flex items-center justify-center px-3 h-8 leading-tight border ${
                    currentPage === i + 1
                      ? 'text-blue-600 bg-blue-50 border-gray-300'
                      : 'text-gray-500 bg-white hover:bg-gray-100 hover:text-gray-700 border-gray-300'
                  }`}
                >
                  {i + 1}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700"
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}

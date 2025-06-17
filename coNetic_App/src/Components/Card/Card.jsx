import React, { useState } from 'react';
import axios from 'axios';
import person from '../../Images/image.png';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';

export default function Card({ jobId }) {
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const usersPerPage = 4;
  const token = localStorage.getItem('token');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['recommended-users', jobId],
    queryFn: async () => {
      const userResponse = await axios.post(
        'http://localhost:5017/api/Recommender/users-for-job',
        { jobId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const users = userResponse.data || [];
     
      

const invitedStatusResponses = await Promise.all(
  users.map((user) =>
    axios
      .post(
        'http://localhost:5017/api/Job/CheckInvitedUser',
        {
          UserId: user.id,  
          JobId: jobId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      )
      .then((res) => ({
        userId: user.id,
        isInvited: res.data === true, 
      }))
      .catch((err) => {
        console.error('Failed to check invited status for user:', user.id, err);
        return { userId: user.id, isInvited: false };
      })
  )
);

const invitedStatusMap = {};
invitedStatusResponses.forEach(({ userId, isInvited }) => {
  invitedStatusMap[userId] = isInvited;
});

    
      return { users, invitedStatus: invitedStatusMap }; 
    },
    enabled: !!jobId && !!token,
    staleTime: 5 * 60 * 1000,
  });

  const handleInvite = async (userId) => {

      if (data?.invitedStatus?.[userId]) {
   
    toast.info('User already invited.');
    return;
  }
    if (!token || !userId || !jobId) {
      toast.error('Missing data: token, user, or job ID.');
      return;
    }

    try {
      await axios.post(
        'http://localhost:5017/api/Job/InviteUser',
        { userId, jobId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      toast.success(' User invited successfully!');
      refetch(); 
    } catch (err) {
      console.error('Failed to invite:', err);
      toast.error('Failed to invite user.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-32">
        <i className="fas fa-spinner fa-spin text-cyan-400 text-2xl"></i>
        
      </div>
    );
  }

  if (isError || !data?.users?.length) {
    return <p className="text-center text-gray-500 my-5">No recommended users found for this job.</p>;
  }

  const paginatedUsers = data.users.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );
  const totalPages = Math.ceil(data.users.length / usersPerPage);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {paginatedUsers.map((user) => (
        <div
          key={user.id}
          className="relative bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition duration-300 mb-4 p-5 flex items-center justify-between gap-4"
        >
          <img
            src={user.image || person}
            
            className="w-20 h-20 rounded-full border object-cover cursor-pointer"
            onClick={() => navigate(`/profile/${user.id}`)}
          />
         


          <div className="flex-1">
            <h3 className="text-lg font-extrabold text-cyan-600">{user.fullName}</h3>
            <p className="text-sm text-gray-800">{user.jobRole}</p>
            <p className="text-xs text-gray-600">
              {user.city}, {user.country}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs mt-2">
              <span className="text-cyan-600 font-semibold">
                <i className="fa-solid fa-check"></i> Available now
              </span>
             <span className="text-black font-semibold">
  Rating: <i className='fa-solid fa-star text-yellow-300'></i> {Number(user.rating).toFixed(1)}
</span>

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

          <button
            onClick={() => handleInvite(user.id)}
            disabled={data?.invitedStatus?.[user.id]} 
            className={`absolute top-4 right-4 px-2 py-1 text-sm rounded transition duration-300 ${
              data?.invitedStatus?.[user.id]
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-cyan-600 text-white hover:bg-cyan-700'
            }`}
          >
            {data?.invitedStatus?.[user.id] ? 'Already Invited' : 'Invite to Job'}
          </button>
        </div>
      ))}

      {data.users.length > usersPerPage && (
        <nav aria-label="Page navigation" className="flex justify-center mt-6">
          <ul className="inline-flex -space-x-px text-sm">
            <li>
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                className="px-3 h-8 border rounded-s-lg"
              >
                Previous
              </button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => (
              <li key={i}>
                <button
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 h-8 border ${
                    currentPage === i + 1 ? 'bg-blue-200' : ''
                  }`}
                >
                  {i + 1}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                className="px-3 h-8 border rounded-e-lg"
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

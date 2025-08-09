import React from 'react';
import { CCard, CCardBody, CCardTitle, CCardText, CBadge } from '@coreui/react';
import { useNavigate } from 'react-router-dom';
import avator from '../assets/avator.webp'; // Replace with your image path

const Profile = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-300">
      <CCard className="w-full max-w-md shadow-xl bg-white p-4 rounded-xl">
        <img
          src={avator}
          alt="avatar"
          className="w-32 h-32 rounded-full mx-auto mt-4 border-4 border-blue-500"
        />

        <CCardBody className="text-center">
          <CCardTitle className="text-2xl font-bold mb-2">Anuj Sharma</CCardTitle>
          <CBadge color="success" className="mb-3 px-4 py-1 rounded-full">Online</CBadge>
          
          <CCardText className="text-gray-600">
            Hello! I'm Anuj, a passionate developer who loves building full-stack web apps.
          </CCardText>

          <div className="mt-4 flex justify-center gap-4">
            <button
              onClick={() => alert('Edit Profile Clicked')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full transition"
            >
              Edit Profile
            </button>
            <button
              onClick={() => navigate(-1)}
              className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded-full transition"
            >
              Go Back
            </button>
          </div>
        </CCardBody>
      </CCard>
    </div>
  );
};

export default Profile;

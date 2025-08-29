import React from 'react'
import { useNavigate } from 'react-router-dom';
import NavbarExample from './NavbarExample';
import avator from "../assets/avator.webp";
import Talky from '../assets/Talky.webp';
import {CBadge } from "@coreui/react";



const Practice = () => {
    const navigate = useNavigate();

     const chats = [
    { name: "Jack", time: "9:38 AM", message: "Loading..." },
    { name: "Ashish Lall", time: "10:37 AM", message: "Internship se related" },
    { name: "Ayush Rana", time: "Yesterday", message: "Placement overview" },
    { name: "Rahul", time: "11:04 AM", message: "Don't forget placement form" },
    { name: "Simran", time: "9:38 AM", message: "Loading..." },
    { name: "Ashish Lall", time: "10:37 AM", message: "Internship se related" },
    { name: "Ayush Rana", time: "Yesterday", message: "Placement overview" },
    { name: "Rahul", time: "11:04 AM", message: "Don't forget placement form" },
  ];

function goToProfile (name){
    navigate(`/profile/${name}`);
  }

 function goToConversation(name) {
  navigate(`/conversation`);
}

   
  return (


    <>
      <div className="bg-gray-400">
  <NavbarExample />
  <div className="flex h-screen bg-gray-400 text-black">
    {/* Sidebar */}
    <div className="w-1/4 bg-gray-300 p-3 overflow-y-auto border-r border-gray-400">
      <h2 className="text-lg font-bold mb-4">Chats</h2>

      {chats.map((chat, index) => (
        <div
          key={index}
          className="flex items-center justify-between bg-gray-100 rounded-xl p-3 mb-3 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          {/* Left: Avatar + Info */}
          <div className="flex items-center gap-3">
            <img
              src={chat.avatar || avator}
              alt="avatar"
              className="w-10 h-10 rounded-full object-cover border border-gray-300 cursor-pointer"
              onClick={goToProfile}
            />
            <div>
              <h5 className="font-semibold">{chat.name}</h5>
              <p className="text-xs text-gray-600">{chat.message}</p>
            </div>
          </div>

          {/* Right: Button */}
          <CBadge
                    color="primary"
                    className="px-4 py-3 mx-1 rounded bg-primary ms-auto font-bold text-white text-xl"
                      style={{ fontSize: "1rem", fontWeight: "700" }}
                    onClick={goToConversation}
                    component="button"
                  >
                  Chat
                  </CBadge>
        </div>
      ))}
    </div>

    {/* Chat Window */}
    <div className="flex-1 flex items-center justify-center bg-gray-300">
      <div className="text-center px-6">
        <img
          src={Talky}
          alt="Download Talky App"
          className="w-32 h-32 mx-auto mb-4"
        />
        <h1 className="text-2xl font-bold mb-2">
          Download Talky App for Windows
        </h1>
        <p className="mb-4 text-gray-700">
          Make calls, share your screen and get a faster experience when you download the app.
        </p>
        <button className="px-3 py-2 mx-3 rounded bg-primary ms-auto font-bold text-white">
            Download
          </button>
      </div>
    </div>
  </div>
</div>

    </>
  )
}

export default Practice

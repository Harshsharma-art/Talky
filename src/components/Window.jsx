import React from 'react'
import NavbarExample from './NavbarExample'
import {  useNavigate } from 'react-router-dom';
import Talky from '../assets/Talky.webp';

const Window = () => {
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

  const onChange = g;

  return (
 <div className=' bg-gray-400'>
    <NavbarExample/>
    <div className="flex h-screen bg-gray-400 text-black">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-300 p-3 overflow-y-auto border-r border-gray-400">
        <h2 className="text-lg font-bold mb-4">Chats</h2>
        {chats.map((chat, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-2 mb-2 rounded-lg hover:bg-gray-200 cursor-pointer transition"
          >
            <div className='-p-1 ' onChange={h}>
              <h5 className="font-semibold">{chat.name}</h5>
              <p className="text-xs text-gray-600">{chat.message}</p>
            </div>
            <span className="text-xs text-gray-500">{chat.time}</span>
          </div>
        ))}
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex items-center justify-center bg-gray-300">
        <div className="text-center">
          <img
            src={Talky}
            alt="Download  Talky App"
            className="w-32 h-32 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold mb-2">Download Talky App for Windows</h1>
          <p className="mb-4 text-gray-700">
            Make calls, share your screen and get a faster experience when you download the app.
          </p>
          <button className="bg-primary ms-auto  text-white px-6 py-2 rounded transition">
            Download
          </button>
        </div>
      </div>
    </div>

  </div>
  )
}

export default Window

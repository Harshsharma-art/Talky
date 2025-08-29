import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import avatar from '../assets/avator.webp';
import {io} from "socket.io-client";

const socket = io("http://localhost:5000"); // connect to backend

const Conversation = () => {
  const { id } = useParams(); // dynamic room id from route (/conversation/:id)
  const [messages, setMessages] = useState([
    
    { sender: 'Anuj', text: 'Hey there!' },
    { sender: 'You', text: 'Hello! How are you?' },
    { sender: 'Anuj', text: 'I’m good, working on a new project.' }
  
  ]);

  const [input, setInput] = useState('');

  // Join the room when component mounts
 useEffect(() => {
  if (id) {
    socket.emit("join_room", id);
    console.log("📡 Trying to join room:", id);
  }

  // check when socket connects
  socket.on("connect", () => {
    console.log("✅ Connected to Socket.IO server with ID:", socket.id);
  });

  // listen for incoming messages
  socket.on("receive_message", (data) => {
    console.log("📩 Message received from server:", data);
    setMessages((prev) => [...prev, data]);
  });

  return () => {
    socket.off("receive_message");
    socket.off("connect");
  };
}, [id]);


  // Send message
  const handleSend = () => {
    if (input.trim() === '') return;

    const msgData = {
      room: id,
      sender: "You",  // later replace with logged-in user
      text: input,
      time: new Date().toLocaleTimeString()
    };

    // Emit to server
    socket.emit("send_message", msgData);

    // Also update local UI immediately
    setMessages((prev) => [...prev, msgData]);

    setInput('');
  };

  const getAvatar = () => avatar;

  return (
    <div className="flex flex-col h-screen bg-gray-100 p-4">
      <h2 className="text-2xl font-semibold text-center mb-4">
        Conversation Room {id}
      </h2>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto bg-white rounded-xl shadow-inner p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start gap-2 ${
              msg.sender === 'You' ? 'flex-row-reverse' : ''
            }`}
          >
            <img
              src={getAvatar()}
              alt="avatar"
              className="w-9 h-9 rounded-full object-cover"
            />
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.sender === 'You'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-300 text-black'
              }`}
            >
              <span className="block text-xs font-semibold mb-1">
                {msg.sender}
              </span>
              <span>{msg.text}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Input box */}
      <div className="mt-4 flex">
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 p-2 rounded-l-lg border-t border-l border-b border-gray-300 focus:outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Conversation;

import React, { Profiler } from 'react'
import Home from "./components/Home";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import Community from "./components/Community";
import Profile from "./components/Profile";
import Conversation from './components/Conversation';
import Window from './components/Window';
import Chats from './components/Chats';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Practice from './components/Practice';



 const App = () => {
  return (
    <>
     <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/signup" element={<SignupPage/>}/>
        <Route path="/community" element={<Community/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/conversation" element={<Conversation />} />
        <Route path="/window" element={<Window/>} />
        <Route path="/practice" element={<Practice/>} />
        <Route path="/chats" element={<Chats/>} />
      </Routes>
    </Router>
    </>
  )
}
export default App
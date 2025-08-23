import React,{useState} from 'react'
import avator from '../assets/avator.webp';
import { useNavigate } from 'react-router-dom';
import NavbarExample from "./NavbarExample";


import {
  CCard,
  CBadge,
  CCardBody,
  CCardText,
  CCardTitle,
} from '@coreui/react'



const Chats = () => {
  const navigate = useNavigate();

 

  // Avatar click → profile
  const goToProfile = () => {
    navigate('/profile');
  };

  // Badge click → conversation
  const goToConversation = (e) => {
    e.stopPropagation(); // prevent card click, just in case
    navigate('/conversation');
  };

   const [text, setText] = useState("hellio")

  return (
    <>
    <NavbarExample/>
    <div className="bg-gray-500  ">
    <div className=" ml-4 my-1 pt-3 mr-4 bg-gray-500 "><h2><b>Chats</b></h2>
   <div className=" bg-gray-500 absolute flex-wrap grid grid-cols-6 -gap-2 -ml-4 mx-84 pt-5 w-full h-full -mt-2 px-3 py-1 ">

  <CCard className="bg-gray-500 w-30 h-50 ml-3 hover:shadow-lg gap-1 transition cursor-default ">
      {/* Avatar Clicks to Profile */}
      <img
        src={avator}
        alt="avatar"
        onClick={goToProfile}
        className=" object-cover cursor-pointer"
      />

      <CCardBody>
        <CCardTitle>Anju Sharma</CCardTitle>

        <CCardText>Hello</CCardText>

        {/* Badge Button navigates to conversation */}
        <CBadge
          color="primary"
          className="ms-auto mx-3 px-3 py-2 my-1 cursor-pointer"
          onClick={goToConversation}
          component="button"
        >
          Let's Chat
        </CBadge>
      </CCardBody>
    </CCard>



 <CCard className="w-30 h-50 hover:shadow-lg transition cursor-default">
      {/* Avatar Clicks to Profile */}
      <img
        src={avator}
        alt="avatar"
        onClick={goToProfile}
        className=" object-cover cursor-pointer"
      />

      <CCardBody>
        <CCardTitle>Anju Sharma</CCardTitle>

        <CCardText>Hello</CCardText>

        {/* Badge Button navigates to conversation */}
        <CBadge
          color="primary"
          className="ms-auto mx-4 px-3 py-2 my-2 cursor-pointer"
          onClick={goToConversation}
          component="button"
        >
          Let's Chat
        </CBadge>
      </CCardBody>
    </CCard>


     <CCard className="w-30 h-50 hover:shadow-lg transition cursor-default">
      {/* Avatar Clicks to Profile */}
      <img
        src={avator}
        alt="avatar"
        onClick={goToProfile}
        className=" object-cover cursor-pointer"
      />

      <CCardBody>
        <CCardTitle>Anju Sharma</CCardTitle>

        <CCardText>Hello</CCardText>

        {/* Badge Button navigates to conversation */}
        <CBadge
          color="primary"
          className="ms-auto mx-4 px-3 py-2 my-2 cursor-pointer"
          onClick={goToConversation}
          component="button"
        >
          Let's Chat
        </CBadge>
      </CCardBody>
    </CCard>


  <CCard className="w-30 h-50 hover:shadow-lg transition cursor-default">
      {/* Avatar Clicks to Profile */}
      <img
        src={avator}
        alt="avatar"
        onClick={goToProfile}
        className=" object-cover cursor-pointer"
      />

      <CCardBody>
        <CCardTitle>Anuj Sharma</CCardTitle>

        <CCardText>Hello</CCardText>

        {/* Badge Button navigates to conversation */}
        <CBadge
          color="primary"
          className="ms-auto mx-4 px-3 py-2 my-2 cursor-pointer"
          onClick={goToConversation}
          component="button"
        >
          Let's Chat
        </CBadge>
      </CCardBody>
    </CCard>

 <CCard className="w-30 h-50 hover:shadow-lg transition cursor-default">
      {/* Avatar Clicks to Profile */}
      <img
        src={avator}
        alt="avatar"
        onClick={goToProfile}
        className=" object-cover cursor-pointer"
      />

      <CCardBody>
        <CCardTitle>Anuj Sharma</CCardTitle>

        <CCardText>Hello</CCardText>

        {/* Badge Button navigates to conversation */}
        <CBadge
          color="primary"
          className="ms-auto mx-4 px-3 py-2 my-2 cursor-pointer"
          onClick={goToConversation}
          component="button"
        >
          Let's Chat
        </CBadge>
      </CCardBody>
    </CCard>

 <CCard className="w-30 h-50 hover:shadow-lg transition cursor-default">
      {/* Avatar Clicks to Profile */}
      <img
        src={avator}
        alt="avatar"
        onClick={goToProfile}
        className=" object-cover cursor-pointer"
      />

      <CCardBody>
        <CCardTitle>Anuj Sharma</CCardTitle>

        <CCardText>Hello</CCardText>

        {/* Badge Button navigates to conversation */}
        <CBadge
          color="primary"
          className="ms-auto mx-4 px-3 py-2 my-2 cursor-pointer"
          onClick={goToConversation}
          component="button"
        >
          Let's Chat
        </CBadge>
      </CCardBody>
    </CCard>
    </div>
   </div>
    </div>
    </>
  )
}

export default Chats
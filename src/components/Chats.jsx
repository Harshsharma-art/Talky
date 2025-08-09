import React,{useState} from 'react'
import avator from '../assets/avator.webp';
import { useNavigate } from 'react-router-dom';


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
   <div className="absolute flex-wrap grid grid-cols-6 gap-4 ml-1 mx-84 mt-5 px-3 py-1 w-4xl">

  <CCard className="w-30 hover:shadow-lg transition cursor-default">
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



 <CCard className="w-30 hover:shadow-lg transition cursor-default">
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


     <CCard className="w-30 hover:shadow-lg transition cursor-default">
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




  <CCard className="w-30 hover:shadow-lg transition cursor-default">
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

 <CCard className="w-30 hover:shadow-lg transition cursor-default">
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




 <CCard className="w-30 hover:shadow-lg transition cursor-default">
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

    </>
  )
}

export default Chats
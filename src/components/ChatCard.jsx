import { CCard, CCardBody, CCardTitle, CCardText, CBadge } from "@coreui/react";
import avatorImg from '../assets/avator.webp';
import { useNavigate } from 'react-router-dom';

function ChatCard({ avator, name, message, goToProfile, goToConversation }) {
  const navigate = useNavigate();

  function goToConversation(){
    navigate("/conversation")
  }

  function goToProfile (){
    navigate("/profile")
  }



  return (
    <>

    <div className="bg-gray-100 w-30 my-3 rounded- ...  hover:shadow-lg transition cursor-default">
    <CCard className="w-30  hover:shadow-lg transition cursor-default ">
      <img
        src={avatorImg}
        alt="avator"
        onClick={goToProfile}
        className="object-cover cursor-pointer"
      />

      <CCardBody>
        <CCardTitle>{name}</CCardTitle>
        <CCardText>{message}</CCardText>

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
  </div>
    </>
  );
}

export default ChatCard;

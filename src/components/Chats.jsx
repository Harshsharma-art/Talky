import ChatCard from "./ChatCard";
import avator from "../assets/avator.webp";
import NavbarExample from "./NavbarExample"; // your avatar

function Chats({ goToProfile, goToConversation }) {
  const chatList = [
    { name: "Anju Sharma", message: "Hello" },
    { name: "Anju Sharma", message: "Hello" },
    { name: "Anju Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anju Sharma", message: "Hello" },
    { name: "Anju Sharma", message: "Hello" },
    { name: "Anju Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
    { name: "Anuj Sharma", message: "Hello" },
  ];

  return (
    <>
      <NavbarExample/>
      <div className="bg-gray-300 pl-4 my-1 pt-3 ">
        <h2><b>Chats</b></h2>
        <div className="bg-gray-300 grid grid-cols-6  gap-1 pt-4 px-5 py-1">
          {chatList.map((chat, index) => (
            <ChatCard
              key={index}
              avator={avator}
              name={chat.name}
              message={chat.message}
              goToProfile={goToProfile}
              goToConversation={goToConversation}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Chats;

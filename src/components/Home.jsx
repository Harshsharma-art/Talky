import React from 'react'

import NavbarExample from "./NavbarExample";
import Chats from "./Chats";
import Footer from "./Footer";
import ChatWidget from "./ChatWidget";
import Carousel from "./Carousel";
import InfoCardGroup from "./InfoCardGroup";
import Welcome from "./Welcome";




const Home = () => {
  return (
    <>
    
    <div className="bg-gray-300 ">
        
     <NavbarExample/>
     
     <Welcome/>
     <Carousel/>
     
     <InfoCardGroup/>
     <ChatWidget/>
     <Footer/>
     <Chats/>
     </div>
     


     
     

     
     </>
  )
}
export default Home
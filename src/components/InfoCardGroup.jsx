import React from 'react'
import { CCard, CCardBody,CImage } from '@coreui/react'
import chatImage2 from '../assets/chatImage2.jpeg';


const InfoCardGroup = () => {
  const cardData = [
    {
      title: 'Real-time communication',
      text: 'Share yours thoughts on real time.',
      bg: 'bg-blue-200',
      hover: 'hover:bg-blue-300',
    },
    {
      title: 'Group Chats',
      text: 'Multiple users intereact with each other.',
      bg: 'bg-green-200',
      hover: 'hover:bg-green-300',
    },
    {
      title: 'Smooth Experience',
      text: 'This is the third card.',
      bg: 'bg-yellow-200',
      hover: 'hover:bg-yellow-300',
    },
  ]

  return (
    <CCard className="p-6 mt-35  mx-8 shadow-xl rounded-2xl bg-white transition-all duration-300 ease-in-out">
      <h2 className="text-2xl font-semibold mb-6 text-center bg-gray-300 text-gray-800">Info Section </h2>
      <br/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cardData.map((card, index) => (
          <CCard
            key={index}
            className={`${card.bg} ${card.hover} transform hover:scale-105 transition duration-300 ease-in-out p-4 rounded-xl shadow-lg cursor-pointer`}
          >
            <CCardBody>
             <CImage className="w-100 h-70 shadow-xl rounded-2xl bg-white transition-all duration-300 ease-in-out" src={chatImage2}/>
             <br/>
              <h3 className="text-xl font-bold mb-2 text-gray-700">{card.title}</h3>
              <p className="text-gray-600">{card.text}</p>


            </CCardBody>
          </CCard>
        ))}
      </div>
    </CCard>
  )
}

export default InfoCardGroup

import React from 'react'
import WelcomeImage from '../assets/welcomeImage.png';
import { CImage } from '@coreui/react';
const Welcome = () => {
  return (
    <div>
      <CImage className="w-280 h-150  ml-37 mt-5 shadow-xl rounded-2xl bg-white   transition-all duration-300 ease-in-out" src={WelcomeImage} />
    </div>
  )
}

export default Welcome

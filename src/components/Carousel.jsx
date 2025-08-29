import React from 'react'
import { CCarousel, CCarouselCaption, CCarouselItem, CImage } from '@coreui/react';
import '@coreui/coreui/dist/css/coreui.min.css'
import night from '../assets/night.jpeg';
import waterglossy from "../assets/waterglossy.jpeg";
import cloud from '../assets/cloud.jpeg';
const Carousel = () => {
  return (

  <div className="ml-50 w-250  min-h-1/4 ... mt-25 bg-white rounded-2xl  ">
    <CCarousel controls indicators  className="">
      <CCarouselItem>
        <CImage className="w-250 h-150 shadow-xl rounded-2xl bg-white transition-all duration-300 ease-in-out" src={cloud} alt="slide 1"  />
         <CCarouselCaption className="mb-35 font-serif"> 
          <h5>first slide label</h5>
          <br/>
          <p>Some representative placeholder content for the third slide Random test refers to a testing technique where test cases are chosen at random from the input domain. It is a black-box testing technique as it does not require much knowledge about the application under test (UAT).
 Random testing is used to explore different scenarios in the software by using a random approach, which might uncover hidden defects and edge cases that traditional testing methods may not cover.

In software testing, random testing is a black-box testing technique where the test cases are chosen at random from the input domain by the QA. Here, QAs test randomly using random test data to check if the applications work as intended.
 Random testing is also known as monkey testing, fuzzy testing, and stochastic testing.

In the context of hardware testing, random test generators (RTGs) are a type of computer software used in functional verification of microprocessors. Their primary use lies in providing input stimulus to a device under test..qwere</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <CImage className=" w-250 h-150 shadow-xl rounded-2xl bg-white transition-all duration-300 ease-in-out" src={waterglossy} alt="slide 2" />
        <CCarouselCaption className="mb-30 font-serif">
          <h5 className="text-xl" >Secondd slide label</h5>
           <br/>
          <p>Some representative placeholder content for the third slide Random test refers to a testing technique where test cases are chosen at random from the input domain. It is a black-box testing technique as it does not require much knowledge about the application under test (UAT).
 Random testing is used to explore different scenarios in the software by using a random approach, which might uncover hidden defects and edge cases that traditional testing methods may not cover.

In software testing, random testing is a black-box testing technique where the test cases are chosen at random from the input domain by the QA. Here, QAs test randomly using random test data to check if the applications work as intended.
 Random testing is also known as monkey testing, fuzzy testing, and stochastic testing.

In the context of hardware testing, random test generators (RTGs) are a type of computer software used in functional verification of microprocessors. Their primary use lies in providing input stimulus to a device under test..</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <CImage className="w-250 h-150 shadow-xl rounded-2xl bg-white transition-all duration-300 ease-in-out" src={night} alt="slide 3" />
        <CCarouselCaption className="mb-30 font-serif">
          <h5>Third slide label</h5>
          <br/>
          <p>Some representative placeholder content for the third slide Random test refers to a testing technique where test cases are chosen at random from the input domain. It is a black-box testing technique as it does not require much knowledge about the application under test (UAT).
 Random testing is used to explore different scenarios in the software by using a random approach, which might uncover hidden defects and edge cases that traditional testing methods may not cover.

In software testing, random testing is a black-box testing technique where the test cases are chosen at random from the input domain by the QA. Here, QAs test randomly using random test data to check if the applications work as intended.
 Random testing is also known as monkey testing, fuzzy testing, and stochastic testing.

In the context of hardware testing, random test generators (RTGs) are a type of computer software used in functional verification of microprocessors. Their primary use lies in providing input stimulus to a device under test..</p>
        </CCarouselCaption>
      </CCarouselItem>
    </CCarousel>
  </div>
  )
}

export default Carousel

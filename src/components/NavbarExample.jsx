import React, { useState } from 'react'
import { Link , useNavigate} from 'react-router-dom';

import {
  CButton,
  CCollapse,
  CContainer,
  CDropdown,
  CDropdownDivider,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CForm,
  CFormInput,
  CNavbar,
  CNavbarBrand,
  CNavbarNav,
  CNavbarToggler,
 
  CNavLink,

  CBadge,
  CSidebar,
  CSidebarHeader,
  CSidebarNav,
  CSidebarToggler,
  CNavGroup,
  CNavItem,
  CNavTitle,
} from '@coreui/react'


import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'


 const NavbarExample = () => {
  const [visible, setVisible] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  const navigate = useNavigate();
  return (
    <div className=" ">
    <CNavbar expand="lg" className= "h-15 bg-white">
      <CContainer fluid>
        <CNavbarBrand className=' ml-5' href="/"><b><b>Talky</b></b></CNavbarBrand>
        <CNavbarToggler onClick={() => setVisible(!visible)} />
        <CCollapse className="navbar-collapse" visible={visible}>
          <CNavbarNav className="me-auto">
            <CDropdown variant="nav-item" popper={false}>
              <CDropdownToggle color="secondary">New features</CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="/community">Community</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="sign out">Sign out</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          </CNavbarNav>


     <div className="w-25 h-8 -mt-9 -px-5 -py-1 ml-165 bg-transparent border-end  rounded-b-2xl font-bold" >
    <CSidebar className=" -px-5 -py-1 border-end rounded-b-sm ">
      <CSidebarNav>
        <CNavGroup
          toggler={
            <> <CIcon customClassName="nav-icon" icon={cilPuzzle} />Settings</>} >

              <CNavItem href="/Conversation">
          <CIcon customClassName="nav-icon" icon={cilSpeedometer} />Conversations
        </CNavItem>

        <CNavItem href="https://coreui.io">
          <CIcon customClassName="nav-icon" icon={cilCloudDownload} />Stories
        </CNavItem>

        <CNavItem href="https://coreui.io/pro/">
          <CIcon customClassName="nav-icon" icon={cilLayers} />My Profile
        </CNavItem>

         <CNavItem href="#">
          <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Unread messages{' '}
          <CBadge color="primary ms-auto">New</CBadge>
        </CNavItem>

          <CNavItem href="#">
            <span className="nav-icon">
              <span className="nav-icon-bullet"></span>
            </span>{' '}
            General
          </CNavItem>
           
          <CNavItem href="#">
            <span className="nav-icon">
              <span className="nav-icon-bullet"></span>
            </span>{' '}
            Help
          </CNavItem>

        </CNavGroup>
      </CSidebarNav>
    </CSidebar>
    </div>

             {isLoggedIn ? (
  <button
    className="px-4 py-2 mx-3 rounded bg-red-500 font-bold text-white"
    onClick={() => {
      setIsLoggedIn(false);
      navigate('/login');
    }}
  >
    Sign Out
  </button>
) : (
  <>
    <button
      className="px-3 py-2 mx-3 rounded bg-primary font-bold text-white"
      onClick={() => navigate('/login')}
    >
      Login
    </button>

    <button
      className="px-4 py-2 mr-3 h-10 rounded bg-primary font-bold text-white"
      onClick={() => navigate('/signup')}
    >
      Signup
    </button>
  </>
)}


        </CCollapse>
      </CContainer>
    </CNavbar>
    </div>
  )
}
export default NavbarExample
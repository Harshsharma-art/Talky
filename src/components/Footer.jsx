
import React from "react";
import { CFooter, CLink, CContainer } from "@coreui/react";

const Footer = () => {
  return (
    <div className="bg-gray-200  text-gray-700 mt-10 shadow-inner">
      <CFooter className="py-6">
        <CContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          
          {/* Column 1: About */}
          <div>
            <h4 className="text-lg font-bold mb-2">Talky</h4>
            <p className="text-sm">
              Talky is a simple and powerful messaging platform for easy and fast communication. Built with modern web tech.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <CLink href="/features" className="hover:text-blue-600 transition">Features</CLink>
              </li>
              <li>
                <CLink href="/about" className="hover:text-blue-600 transition">About Us</CLink>
              </li>
              <li>
                <CLink href="/privacy" className="hover:text-blue-600 transition">Privacy Policy</CLink>
              </li>
              <li>
                <CLink href="/contact" className="hover:text-blue-600 transition">Contact</CLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact / Social */}
          <div>
            <h4 className="text-lg font-bold mb-2">Connect with Us</h4>
            <p className="text-sm">Email: support@talky.com</p>
            <div className="flex justify-center md:justify-start gap-4 mt-4 text-xl ml-28">
              <CLink href="#"><i className="fab fa-facebook hover:text-blue-700"></i></CLink>
              <CLink href="#"><i className="fab fa-twitter hover:text-sky-500"></i></CLink>
              <CLink href="#"><i className="fab fa-instagram hover:text-pink-600"></i></CLink>
            </div>
          </div>

        </CContainer>
      </CFooter>

      {/* Bottom Bar */}
      <div className="text-center py-3 border-t text-sm">
        <span>&copy; {new Date().getFullYear()} Talky. All rights reserved. | Powered by </span>
        <CLink href="https://coreui.io" target="_blank" className="font-medium hover:text-blue-600">CoreUI</CLink>
      </div>
    </div>
  );
};

export default Footer;

import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
const Contact = () => {
  return (
    <>
      <div className="container contacte" id='contact'>
        <h1>CONTACTE ME</h1>
        <div className="contact-icon"
        data-aos="zoom-in-up"
    data-aos-duration="1000"
        >
          <a href='https://www.youtube.com' target='_blank' className="items"><FaInstagramSquare className='icons' />
          </a>
          <a href='https://www.youtube.com' target='_blank'className="items">
            <FaFacebook className='icons' />
          </a>
          <a href='https://www.github.com'target='_blank' className="items">
            <CiLinkedin className='icons' />
          </a>
          <a  href='https://www.youtube.com' target='_blank'className="items">
            <FaXTwitter className='icons' />
          </a>
          <a  href='https://www.youtube.com' target='_blank'className="items">
            <FaGithub className='icons' />
          </a>
          <a href='mailto:webdevmastery@gmail.com'target='_blank' className="items">
            <SiGmail className='icons' />
          </a>
        </div>
      </div>


    </>
  )
}

export default Contact

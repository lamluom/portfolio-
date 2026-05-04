import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";



function HeaderSocials() {
  return (
        <div className="header_socials">
            <a href="https://www.linkedin.com/in/lamluom-rabie-968051408" target='_blank'><FaLinkedin /></a>
            <a href="https://github.com/lamluom" target='_blank'><FaGithub /></a>
            <a href="https://www.linkedin.com/in/lamluom-rabie-968051408"  target='_blank'><FaDribbble /></a>
        </div>
  )
}

export default HeaderSocials
import React from "react";
import "./skills.css";

import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaBootstrap, 
  FaGitAlt, 
  FaGithub, 
  FaFigma,
  FaMobileAlt,
  FaPaintBrush
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { FiCloudLightning } from "react-icons/fi";

const SkillsData = [
  { id: 1, icon: <FaHtml5 />, title: 'HTML5', disc: 'Structure & Semantics' },
  { id: 2, icon: <FaCss3Alt />, title: 'CSS3', disc: 'Styling & Layout' },
  { id: 3, icon: <FaJs />, title: 'JavaScript (ES6+)', disc: 'Interaction & Logic' },
  { id: 4, icon: <FaReact />, title: 'React JS', disc: 'Frontend Framework' },
  { id: 5, icon: <SiTailwindcss />, title: 'Tailwind CSS', disc: 'Utility Framework' },
  { id: 6, icon: <FaBootstrap />, title: 'Bootstrap', disc: 'Responsive Framework' },
  { id: 7, icon: <FiCloudLightning />, title: 'Fetch API', disc: 'HTTP Requests' },
  { id: 8, icon: <FaGitAlt />, title: 'Git', disc: 'Version Control' },
  { id: 9, icon: <FaGithub />, title: 'GitHub', disc: 'Code Hosting' },
  { id: 10, icon: <FaFigma />, title: 'Figma', disc: 'Design Tool' },
  { id: 11, icon: <FaMobileAlt />, title: 'Responsive Design', disc: 'Mobile Friendly' },
  { id: 12, icon: <FaPaintBrush />, title: 'UI/UX Design', disc: 'User Experience' },
];

function Skills() {
  return (
    <section id="skills">
      <h5>What Skills I Have</h5>
      <h2>My Skills</h2>

      <div className="container container_skills">
        {SkillsData.map(({ id, icon, title, disc }) => (
          <article className="card_skill" key={id}>
            <div className="icon">{icon}</div>
            <div className="content">
              <h4>{title}</h4>
              <p className="text-light">{disc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
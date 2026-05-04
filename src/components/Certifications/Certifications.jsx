import React from "react";
import "./certifications.css";
import { FaGraduationCap } from "react-icons/fa";

const CertificationsData = [
  {
    id: 1,
    title: "Front-End Web Development Diploma (React JS)",
    org: "SEF Academy – Cairo, Egypt",
    date: "2026",
    score: "98.95%",
    link: "/certificates/sef-diploma.pdf",
  },
  {
    id: 2,
    title: "Web Designer Diploma",
    org: "NTI – Fayoum, Egypt",
    date: "2024",
    score: "95.5%",
    link: "/certificates/nti-diploma.pdf",
  },
  {
    id: 3,
    title: "Web Designer Diploma",
    org: "Digital Egypt Youth Program – Cairo, Egypt",
    date: "2024",
    score: "87%",
    link: "/certificates/digital-egypt.pdf",
  },
];

function Certifications() {
  return (
    <section id="certifications">
      <h5>My Achievements</h5>
      <h2>Certifications</h2>

      <div className="container certs__container">
        {CertificationsData.map(({ id, title, org, date, score, link }) => (
          <article className="cert__card" key={id}>
            <div className="cert__icon-center">
              <FaGraduationCap />
            </div>
            <h4>{title}</h4>
            <p className="cert__org">{org}</p>
            <p className="cert__details">{date} | Score: {score}</p>
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn__cert">
              View Certificate
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
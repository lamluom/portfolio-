import React from "react";
import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode } from "react-icons/fa";
import { FaPaintBrush  } from "react-icons/fa";
import { FiFigma   } from "react-icons/fi";


import "./services.css";

function Services() {
  return (
    <section id="services">
      <h5>What I Offer</h5>
      <h2>Services</h2>

      <div className="container container_services">
        <article className="card">
          <MdDesignServices className="icon " />
          <h3>Responsive Web Design</h3>
          <p className="text-light">
            Building websites that work perfectly on all devices - mobile,
            tablet, and desktop.
          </p>
        </article>

        <article className="card">
          <IoIosRocket className="icon " />
          <h3>Performance Optimization </h3>
          <p className="text-light">
            Optimizing website performance to ensure fast loading times and
            smooth user experience.
          </p>
        </article>

        <article className="card">
          <FaCode className="icon " />
          <h3>Clean & Maintainable Code</h3>
          <p className="text-light">
            Writing organized, documented, and reusable code following best
            practices.
          </p>
        </article>
        <article className="card">
          <FiFigma   className="icon " />
          <h3>UI/UX Design</h3>
          <p className="text-light">
            Creating user-friendly interfaces with focus on user experience and
            modern design principles.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Services;

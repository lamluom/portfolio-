import React from 'react';
import './portfolio.css';
import IMG1 from '../../assets/CodeCraft.png';
import IMG2 from '../../assets/Shopping_Cart.png';
import IMG3 from '../../assets/Urban_Academy.png';
import IMG4 from '../../assets/Sef_Academy.png';
import IMG5 from '../../assets/Product_Card.png';
import IMG6 from '../../assets/Hospital_Display.jpg';
import IMG7 from '../../assets/Sef_Academy.png';

const portfolioData = [
  {
    id: 1,
    image: IMG1,
    title: 'CodeCraft – Software & Web Development Agency',
    tech: 'HTML5, CSS3, JavaScript',
    github: 'https://github.com/lamluom/project-5-codecraft',
    demo: 'https://lamluom.github.io/project-5-codecraft/'
  },
  {
    id: 2,
    image: IMG2,
    title: 'Shopping Cart – E-commerce Cart Logic',
    tech: 'HTML5, CSS3, JavaScript',
    github: 'https://github.com/lamluom/project4Shopping_js',
    demo: 'https://lamluom.github.io/project4Shopping_js/'
  },
  {
    id: 3,
    image: IMG3,
    title: 'Urban Academy – Online Courses Platform',
    tech: 'HTML5, CSS3, JavaScript',
    github: 'https://github.com/lamluom/project3_urbanAcademy',
    demo: 'https://lamluom.github.io/project3_urbanAcademy/'
  },
  {
    id: 4,
    image: IMG4,
    title: 'Modern Living Style – Furniture E-commerce Showcase',
    tech: 'HTML5, CSS3, JavaScript',
    github: 'https://github.com/lamluom/project2-furniture',
    demo: 'https://lamluom.github.io/project2-furniture/'
  },
  {
    id: 5,
    image: IMG5,
    title: 'Product Cards – Dynamic Product Display with API',
    tech: 'HTML5, CSS3, JavaScript, Fetch API',
    github: 'https://github.com/lamluom/Product-Card',
    demo: 'https://lamluom.github.io/Product-Card/'
  },
  {
    id: 6,
    image: IMG6,
    title: 'Hospital Display – Online Doctor Appointment UI',
    tech: 'HTML5, CSS3, JavaScript',
    github: 'https://github.com/lamluom/Hospital-Display',
    demo: 'https://lamluom.github.io/Hospital-Display/'
  },
  {
    id: 7,
    image: IMG7,
    title: 'Sef Academy – Clothing & Fragrance Store',
    tech: 'HTML5, CSS3, JavaScript',
    github: 'https://github.com/lamluom/project1-Sef-Academy',
    demo: 'https://lamluom.github.io/project1-Sef-Academy/'
  }
];

function Portfolio() {
  return (
    <section id='portfolio'>
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>

      <div className="container portfolio_container">
        {portfolioData.map(({ id, image, title, tech, github, demo }) => (
          <article key={id} className="portfolio_item">
            <div className="portfolio_item-img">
              <img src={image} alt={title}  />
            </div>
            <h3>{title}</h3>
            <p className="portfolio_tech">{tech}</p>
            <div className="portfolio_item-cta">
              <a href={github} target='_blank' className='btn' rel="noreferrer">GitHub</a>
              <a href={demo} target='_blank' className='btn btn-primary' rel="noreferrer">Live Demo</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
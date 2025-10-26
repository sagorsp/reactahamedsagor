import React from 'react';

function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2>My Projects</h2>

        <div className="project-grid">
          
          {/* Project 1: Smart Revolution */}
          <div className="project-card">
            {/* Make sure this image is in /public/images/ */}
            <img src="/images/smartrevolutionlogo.png" alt="Smart Revolution Logo" /> 
            <h3>Smart Revolution</h3>
            <p>Manager of a platform focused on technology, innovation, and creative growth.</p>
            <div className="project-links">
              <a href="https://www.facebook.com/smartrevolution.sr" target="_blank" rel="noopener noreferrer">View Page</a>
            </div>
          </div>

          {/* Project 2: Gadget And Park */}
          <div className="project-card">
            <img src="/images/gadgetandpark.png" alt="Gadget And Park Logo" />
            <h3>Gadget And Park</h3>
            <p>At Gadget & Park, I manage social media, marketing, and content creation to promote our brand and engage customers...</p>
            <div className="project-links">
              <a href="https://www.facebook.com/gadgetandpark" target="_blank" rel="noopener noreferrer">View Page</a>
              <a href="https://www.facebook.com/gadgetandpark.jfp" target="_blank" rel="noopener noreferrer">View Page</a>
            </div>
          </div>

          {/* Project 3: Moments Keeper */}
          <div className="project-card">
            <img src="/images/momentskeeper.png" alt="Moments Keeper Logo" />
            <h3>Moments Keeper</h3>
            <p>At Moments Keeper, I focus on capturing, editing, and presenting memorable moments through creative photography and videography...</p>
            <div className="project-links">
              <a href="https://www.facebook.com/momentskeeper.mk" target="_blank" rel="noopener noreferrer">View Page</a>
            </div>
          </div>

          {/* Add more project-card divs here as needed */}

        </div>
      </div>
    </section>
  );
}

export default Projects;
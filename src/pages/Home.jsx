import React from 'react';

function Home() {
  return (
    // Copied from your old index.html
    <section id="home" className="hero"> 
      <div className="hero-content">
        <h1 className="hero-title">
          Hi, I'm Ahamed Sagor.
          <br />
          I'm a <span id="typing-effect"></span>
        </h1>
        <a href="/projects" className="cta-button">View My Work</a>
      </div>
    </section>
  );
}

export default Home;
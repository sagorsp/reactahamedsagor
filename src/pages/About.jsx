import React from 'react';

function About() {
  return (
    <section id="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-image">
            <img src="/images/ahamed-sagor.jpg" alt="A photo of Ahamed Sagor" />
        </div>
        <div className="about-text">
            <p>
                Hi, I’m Ahamed Sagor — a passionate graphic designer, photographer, and social media manager dedicated to creating designs and visuals that inspire and connect.
            </p>
            <p>
                With years of hands-on experience in creative design, brand development, and digital marketing, I combine artistic vision with strategic thinking to help businesses grow and stand out online. I’m also the founder of Smart Revolution, a platform focused on technology, innovation, and creative growth.
            </p>
            <p>
                Every project I take on is an opportunity to tell a story — through design, photography, and digital presence — that leaves a lasting impression.
            </p>
        </div>
      </div>
    </section>
  );
}

export default About;
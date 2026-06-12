"use client";

import { useEffect, useState } from "react";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";

const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "MERN Stack Developer"
];

export default function Home() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = roles[roleIndex];

    if (charIndex < current.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + current[charIndex]);
        setCharIndex(charIndex + 1);
      }, 70);
      return () => clearTimeout(timeout);
    } else {
      setTimeout(() => {
        setText("");
        setCharIndex(0);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 1500);
    }
  }, [charIndex, roleIndex]);

  return (
    <>
      <section id="home" className="hero">
        <div className="overlay">
          <div className="hero-content">
            <h1 className="hero-name">Juan Correa</h1>

            <h2 className="hero-role">
              I'm <span className="typing">{text}</span>
            </h2>
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="about">
        <div className="about-container">
          <h2 className="section-title">About</h2>
          <div className="underline"></div>

          <div className="about-content">
            <div className="about-image">
              <img src="/John.C.png" alt="about" />
            </div>

            <div className="about-info">
              <h3 style={{ marginBottom: '45px' }}>Full Stack Developer | React • Angular • Node.js • TypeScript • AI Solutions</h3>

              <div className="info-grid">
                <p><strong>Country:</strong> Canada</p>
                <p><strong>Specialization:</strong> Full Stack & AI Solutions</p>
                <p><strong>Email:</strong> corgirjun@gmail.com</p>
                <p><strong>Availability:</strong> 40 hrs/week</p>
                <p><strong>Timezone:</strong> UTC-5</p>
                <p><strong>Response Time:</strong>  Within 24 Hours</p>
              </div>

              <p className="about-text">
                I'm a Full Stack Developer with a passion for creating exceptional digital experiences and intelligent software solutions. My work combines modern frontend technologies, robust backend systems, cloud infrastructure, and AI capabilities to build products that are both technically excellent and commercially valuable.

                Over the years, I have developed applications ranging from AI customer support platforms and business automation systems to analytics dashboards and management platforms. I enjoy solving challenging problems, optimizing performance, and building software that users genuinely love to use.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Skills />
      <Resume />
      <Portfolio />
      <Contact />
    </>
  );
}
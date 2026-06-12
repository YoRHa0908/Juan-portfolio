"use client";

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="resume-container">
        <h2 className="section-title">Resume</h2>
        <div className="underline"></div>

        <p className="resume-desc">
          Full-Stack Engineer with 3+ years of experience building scalable SaaS applications using React, Next.js, Node.js, and Python, focused on performance, clean architecture, and production-ready systems.
        </p>

        <div className="resume-grid">

          {/* LEFT COLUMN */}
          <div className="resume-left">
            <h2 className="resume-subtitle">Summary</h2>

            <div className="resume-item">
              <h3>Juan Correa</h3>
              <p style={{ marginTop: '7px' }}>
                Full Stack Developer with 3+ years of experience building scalable web applications, business automation platforms, and AI-powered solutions using React, Angular, Node.js, TypeScript, and Python.

                Skilled in designing modern user interfaces, developing secure backend systems, integrating third-party services, and delivering production-ready software that improves operational efficiency and user experience.

                Passionate about leveraging modern technologies and AI-driven workflows to solve real business problems and create measurable impact.

              </p>
              <ul>
                <li>Winnipeg, MB, Canada
                </li>
                <li>corgirjun@gmail.com</li>
              </ul>
            </div>

            <h2 className="resume-subtitle">Education</h2>

            <div className="resume-item">
              <h3> University of Manitoba</h3>
              <p>Bachelor of Computer Science</p>
              <span className="resume-date"></span>
              <p>
                •Relevant Coursework: Data Structures, Web Development, Cloud Computing
              </p>
              <p>
                •Academic Projects: Developed mini full-stack web apps integrating frontend and backend systems
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="resume-right">

            <h2 className="resume-subtitle">Professional Experience</h2>

            <div className="resume-item">
              <h3>Full-Stack Developer</h3>
              <span className="resume-date">Remote · 01/2024 - present</span>
              <ul>
                <li>Designed and developed full stack web applications using React, Angular, Node.js, TypeScript, PostgreSQL, and MongoDB.</li>
                <li>Built scalable RESTful APIs supporting authentication, authorization, user management, and business-critical workflows.</li>
                <li>Developed responsive web applications and reusable UI components using React and Angular, improving maintainability and development efficiency.
                </li>
                <li>Integrated external APIs and business services to automate workflows and enhance application functionality.</li>
                <li>Implemented secure authentication systems, role-based access control, and backend security best practices.</li>
                <li>Developed Python-based automation solutions that reduced repetitive manual processes and improved operational efficiency.</li>
                <li>Collaborated directly with stakeholders to gather requirements, propose technical solutions, and deliver production-ready software.</li>
              </ul>
            </div>

            <div className="resume-item">
              <h3>Data & Compliance Coordinator</h3>
              <span className="resume-date">12/2022 - 01/2024</span>
              <ul>
                <li>Managed operational databases, reporting systems, and digital workflow processes supporting business operations.</li>
                <li>Developed automation solutions that improved reporting accuracy and reduced repetitive manual tasks.</li>
                <li>Maintained and optimized internal systems while troubleshooting technical and workflow-related issues.</li>
                <li>Collaborated with cross-functional teams to improve data reliability, operational efficiency, and reporting processes.</li>
                <li>Performed data analysis and process optimization initiatives to support decision-making and compliance requirements.</li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BCA Student</h4>
                <h5>Computer Applications</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Started my journey in Computer Applications, focusing on
              programming fundamentals and software development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Developer</h4>
                <h5>Self-Taught & Projects</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Deep-dived into the Node.js ecosystem, building APIs and
              exploring database management with MongoDB.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Intern/Developer</h4>
                <h5>Open to Opportunities</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently building production-focused applications and looking for
              opportunities to contribute to real engineering teams.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

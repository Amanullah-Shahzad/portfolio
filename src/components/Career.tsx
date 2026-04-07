import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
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
                <h4>Software Engineer</h4>
                <h5>Central Bank of Afghanistan | Afghanistan</h5>
              </div>
              <h3>
                Sep 2025 - <span className="present-text">Present</span>
              </h3>
            </div>
            <ul className="career-points">
              <li>
                Design, develop, and maintain enterprise-level financial and
                information systems for critical banking operations.
              </li>
              <li>
                Translate business requirements into technical specs and deliver
                optimization, troubleshooting, and reliability improvements.
              </li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Assistant Professor</h4>
                <h5>Rana University | Afghanistan</h5>
              </div>
              <h3>
                May 2024 - <span className="present-text">Present</span>
              </h3>
            </div>
            <ul className="career-points">
              <li>
                Delivered undergraduate computer science courses with structured
                syllabi, assessments, and lab sessions.
              </li>
              <li>
                Supervised student projects, provided academic mentoring, and
                contributed to curriculum and department coordination.
              </li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lecturer</h4>
                <h5>ILPR Virtual NGO | Mysore, India</h5>
              </div>
              <h3>Jan 2022 - Jan 2024</h3>
            </div>
            <ul className="career-points">
              <li>
                Delivered English language lectures and training sessions, and
                conducted 50+ on-site monitoring visits.
              </li>
              <li>
                Developed and maintained an NGO progress database, reducing data
                processing time by 30%.
              </li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Shishira Softbiz | Mysore, India</h5>
              </div>
              <h3>Jul 2020 - Jun 2021</h3>
            </div>
            <ul className="career-points">
              <li>
                Improved application performance by 25% and maintained an
                average 24-hour bug resolution turnaround.
              </li>
              <li>
                Developed and extended database functionalities and supported
                technical evaluations for procurement.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

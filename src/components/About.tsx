import "./styles/About.css";
import { profile } from "../data/portfolioData";

const About = () => {
  return (
    <div className="about-section scroll-reveal" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para about-lead">{profile.shortBio}</p>
        <p className="about-copy">{profile.about}</p>
      </div>
    </div>
  );
};

export default About;

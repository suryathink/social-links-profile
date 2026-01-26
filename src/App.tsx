import { useState } from "react";
import "./App.css";
import "./style.scss";
import profile from "../src/assets/images/avatar-jessica.jpeg";

const userInfo = {
  name: "Jessica Randall",
  place: "London, United Kingdom",
  role: '"Front-end developer and avid reader."',
};

const socialLinks = {
  Github: "https://github.com/suryathink",
  "Frontend Mentor": "https://www.frontendmentor.io/profile/suryathink",
  LinkedIn: "https://www.linkedin.com/in/suryathink/",
  Twitter: "https://x.com/",
  Instagram: "https://www.instagram.com/suryathinks/",
};

function App() {
  return (
    <div id="main">
      <div id="container">
        <div id="profile">
          <div id="profile-image">
            <img src={profile} alt="profile-pic" />
          </div>
          <div id="profile-info">
            <div id="info">
              <p id="name">{userInfo.name}</p>
              <p id="place">{userInfo.place}</p>
            </div>
            <div id="role">
              <p id="userRole">{userInfo.role}</p>
            </div>
          </div>
        </div>
        <div id="socials">
          <div className="btn">
            <p>Github</p>
          </div>
          <div className="btn">
            <p>Frontend Mentor</p>
          </div>
          <div className="btn">
            <p>LinkedIn</p>
          </div>
          <div className="btn">
            <p>Twitter</p>
          </div>
          <div className="btn">
            <p>Instagram</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

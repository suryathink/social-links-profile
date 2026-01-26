import { useState } from "react";
import "./App.css";
import "./style.scss";
import profile from "../src/assets/images/avatar-jessica.jpeg";
import Socials from "./Socials";

const userInfo = {
  name: "Jessica Randall",
  place: "London, United Kingdom",
  role: '"Front-end developer and avid reader."',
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
          <Socials />
      </div>
    </div>
  );
}

export default App;

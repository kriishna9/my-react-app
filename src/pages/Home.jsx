import { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="home-container">

      <div className="home-card">
        <h1>Hi, I'm Sonali</h1>
        <p className="tagline">Frontend Developer | React Enthusiast 💻</p>

        <p>
          I love building beautiful and user-friendly web applications.
          Currently exploring modern technologies and improving my skills
          in React and Web Development.
        </p>

        <button onClick={() => setCount(count + 1)}>
          Clicked {count} times
        </button>
      </div>

      <div className="home-extra">
        <div className="mini-card">
          <h3>Skills</h3>
          <p>React, JavaScript, HTML, CSS</p>
        </div>

        <div className="mini-card">
          <h3>Goal</h3>
          <p>Become a Full Stack Developer</p>
        </div>

        <div className="mini-card">
          <h3>Location</h3>
          <p>India</p>
        </div>
      </div>

    </div>
  );
}

export default Home;
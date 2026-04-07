import { useEffect, useState } from "react";

function Skills() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div className="skills">
      <h1>💻 My Skills</h1>

      {/* Skills Section */}
      <div className="skills-list">
        <div className="skill-card">⚛ React</div>
        <div className="skill-card">🟨 JavaScript</div>
        <div className="skill-card">🌐 HTML</div>
        <div className="skill-card">🎨 CSS</div>
        <div className="skill-card">🧠 Problem Solving</div>
      </div>

      {/* API Users */}
      <h2>👥 Users (API Data)</h2>

      <div className="users">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h4><b>{user.name}</b></h4><br />
            <p>📧 {user.email}</p>
            <p>🌍 {user.website}</p>
            <p>🏢 {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
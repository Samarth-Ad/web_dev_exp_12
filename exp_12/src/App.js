// Aim: Fetch data from Express API using React

import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  // Fetch data from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Users List from Express API</h1>
      {users.length > 0 ? (
        <ul style={{ listStyle: "none" }}>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> — {user.email}
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default App;

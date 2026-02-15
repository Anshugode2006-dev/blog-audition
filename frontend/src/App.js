import React, { useEffect, useState } from "react";
import axios from "axios";
import Login from "./Login";

function App() {
  const [posts, setPosts] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/posts/").then((res) => {
      setPosts(res.data);
    });
  }, []);

  if (!token) return <Login setToken={setToken} />;

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Blog</h1>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          setToken(null);
        }}
      >
        Logout
      </button>

      <hr />

      {posts.map((post) => (
        <div key={post.id} style={{ marginBottom: "20px" }}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}

export default App;

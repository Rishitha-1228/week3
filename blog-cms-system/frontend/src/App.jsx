import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreatePost from "./pages/CreatePost";
import PostDetails from "./pages/PostDetails";

function App() {

  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "React Development",
      category: "Frontend",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      content:
        "Learn modern React with hooks and components."
    }
  ]);

  // USER STORAGE
  const [user, setUser] = useState(null);

  const addPost = (newPost) => {
    setPosts([...posts, newPost]);
  };

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home posts={posts} />}
        />

        <Route
          path="/create"
          element={<CreatePost addPost={addPost} />}
        />

        <Route
          path="/login"
          element={<Login user={user} />}
        />

        <Route
          path="/signup"
          element={
            <Signup
              setUser={setUser}
            />
          }
        />

        <Route
          path="/post/:id"
          element={<PostDetails posts={posts} />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
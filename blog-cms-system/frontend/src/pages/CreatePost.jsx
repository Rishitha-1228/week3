import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreatePost({ addPost }) {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      title,
      category,
      image,
      content
    };

    addPost(newPost);

    navigate("/");
  };

  return (
    <div className="create-wrapper">

      <div className="create-card">
         <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ⬅ Back
      </button>

        <h1>Create Blog ✨</h1>

        <p>Share your creativity with the world 🚀</p>

        <form className="create-form" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />

          <textarea
            placeholder="Write your blog content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>

          <button type="submit">
            Publish Blog 🚀
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreatePost;
import { Link } from "react-router-dom";

function Home({ posts }) {

  return (
    <div className="home-container">

      <nav className="navbar">

        <h2>📝 Blog CMS</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/create">Create</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </div>

      </nav>

      <div className="hero">

        <h1>Modern Blog Platform 🚀</h1>

        <p>Create beautiful blogs and share knowledge.</p>

      </div>

      <div className="posts-grid">

        {posts.map((post) => (

          <div className="post-card" key={post.id}>

            <img src={post.image} alt="" />

            <div className="post-content">

              <span>{post.category}</span>

              <h2>{post.title}</h2>

              <p>{post.content}</p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Home;
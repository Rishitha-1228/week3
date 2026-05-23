import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <div className="post-card">

      <img src={post.image} alt={post.title} />

      <div className="post-content">

        <h2>{post.title}</h2>

        <p>{post.description}</p>

        <Link to={`/post/${post.id}`}>
          <button>Read More</button>
        </Link>

      </div>

    </div>
  );
}

export default PostCard;
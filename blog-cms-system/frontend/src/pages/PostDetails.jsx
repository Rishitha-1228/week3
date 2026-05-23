import { useParams } from "react-router-dom";

function PostDetails() {
  const { id } = useParams();

  const posts = [
    {
      id: 1,
      title: "React Development",
      content:
        "React is a JavaScript library used for building user interfaces. It helps developers create reusable UI components and fast websites.",
    },
    {
      id: 2,
      title: "Node.js Backend",
      content:
        "Node.js allows JavaScript to run on the server side. It is widely used for APIs and backend development.",
    },
    {
      id: 3,
      title: "MongoDB Database",
      content:
        "MongoDB is a NoSQL database used to store application data in flexible JSON-like documents.",
    },
  ];

  const post = posts.find((item) => item.id == id);

  return (
    <div className="details-page">
      <h1>{post.title}</h1>

      <p>{post.content}</p>
    </div>
  );
}

export default PostDetails;
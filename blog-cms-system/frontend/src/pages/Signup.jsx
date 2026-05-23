import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup({ setUser }) {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    const newUser = {
      name,
      email,
      password
    };

    setUser(newUser);

    alert("Signup Successful ✅");

    navigate("/login");
  };

  return (
    <div className="auth-container">

      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ⬅ Back
      </button>

      <div className="auth-card">

        <h1>Create Account ✨</h1>

        <p>Join our modern blogging community</p>

        <form
          className="auth-form"
          onSubmit={handleSignup}
        >

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Signup 🚀
          </button>

        </form>

      </div>

    </div>
  );
}

export default Signup;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ user }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    // CHECK USER

    if (
      user &&
      email === user.email &&
      password === user.password
    ) {

      alert("Login Successful ✅");

      navigate("/");

    } else {

      alert("Login Failed ❌");

    }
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

        <h1>Welcome Back 👋</h1>

        <p>Login to continue your blogging journey</p>

        <form
          className="auth-form"
          onSubmit={handleLogin}
        >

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
            Login 🚀
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;
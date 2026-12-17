import { useState } from "react";

export default function LoginCard({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just call onLogin without validation
    // In the future, we can add validation here
    if (onLogin) {
      onLogin();
    }
  };

  return (
    <div className="login-card">

      <div className="brand">
        <h1>
          Voxel<span>FLY</span>
        </h1>

        <p>SEE • MAP • MODEL • TRANSFORM</p>
      </div>

      <div className="login-heading">
        <h2>Welcome Back</h2>

        <p>
          Login to continue your journey
          <br />
          from real world to 3D.
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="input-group">
          <span>✉</span>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <span>🔒</span>

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? "◉" : "◌"}
          </button>
        </div>

        <div className="login-options">

          <label>
            <input
              type="checkbox" />
            <span>Remember me</span>
          </label>

          <button type="button">
            Forgot Password?
          </button>

        </div>

        <button type="submit" className="login-button">
          Log In
          <span>→</span>
        </button>

      </form>

      <div className="divider">
        <span></span>
        <p>or</p>
        <span></span>
      </div>

      <div className="social-login">

        <button>
          <b>G</b>
          Continue with Google
        </button>

        <button>
          <b>●</b>
          Continue with GitHub
        </button>

      </div>

      <div className="signup">
        Don't have an account?

        <button>
          Sign Up
        </button>
      </div>

    </div>
  );
}
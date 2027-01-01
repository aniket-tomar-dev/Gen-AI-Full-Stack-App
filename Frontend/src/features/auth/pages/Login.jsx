import { useState } from "react";
import "../auth.form.scss";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

const Login = () => {
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const result = await handleLogin(email, password);
    if (result === true) {
      navigate("/");
    } else {
      setError(result);
    }
  };

  if (loading) {
    return <main>Loading...</main>;
  }

  return (
    <main className="auth-page">
      <section className="login-visual" aria-label="Creative AI workspace">
        <Link className="login-brand" to="/login" aria-label="Imagine home">
          <span className="brand-mark" aria-hidden="true">
            ✦
          </span>
          <span>imagine</span>
        </Link>

        <div className="visual-copy">
          <span className="eyebrow">YOUR CREATIVE SPACE</span>
          <h1>
            Big ideas
            <br />
            start <span>here.</span>
          </h1>
          <p>
            Make room for inspiration. Pick up where you left off and bring your
            next idea to life.
          </p>
        </div>

        <div className="artwork" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="art-spark spark-one">✦</div>
          <div className="art-spark spark-two">✧</div>
          <div className="art-spark spark-three">✦</div>
        </div>

        <div className="visual-footer">
          <span className="footer-dot" />
          <span>A little inspiration goes a long way.</span>
        </div>
      </section>

      <section className="login-content">
        <div className="login-card">
          <div className="mobile-brand">
            <span className="brand-mark" aria-hidden="true">
              ✦
            </span>
            <span>imagine</span>
          </div>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="login-intro">
            Good to see you again. Let’s get back to creating.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}
            <button className="login-submit" type="submit">
              Sign in <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="signup-prompt">
            New to imagine? <Link to="/register">Create an account</Link>
          </p>
          <div className="login-security">
            <span aria-hidden="true">✧</span> Your ideas are right where you
            left them.
          </div>
        </div>
      </section>
    </main>
  );
};

export default Login;

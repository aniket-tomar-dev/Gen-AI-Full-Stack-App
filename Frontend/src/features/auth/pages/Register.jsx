import { useState } from "react";
import "../auth.form.scss";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

const Register = () => {
  const { loading, handleRegister } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const result = await handleRegister(username, email, password);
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
          <span className="eyebrow">A SPACE FOR WHAT'S NEXT</span>
          <h1>
            Make your
            <br />
            next idea <span>real.</span>
          </h1>
          <p>
            Start with a spark. Build something brilliant, one idea at a time.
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
          <span>Your next great idea starts here.</span>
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
          <span className="eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="login-intro">
            Your creative space is just a few details away.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="username">Your name</label>
              <input
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                id="username"
                name="username"
                placeholder="How should we call you?"
                autoComplete="username"
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Create a password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                id="password"
                name="password"
                placeholder="Choose a password"
                autoComplete="new-password"
                required
              />
            </div>
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}
            <button className="login-submit" type="submit">
              Create account <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="signup-prompt">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
          <div className="login-security">
            <span aria-hidden="true">✧</span> A fresh space for your best ideas.
          </div>
        </div>
      </section>
    </main>
  );
};

export default Register;

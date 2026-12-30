import React from "react";
import "../auth.form.scss";
import { Link } from "react-router";

const Register = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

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
                type="password"
                id="password"
                name="password"
                placeholder="Choose a password"
                autoComplete="new-password"
                required
              />
            </div>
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

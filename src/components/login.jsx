import React, { useState } from "react";

/**
 * Login.jsx
 * Komponen login berdasarkan mockup Figma.
 * Lokasi yang disarankan: src/components/login.jsx
 */
export default function Login({ onSubmit }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentValue) => ({
      ...currentValue,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);

      if (typeof onSubmit === "function") {
        await onSubmit(formData);
      } else {
        console.log("Login payload:", formData);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-header">
          <p className="login-eyebrow">Welcome back guys</p>
          <h1 id="login-title">Login</h1>
          <p className="login-subtitle">
            Masuk untuk melanjutkan ke dashboard Anda.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Masukkan username"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>

          <div className="login-field-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Masukkan password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            className="login-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Memproses..." : "Login"}
          </button>
        </form>

        <p className="login-helper-text">
          Gunakan akun yang diberikan oleh admin.
        </p>
      </section>

      <style>{`
        :root {
          --login-bg-start: #dfe8fb;
          --login-bg-middle: #edf2fb;
          --login-bg-end: #f2ede7;
          --login-card-bg: #ffffff;
          --login-text-primary: #101936;
          --login-text-muted: #7b8497;
          --login-input-bg: #f8fafc;
          --login-border: #d7deea;
          --login-button-bg: #263448;
          --login-button-shadow: rgba(38, 52, 72, 0.28);
        }

        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: linear-gradient(
            135deg,
            var(--login-bg-start) 0%,
            var(--login-bg-middle) 48%,
            var(--login-bg-end) 100%
          );
          font-family: Inter, 'Segoe UI', Arial, sans-serif;
        }

        .login-card {
          width: min(100%, 524px);
          min-height: 608px;
          padding: 42px 38px;
          background: var(--login-card-bg);
          border-radius: 22px;
          box-shadow: 0 22px 54px rgba(17, 27, 61, 0.08);
        }

        .login-header {
          margin-bottom: 26px;
        }

        .login-eyebrow {
          margin: 0 0 8px;
          color: var(--login-text-primary);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }

        .login-header h1 {
          margin: 0;
          color: var(--login-text-primary);
          font-size: 36px;
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -0.05em;
        }

        .login-subtitle {
          margin: 12px 0 0;
          color: var(--login-text-muted);
          font-size: 14px;
          line-height: 1.5;
          letter-spacing: -0.02em;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .login-field-group {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .login-field-group label {
          color: var(--login-text-primary);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .login-field-group input {
          width: 100%;
          height: 54px;
          padding: 0 18px;
          color: var(--login-text-primary);
          background: var(--login-input-bg);
          border: 1px solid var(--login-border);
          border-radius: 14px;
          font-size: 14px;
          outline: none;
          transition:
            border-color 180ms ease,
            box-shadow 180ms ease,
            background-color 180ms ease;
        }

        .login-field-group input::placeholder {
          color: #a5aebe;
        }

        .login-field-group input:focus {
          background: #ffffff;
          border-color: #9eacc2;
          box-shadow: 0 0 0 4px rgba(38, 52, 72, 0.08);
        }

        .login-button {
          width: 100%;
          height: 52px;
          margin-top: 2px;
          border: 0;
          border-radius: 13px;
          background: var(--login-button-bg);
          color: #ffffff;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 13px 18px var(--login-button-shadow);
          transition:
            transform 180ms ease,
            box-shadow 180ms ease,
            opacity 180ms ease;
        }

        .login-button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 16px 24px rgba(38, 52, 72, 0.32);
        }

        .login-button:active:not(:disabled) {
          transform: translateY(0);
          box-shadow: 0 9px 14px rgba(38, 52, 72, 0.24);
        }

        .login-button:disabled {
          cursor: not-allowed;
          opacity: 0.7;
        }

        .login-helper-text {
          margin: 26px 0 0;
          color: var(--login-text-muted);
          text-align: center;
          font-size: 11px;
          line-height: 1.45;
        }

        @media (max-width: 480px) {
          .login-page {
            padding: 14px;
            align-items: stretch;
          }

          .login-card {
            min-height: auto;
            padding: 34px 24px;
            border-radius: 20px;
          }

          .login-header h1 {
            font-size: 32px;
          }
        }
      `}</style>
    </main>
  );
}

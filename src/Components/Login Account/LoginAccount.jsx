import { useState } from "react";
import {Link} from "react-router-dom"
import "./LoginAccount.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function LoginAccount({onSubmit, header, footer}) 

{
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please provide a valid email address.";
    }
    if (!password.trim()) {
      nextErrors.password = "Please provide a password.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    try {
      if (onSubmit) {
        await onSubmit({ email: email.trim(), password });
      } else {
        const response = await fetch(`${API_URL}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password }),
        });
        if (!response.ok) throw new Error("Login failed");
      }
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  const invalid = (name) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-errormessage": errors[name] ? `login-${name}-error` : undefined,
  });

  const renderError = (name) =>
    errors[name] && (
      <p className="login_error" id={`login-${name}-error`} role="alert">
        {errors[name]}
      </p>
    );

  return (
    <form className="login" onSubmit={handleSubmit} noValidate>
      {header && <header className="login-header">{header}</header>}
      <div className="login_body">
        <h1 className="login_title">Login</h1>
        <p className="login_subtitle">
          Please enter your email and password to log in.
        </p>
        <p className="login_signup">
          Need to create an account?{" "}
         <Link className= "login_link" to="/signup">Sign Up</Link>
        </p>
        <div className="login_field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            className="login_input"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((current) => ({ ...current, email: undefined }));
              setStatus("idle");
            }}
            autoComplete="email"
            {...invalid("email")}
          />
          {renderError("email")}
        </div>
        <div className="login_field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            className="login_input"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((current) => ({ ...current, password: undefined }));
              setStatus("idle");
            }}
            autoComplete="current-password"
            {...invalid("password")}
          />
          {renderError("password")}
        </div>
        {status === "error" && (
          <p className="login_error" role="alert">
            Incorrect email or password. Please try again.
          </p>
        )}
        <button
          type="submit"
          className="login_submit"
          disabled={status === "submitting"}
        >
            Log in
        </button>
      </div>
      {footer && <footer className= "login_footer">{footer}</footer>}
    </form>
  );
}

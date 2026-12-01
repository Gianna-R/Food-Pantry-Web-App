import { useState } from "react";
// Gianna - import link and useNavigate for navigation after login
import { Link, useNavigate } from "react-router-dom";
import "./LoginAccount.css";
// Gianna - import supabase client
import supabase from "../../supabaseClient";
//

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function LoginAccount({ onSubmit, header, footer }) {
  //Established variables for the input we are going to take in from the user on the login page
  //Users need to input both the email and password they created an account with.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  //Prevents the defualt behavior of form submission. nextErrors variable catches 
  //the errors of invalid inputs and empty fields, which in return provides an error message to the user.
  // Gianna - useNavigate hook to navigate after successful login
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};

    //Regex (regular expression) validation to ensure the user is inputting a valid email. Checks
    //if both an "@" and "." symbol is present in the password field. If there is no "@" or "." symbol
    //the error will be caught stating that a valid email address needs to be inputted.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please provide a valid email address.";
    }
    //If an email address is not present in the email field and the user tries to submit the form,
    //the error will be caught stating that the user will need to provide an email before logging in.
    if (!email.trim()) {
      nextErrors.email = "Please provide an email.";
    }
    //If there is no password and the user tries to submit the login form, the error is caught and
    //will display "please provide a password".
    if (!password.trim()) {
      nextErrors.password = "Please provide a password.";
    }
    //Submits the forms if all inputs are valid and stops any form submission with invalid/empty inputs.
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    
    setStatus("submitting");
    try {
      //if (onSubmit) {
        //await onSubmit({ email: email.trim(), password });
      //} else {
        //const response = await fetch(`${API_URL}/login`, {
          //method: "POST",
          //headers: { "Content-Type": "application/json" },
          //body: JSON.stringify({ email: email.trim(), password }),
        //});

        // Gianna - use supabase client to sign in user
        const result = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password
        });

        // Gianna - send supabase login errors to catch block
        if (result.error) {
          throw result.error;
        }

        //if (!response.ok) throw new Error("Login failed");
      //}
      setStatus("idle");
      
      // Gianna - navigate to home page after successful login 
      navigate("/roles", { replace: true });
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
          <Link className="login_link" to="/signup">
            Sign Up
          </Link>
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
      {footer && <footer className="login_footer">{footer}</footer>}
    </form>
  );
}
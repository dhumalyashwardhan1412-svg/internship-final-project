import "./Register.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUserAstronaut,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaRocket,
} from "react-icons/fa";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="register-page">

      <div className="stars"></div>

      <div className="register-card">

        <div className="logo">
          <FaRocket />
        </div>

        <h1>Create Mission Account</h1>

        <p>Register to access AI Mission Control</p>

        <form>

          <div className="input-box">
            <FaUserAstronaut />
            <input
              type="text"
              placeholder="Full Name"
            />
          </div>

          <div className="input-box">
            <FaEnvelope />
            <input
              type="email"
              placeholder="Email Address"
            />
          </div>

          <div className="input-box">
            <FaLock />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>

          </div>

          <div className="input-box">
            <FaLock />

            <input
              type={
                showConfirmPassword ? "text" : "password"
              }
              placeholder="Confirm Password"
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              {showConfirmPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

          <button
            className="register-btn"
            type="submit"
          >
            Create Account
          </button>

        </form>

        <div className="login-link">

          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;
import "./Login.css";

const Login = () => {
  return (
    <div className="login-wrapper">
      <div className="login-container">
        
        <div className="login-left">
          <h1>Welcome Back 👋</h1>
          <p>
            Login to GharSahayak and book trusted home services like
            cleaning, plumbing, electrician and more.
          </p>

          <ul>
            <li>✔ Verified Professionals</li>
            <li>✔ Affordable Pricing</li>
            <li>✔ 24/7 Customer Support</li>
          </ul>
        </div>

        <div className="login-right">
          <h2>Login to GharSahayak</h2>

          <form>
            <input type="email" placeholder="Enter your email" required />
            <input type="password" placeholder="Enter your password" required />

            <div className="options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#">Forgot Password?</a>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <p className="register-text">
              Don’t have an account? <a href="#">Register Now</a>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;

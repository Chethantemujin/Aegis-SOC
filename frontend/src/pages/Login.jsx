import "../styles/login.css";

function Login() {
  return (
    <div className="login-page">

      <div className="login-card">

        <div className="logo">
            🛡️
        </div>

        <h1 className="title">
            AEGIS
        </h1>

        <p className="subtitle">
            Security Operations Center
        </p>

        <div className="input-group">
            <label>Username</label>
            <input
                type="text"
                placeholder="Enter username"
            />
        </div>

        <div className="input-group">
            <label>Password</label>
            <input
                type="password"
                placeholder="Enter password"
            />
        </div>

        <button className="login-btn">
            Sign In
        </button>

        <div className="footer">
            © 2026 Aegis SOC
        </div>

      </div>

    </div>
  );
}

export default Login;
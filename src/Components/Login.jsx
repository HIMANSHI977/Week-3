import { useNavigate } from "react-router";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  function handleLogin() {
    setIsLoggedIn(true);

    navigate("/products");
  }

  return (
    <div className="login-page">
      <h1>Login Page</h1>

      <button className="btn" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;
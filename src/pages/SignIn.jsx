import { useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/"); // redirect to home
  };

  return (
    <div className="signin-container">
      <form className="signin-card" onSubmit={handleSubmit}>
        <h2>Sign In</h2>

        <input type="text" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default SignIn;

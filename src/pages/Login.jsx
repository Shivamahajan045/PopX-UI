import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";
import BottomNav from "../components/BottomNav";

const Login = () => {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <label>Email Address</label>
      <input type="email" placeholder="Enter email address" />

      <label>Password</label>
      <input type="password" placeholder="Enter password" />

      <button className="primary" onClick={() => navigate("/account")}>
        Login
      </button>
      <BottomNav />
    </MobileContainer>
  );
};

export default Login;

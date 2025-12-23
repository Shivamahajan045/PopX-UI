import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";
import BottomNav from "../components/BottomNav";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <h2>Welcome to PopX</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button className="primary" onClick={() => navigate("/register")}>
        Create Account
      </button>

      <br />
      <br />

      <button className="secondary" onClick={() => navigate("/login")}>
        Already Registered? Login
      </button>
      <BottomNav />
    </MobileContainer>
  );
};

export default Welcome;

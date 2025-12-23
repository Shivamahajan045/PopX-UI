import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";
import BottomNav from "../components/BottomNav";

const Register = () => {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <h2>Create your PopX account</h2>

      <label>Full Name*</label>
      <input placeholder="Marry Doe" />

      <label>Phone number*</label>
      <input placeholder="Marry Doe" />

      <label>Email address*</label>
      <input placeholder="Marry Doe" />

      <label>Password*</label>
      <input type="password" placeholder="Marry Doe" />

      <label>Company name</label>
      <input placeholder="Marry Doe" />

      <p>Are you an Agency?</p>
      <label>
        <input type="radio" name="agency" /> Yes
      </label>
      <label>
        <input type="radio" name="agency" /> No
      </label>

      <br />
      <br />

      <div className="register-action">
        <button className="primary" onClick={() => navigate("/account")}>
          Create Account
        </button>
      </div>

      <BottomNav />
    </MobileContainer>
  );
};

export default Register;

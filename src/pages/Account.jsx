import MobileContainer from "../components/MobileContainer";
import BottomNav from "../components/BottomNav";

const Account = () => {
  return (
    <MobileContainer>
      <h3>Account Settings</h3>

      <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          style={{ borderRadius: "50%" }}
        />
        <div>
          <strong>Marry Doe</strong>
          <p>Marry@gmail.com</p>
        </div>
      </div>

      <p style={{ marginTop: "16px" }}>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr...
      </p>
      <BottomNav />
    </MobileContainer>
  );
};

export default Account;

import { useLocation, useNavigate } from "react-router-dom";

const pages = ["/", "/login", "/register", "/account"];

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location);

  const currentIndex = pages.indexOf(location.pathname);

  const goPrev = () => {
    if (currentIndex > 0) {
      navigate(pages[currentIndex - 1]);
    }
  };

  const goNext = () => {
    if (currentIndex < pages.length - 1) {
      navigate(pages[currentIndex + 1]);
    }
  };

  return (
    <div className="bottom-nav">
      <button onClick={() => navigate("/")} className="nav-icon">
        🏠
      </button>

      <button onClick={goPrev} className="nav-icon">
        ◀
      </button>

      <span className="nav-text">
        {currentIndex + 1} of {pages.length}
      </span>

      <button onClick={goNext} className="nav-icon">
        ▶
      </button>
    </div>
  );
};

export default BottomNav;

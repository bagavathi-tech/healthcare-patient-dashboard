import { useContext } from "react";
import { PatientContext } from "../Context/PatientContext";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, setUser } = useContext(PatientContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);       // clear user
    navigate("/login");  // go to login page
  };

  return (
    <div style={{ padding: 10, background: "#eee" }}>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/patients">Patients</Link> |{" "}
      <Link to="/performance-test">Performance</Link>

      <div style={{ float: "right" }}>
        {user && (
          <>
            <span>Welcome Patient: {user.email} </span>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
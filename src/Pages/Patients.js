import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import api from "../Services/Api";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/users")
      .then(res => setPatients(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <h2>Patient List</h2>

      {patients.map((p) => (
        <div key={p.id}>
          <p>{p.name} - {p.email}</p>
          <button onClick={() => navigate(`/patient-details/${p.id}`)}>
            View
          </button>
        </div>
      ))}
    </>
  );
};

export default Patients;
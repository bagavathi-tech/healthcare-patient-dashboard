import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import api from "../Services/Api";

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`)
      .then(res => setPatient(res.data));
  }, [id]);

  if (!patient) return <p>Loading...</p>;

  return (
    <>
      <Navbar />
      <h2>Patient Details</h2>
      <p>Name: {patient.name}</p>
      <p>Email: {patient.email}</p>
      <p>Phone: {patient.phone}</p>
      <p>Address: {patient.address.street}</p>

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </>
  );
};

export default PatientDetails;
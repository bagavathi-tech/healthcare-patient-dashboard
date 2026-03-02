import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import api from "../Services/Api";

const PerformanceTest = () => {
  const [count, setCount] = useState(0);
  const [patientData, setPatientData] = useState([]);

  console.log("Component Rendered");

  /* ============================= */
  /* ❌ WRONG METHOD (Infinite Loop) */
  /* ============================= */

  // Uncomment this block to see infinite API calls

  
  // api.get("/users").then((response) => {
  //   console.log("❌ WRONG METHOD: API Called Multiple Times!");
  //   setPatientData(response.data); // This causes infinite re-render
  // });
  

  /* ============================= */
  /* ✅ CORRECT METHOD */
  /* ============================= */

  useEffect(() => {
    api.get("/users").then((response) => {
      console.log("✅ CORRECT METHOD: API Called Only Once!");
      setPatientData(response.data);
    });
  }, []);

  /* ============================= */
  /* ❌ Normal Function Demo */
  /* ============================= */

  const normalFunction = () => {
    console.log("Normal Function Called");
  };

  normalFunction(); // Runs every render

  /* ============================= */

  return (
    <>
      <Navbar />
      <h2>Performance Test Page</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase Count ({count})
      </button>

      <h3>Total Patients: {patientData.length}</h3>
    </>
  );
};

export default PerformanceTest;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PatientProvider } from "./Context/PatientContext";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Patients from "./Pages/Patients";
import PatientDetails from "./Pages/PatientDetails";
import PerformanceTest from "./Pages/PerformanceTest";
import "./style.css";
function App() {
  return (
    <PatientProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/patient-details/:id" element={<PatientDetails />} />
          <Route path="/performance-test" element={<PerformanceTest />} />
        </Routes>
      </BrowserRouter>
    </PatientProvider>
  );
}

export default App;
import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import api from "../Services/Api";

const Dashboard = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/users")
      .then(res => setPatients(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <Navbar />
      <h2>Dashboard</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Dashboard;
import { createContext, useState } from "react";

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  return (
    <PatientContext.Provider value={{ user, setUser }}>
      {children}
    </PatientContext.Provider>
  );
};
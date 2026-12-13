import React, { createContext, useContext, useState } from 'react';
import Driver from '../models/DriverModel';

const DriverRegistrationContext = createContext(null);

export const DriverRegistrationProvider = ({ children }) => {
  const [driverData, setDriverData] = useState(() => new Driver());

  const updateDriverData = (newFields) => {
    setDriverData((prev) => new Driver({ ...prev, ...newFields }));
  };

  const resetDriverData = () => {
    setDriverData(new Driver());
  };

  return (
    <DriverRegistrationContext.Provider
      value={{ driverData, updateDriverData, resetDriverData }}
    >
      {children}
    </DriverRegistrationContext.Provider>
  );
};

export const useDriverRegistrationContext = () => {
  const context = useContext(DriverRegistrationContext);
  if (!context) {
    throw new Error('useDriverRegistrationContext must be used inside DriverRegistrationProvider');
  }
  return context;
};

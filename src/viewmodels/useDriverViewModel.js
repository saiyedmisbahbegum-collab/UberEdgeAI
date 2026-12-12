import { useState, useCallback } from 'react';
import DriverRepository from '../Repository/DriverRepository';

const useDriverViewModel = () => {
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const run = useCallback(async (operation) => {
    setLoading(true);
    setError(null);
    try {
      const result = await operation();
      if (result !== undefined) setDriver(result);
      return result;
    } catch (err) {
      setError(err?.message || 'Something went wrong.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getDriverProfile = useCallback(
    () => run(() => DriverRepository.getDriverProfile()),
    [run],
  );

  const saveDriverProfile = useCallback(
    driverData => run(() => DriverRepository.saveDriverProfile(driverData)),
    [run],
  );

  const updateDriverProfile = useCallback(
    driverData => run(() => DriverRepository.updateDriverProfile(driverData)),
    [run],
  );

  return {
    driver,
    loading,
    error,
    saveDriverProfile,
    getDriverProfile,
    updateDriverProfile,
  };
};

export default useDriverViewModel;


import { useState, useCallback } from 'react';
import Driver from '../models/DriverModel';
import DriverRepository from '../Repository/DriverRepository';
import { useDriverRegistrationContext } from '../context/DriverRegistrationContext';
import { usePersistentStorageViewModel } from './usePersistentStorageViewModel';

const useDriverViewModel = () => {
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { driverData, updateDriverData, resetDriverData } = useDriverRegistrationContext();
  const { getSession, handleDriverCreated } = usePersistentStorageViewModel();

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

  const driverCheckExists = async (uid) => {
    console.log('useDriverViewModel in driverCheckExists');
    setLoading(true);
    setError(null);

    try {
      const response = await DriverRepository.driverCheckExists(uid);

      if (!response.success) {
        setError(response.message);
        return null;
      }

      return response;
    } catch (err) {
      console.error('DriverCheck ViewModel Error:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getDriverProfile = useCallback(
    () => run(() => DriverRepository.getDriverProfile()),
    [run],
  );

  const saveDriverProfile = useCallback(
    (data) => run(() => DriverRepository.saveDriverProfile(data)),
    [run],
  );

  const updateDriverProfile = useCallback(
    (data) => run(() => DriverRepository.updateDriverProfile(data)),
    [run],
  );

  const submitDriverRegistration = async (finalFields = {}) => {
    if (loading) return null;
    setLoading(true);
    setError(null);

    try {
      const session = await getSession();
      const uid = session?.uid;

      if (!uid) {
        throw new Error('User UID not found in session.');
      }

      // Build complete Driver model using `uid` (matches DriverRepository & DriverModel)
      const completeDriver = new Driver({
        ...driverData,
        ...finalFields,
        uid,
        isProfileComplete: true,
        registrationStatus: 'pending',
      });

      // 1. Save to Firestore `drivers` collection (Auto-ID + timestamps handled in Repository)
      const savedDriver = await DriverRepository.saveDriverProfile(completeDriver);
      setDriver(savedDriver);

      // 2. Mark `driverCreated: true` in PersistentStorage
      const updatedSession = await handleDriverCreated();

      if (!updatedSession?.driverCreated) {
        throw new Error('Failed to update local driver session.');
      }

      // 3. Clear temporary form context
      resetDriverData();

      return savedDriver;
    } catch (err) {
      console.error('Driver registration error:', err);
      setError(err?.message || 'Failed to register driver.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    driver,
    driverData,
    updateDriverData,
    loading,
    error,
    saveDriverProfile,
    getDriverProfile,
    updateDriverProfile,
    driverCheckExists,
    submitDriverRegistration,
  };
};

export default useDriverViewModel;

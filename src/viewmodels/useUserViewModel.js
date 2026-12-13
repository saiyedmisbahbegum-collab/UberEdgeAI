import { useState, useCallback } from 'react';
import UserRepository from '../Repository/UserRepository';

const useUserViewModel = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const run = useCallback(async (operation) => {
    setLoading(true);
    setError(null);
    try {
      const result = await operation();
      if (result !== undefined) setUser(result);
      return result;
    } catch (err) {
      setError(err?.message || 'Something went wrong.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const saveUserProfile = useCallback(
    userData => run(() => UserRepository.saveUserProfile(userData)),
    [run],
  );

  const getUserProfile = useCallback(
    () => run(() => UserRepository.getUserProfile()),
    [run],
  );

  const updateUserProfile = useCallback(
    userData => run(() => UserRepository.updateUserProfile(userData)),
    [run],
  );
 const userCheckExists = async uid => {
    console.log("useUserViewModel in userCheckExists");
    setLoading(true);
    setError(null);

    try {
      const response = await UserRepository.userCheckExists(uid);

      if (!response.success) {
        setError(response.message);
        return null;
      }

      return response;

    } catch (err) {
      console.error('User Check ViewModel Error:', err);
      setError(err.message);
      return null;

    } finally {
      setLoading(false);
    }
  };
  return {
    user,
    loading,
    error,
    saveUserProfile,
    getUserProfile,
    updateUserProfile,
    userCheckExists,
  };
};

export default useUserViewModel;

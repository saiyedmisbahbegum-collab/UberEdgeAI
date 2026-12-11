
import { useState } from 'react';
import UserCheckRepository from '../Repository/UserCheckRepository';

const useUserCheckViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const userCheckExists = async uid => {
    console.log("useUserCheckViewModel in userCheckExists");
    setLoading(true);
    setError(null);

    try {
      const response = await UserCheckRepository.userCheckExists(uid);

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
    loading,
    error,
    userCheckExists,
  };
};

export default useUserCheckViewModel;

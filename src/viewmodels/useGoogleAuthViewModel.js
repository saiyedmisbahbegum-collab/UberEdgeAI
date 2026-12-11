
import { useState } from 'react';
import { signInWithGoogle } from '../services/GoogleAuthService';

const useGoogleAuthViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGoogleSignIn = async () => {
    if (loading) return null;

    setLoading(true);
    setError(null);

    try {
      const result = await signInWithGoogle();

      if (!result.success && !result.cancelled) {
        setError(result.error || 'Google Sign-In failed.');
      }

      return result;
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      return {
        success: false,
        error: err.message,
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGoogleSignIn,
    loading,
    error,
  };
};

export default useGoogleAuthViewModel;

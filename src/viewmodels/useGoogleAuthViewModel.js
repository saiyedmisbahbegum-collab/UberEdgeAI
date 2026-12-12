import { useState } from 'react';
import { signInWithGoogle } from '../services/GoogleAuthService';
import { signOutFromGoogle } from '../services/GoogleAuthService';


const useGoogleAuthViewModel = () => {
  console.log("in useGoogleAuthViewModel");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGoogleSignIn = async () => {
    console.log("in handleGoogleSignIn func");
  
    if (loading) return null;

    setLoading(true);
    setError(null);

    try {
      await signOutFromGoogle();
      console.log("in handleGoogleSignIn in try removing priveous sign in");

      const result = await signInWithGoogle();
      console.log("in handleGoogleSignIn in try signing...",result);
  
      if (!result.success && !result.cancelled) {
        console.log("in handleGoogleSignIn Google Sign-In failed ",result.error);      
        setError(result.error || 'Google Sign-In failed.');
      }

      return result;
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      console.log("in handleGoogleSignIn Something went wrong.",err.message);      
        
      return {
        success: false,
        cancelled: false,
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
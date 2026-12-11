
import { useState } from 'react';
import AuthRepository from '../Repository/AuthRepository';

const useAuthViewModel = () => {
  const [user, setUser] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
 
const sendPhoneOTP = async phoneNumber => {
     console.log("in send Otp ");
    
    setLoading(true);
    setError(null);

    try {
      const response = await AuthRepository.sendPhoneOTP(
        phoneNumber
      );

      if (!response.success) {
        setError(response.message);
        return false;
      }

      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

const verifyPhoneOTP = async otp => {
  console.log('In verify OTP');

  setLoading(true);
  setError(null);

  try {
    const response = await AuthRepository.verifyPhoneOTP(otp);

    console.log('ViewModel OTP response:', response);

    if (!response.success) {
      setError(response.message);
      return null;
    }

    setUser(response.user);

    // Return the actual Firebase user response
    return {
      success: true,
      user: response.user,
    };

  } catch (err) {
    console.error('ViewModel OTP error:', err);
    setError(err.message);
    return null;

  } finally {
    setLoading(false);
  }
};


const resendPhoneOTP = async phoneNumber => {
    setLoading(true);
    setError(null);

    try {
      const response = await AuthRepository.resendPhoneOTP(
        phoneNumber
      );

      if (!response.success) {
        setError(response.message);
        return false;
      }

      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

 
const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await AuthRepository.logout();

      if (!response.success) {
        setError(response.message);
        return false;
      }

      setUser(null);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  return {
    user,
    loading,
    error,
    sendPhoneOTP,
    verifyPhoneOTP,
    resendPhoneOTP,
    logout,
  };
};

export default useAuthViewModel;

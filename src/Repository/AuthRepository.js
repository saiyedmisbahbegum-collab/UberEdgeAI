import { signInWithPhoneNumber, signOut,} from '@react-native-firebase/auth';
import { auth } from '../../firebase';

let phoneConfirmation = null;

class AuthRepository {
  async sendPhoneOTP(phoneNumber) {
    try {
      phoneConfirmation = await signInWithPhoneNumber(
        auth,
        phoneNumber
      );

      return {
        success: true,
      };
    } catch (error) {
      console.error('Send OTP Error:', error);

      phoneConfirmation = null;

      return {
        success: false,
        message: error.message,
        code: error.code,
      };
    }
  }

  async verifyPhoneOTP(otp) {
    try {
      console.log("in AuthRepository verifyPhoneOTP");
      if (!phoneConfirmation) {

        return {
          success: false,
          message: 'Verification session expired. Please request a new OTP.',
        };
      }

      const result = await phoneConfirmation.confirm(otp);

      phoneConfirmation = null;

      return {
        success: true,
        user: result.user,
      };
    } catch (error) {
      console.error('OTP Verification Error:', error);

      return {
        success: false,
        message: error.message,
        code: error.code,
      };
    }
  }

  async resendPhoneOTP(phoneNumber) {
    // A new request replaces the previous confirmation
    return this.sendPhoneOTP(phoneNumber);
  }

  async logout() {
    try {
      await signOut(auth);
      phoneConfirmation = null;
      return { success: true };
    } catch (error) {
      console.error('Logout Error:', error);

      return {
        success: false,
        message: error.message,
      };
    }
  }
 
}

export default new AuthRepository();

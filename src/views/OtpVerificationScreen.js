
import React, { useMemo, useRef, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import useAuthViewModel from '../viewmodels/useAuthViewModel';
import useUserViewModel from '../viewmodels/useUserViewModel';
import useDriverViewModel from '../viewmodels/useDriverViewModel';
import { usePersistentStorageViewModel } from '../viewmodels/usePersistentStorageViewModel';

import Botton from './Components/Botton';
import Header from './Components/Header';
import CustomAlert from './Components/CustomAlert';

import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';

const OTP_LENGTH = 6;

const OtpVerificationScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const { width } = useWindowDimensions();

  const styles = useMemo(() => createStyles(theme), [theme]);
  const { driverCheckExists } = useDriverViewModel(); 
  const { handleUserCreated, handleLoginSuccess,getSession,} = usePersistentStorageViewModel();

  const {verifyPhoneOTP, resendPhoneOTP, loading: authLoading, error: authError,} = useAuthViewModel();
  const { userCheckExists, loading: userCheckLoading, error: userCheckError, } = useUserViewModel();

  const { phoneno } = route.params || {};

  const isLoading = authLoading || userCheckLoading;

  const [isAgreed, setIsAgreed] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const [otpDigits, setOtpDigits] = useState( Array(OTP_LENGTH).fill(''));
  const [error, setError] = useState('');

  const inputRefs = useRef([]);

  const contentWidth = Math.min(width - 40, 520);

   const maskPhoneNumber = phoneNumber => {
    const digits = String(phoneNumber || '').replace(/\D/g, '');

    const nationalNumber =
      digits.length > 10 ? digits.slice(-10) : digits;

    if (nationalNumber.length <= 3) {
      return '*'.repeat(nationalNumber.length);
    }

    return (
      nationalNumber[0] +
      '*'.repeat(nationalNumber.length - 3) +
      nationalNumber.slice(-2)
    );
  };

  const maskedPhone = maskPhoneNumber(phoneno);

  const handleDigitChange = (text, index) => {
    const cleaned = text.replace(/[^0-9]/g, '');

    if (error) setError('');

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, OTP_LENGTH).split('');
      const nextDigits = Array(OTP_LENGTH).fill('');

      pasted.forEach((digit, idx) => {
        nextDigits[idx] = digit;
      });

      setOtpDigits(nextDigits);

      const focusIndex = Math.min(
        pasted.length,
        OTP_LENGTH - 1
      );

      inputRefs.current[focusIndex]?.focus();
      return;
    }

    const updated = [...otpDigits];
    updated[index] = cleaned;

    setOtpDigits(updated);

    if (cleaned && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyPress = ({ nativeEvent }, index) => {
    if (
      nativeEvent.key === 'Backspace' &&
      !otpDigits[index] &&
      index > 0
    ) {
      const updated = [...otpDigits];
      updated[index - 1] = '';

      setOtpDigits(updated);
      inputRefs.current[index - 1]?.focus();
    }
  };
 
const handleVerifyOtp = async () => {
  console.log('Verify OTP and check user registration');

  if (isLoading) return;

  Keyboard.dismiss();

  const enteredOtp = otpDigits.join('');

  if (enteredOtp.length !== OTP_LENGTH) {
    setError('Please enter all 6 digits of the OTP.');
    return;
  }

  if (!isAgreed) {
    setShowAlert(true);
    return;
  }

  if (!phoneno) {
    setError('Phone number is missing. Please try again.');
    return;
  }

  setError('');

  try {
    // Step 1: Verify OTP
    console.log('Verifying OTP...');

  const verifiedUser = await verifyPhoneOTP(enteredOtp);

if (!verifiedUser || !verifiedUser.success) {
  return;
}

const uid = verifiedUser.user.uid;

console.log('Authenticated UID:', uid);

if (!uid) {
  setError('Unable to retrieve your account information.');
  return;
}
   console.log('Checking user registration...');

   const userCheck = await userCheckExists(uid);
if (!userCheck) {
  setError('Unable to check your registration. Please try again.');
  return;
}

const userPayload = { phoneno, uid, phoneVerified: true };
if (!userCheck.exists) {
  navigation.replace('PersonalInfoScreen', userPayload);
  return;
}

const session = await getSession();
if (uid === session.uid && session.userCreated) {
  if (session.driverCreated) {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'HomeScreen',
          params: { ...userPayload, userData: userCheck.userData },
        },
      ],
    });
  } else {
    navigation.replace('LocationSelectionScreen', {
      ...userPayload,
      userData: userCheck.userData,
    });
  }
  return;
}
const driverCheck = await driverCheckExists(uid);

if (driverCheck?.exists) {
  const driverSession = await handleLoginSuccess(uid, true);
  if (driverSession?.driverCreated) {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'HomeScreen',
          params: {
            ...userPayload,
            userData: userCheck.userData,
            driverData: driverCheck.driverData,
          },
        },
      ],
    });
  }
} else {
  // Found ONLY in `users` collection
  const userSession = await handleUserCreated(uid);
  if (userSession?.userCreated) {
    navigation.replace('LocationSelectionScreen', {
      ...userPayload,
      userData: userCheck.userData,
    });
  }
}

  } catch (err) {
    console.error('OTP verification/navigation error:', err);

    setError(
      err?.message || 'Something went wrong. Please try again.'
    );
  }
};

  const handleResendOtp = async () => {
    if (isLoading) return;

    if (!phoneno) {
      setError('Phone number is missing. Please try again.');
      return;
    }

    Keyboard.dismiss();
    setError('');

    const success = await resendPhoneOTP(phoneno);

    if (!success) return;

    setOtpDigits(Array(OTP_LENGTH).fill(''));
    inputRefs.current[0]?.focus();
  };

  const displayedError =
    error || authError || userCheckError;

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.content, { width: contentWidth }]}>
          <Header />

          <CustomAlert
            visible={showAlert}
            title="Agreement Required"
            message="Please agree to the Terms of Use and Privacy Notice and confirm you are at least 18 years of age to continue."
            iconName="checkbox-marked-circle-outline"
            buttonText="Got It"
            onClose={() => setShowAlert(false)}
          />

          <View style={styles.formContainer}>
            <Text style={styles.title}>
              Verify your account
            </Text>

            <Text style={styles.subtitle}>
              Enter the 6-digit code sent to{' '}
              <Text style={styles.phoneText}>
                {maskedPhone}
              </Text>
            </Text>

            <View style={styles.otpRow}>
              {otpDigits.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={ref => {
                    inputRefs.current[index] = ref;
                  }}
                  style={[
                    styles.otpBox,
                    digit ? styles.otpBoxFilled : null,
                    displayedError ? styles.otpBoxError : null,
                  ]}
                  value={digit}
                  onChangeText={text =>
                    handleDigitChange(text, index)
                  }
                  onKeyPress={event =>
                    handleKeyPress(event, index)
                  }
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                  textAlign="center"
                  autoFocus={index === 0}
                />
              ))}
            </View>

            {displayedError ? (
              <Text style={styles.errorText}>
                {displayedError}
              </Text>
            ) : null}

            <View style={styles.checkboxRow}>
              <TouchableOpacity
                onPress={() => setIsAgreed(prev => !prev)}
                activeOpacity={0.7}
                style={styles.checkboxButton}
              >
                <MaterialDesignIcons
                  name={
                    isAgreed
                      ? 'checkbox-marked'
                      : 'checkbox-blank-outline'
                  }
                  size={22}
                  color={theme.primary}
                />
              </TouchableOpacity>

              <Text style={styles.subText}>
                I have read and agree to the{' '}
                <Text style={styles.linkText}>
                  Terms of Use
                </Text>{' '}
                and acknowledge the{' '}
                <Text style={styles.linkText}>
                  Privacy Notice.
                </Text>{' '}
                I am at least 18 years of age.
              </Text>
            </View>

            <View style={styles.buttonWrapper}>
              <Botton
                title={
                  isLoading
                    ? 'Please wait...'
                    : 'Verify & Continue'
                }
                onPress={handleVerifyOtp}
                width="100%"
              />
            </View>

            <TouchableOpacity
              onPress={handleResendOtp}
              style={styles.resendButton}
              activeOpacity={0.7}
              disabled={isLoading}
            >
              <Text style={styles.resendText}>
                {isLoading ? 'Please wait...' : 'Resend OTP'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const createStyles = theme =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.surface,
    },

    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingBottom: 30,
    },

    content: {
      flex: 1,
      maxWidth: 520,
      alignSelf: 'center',
    },

    formContainer: {
      paddingHorizontal: 10,
      paddingTop: 25,
      paddingBottom: 20,
    },

    title: {
      color: theme.textPrimary,
      fontSize: 22,
      fontWeight: '600',
      marginBottom: 8,
    },

    subtitle: {
      color: theme.textSecondary || theme.textPrimary,
      fontSize: 14,
      lineHeight: 21,
      marginBottom: 24,
    },

    phoneText: {
      color: theme.textPrimary,
      fontWeight: '700',
    },

    otpRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 8,
      width: '100%',
    },

    otpBox: {
      flex: 1,
      minWidth: 0,
      height: 55,
      borderWidth: 1.5,
      borderColor: theme.border || theme.primary,
      borderRadius: 10,
      backgroundColor: theme.inputBackground,
      color: theme.textPrimary,
      fontSize: 20,
      fontWeight: '600',
      padding: 0,
    },

    otpBoxFilled: {
      borderColor: theme.primary,
    },

    otpBoxError: {
      borderColor: theme.error,
    },

    errorText: {
      color: theme.error,
      fontSize: 13,
      marginTop: 10,
      lineHeight: 19,
    },

    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginTop: 25,
    },

    checkboxButton: {
      marginRight: 10,
      marginTop: 2,
    },

    subText: {
      flex: 1,
      color: theme.textSecondary || theme.textPrimary,
      fontSize: 14,
      fontWeight: '500',
      lineHeight: 21,
    },

    linkText: {
      color: theme.primary,
      textDecorationLine: 'underline',
      fontSize: 14,
      fontWeight: 'bold',
    },

    buttonWrapper: {
      marginTop: 25,
    },

    resendButton: {
      marginTop: 20,
      alignItems: 'center',
      paddingVertical: 8,
    },

    resendText: {
      color: theme.primary,
      fontSize: 14,
      fontWeight: '500',
    },
  });

export default OtpVerificationScreen;

import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import Botton from './Components/Botton';
import Header from './Components/Header';
import CustomAlert from './Components/CustomAlert';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';

const OTP_LENGTH = 6;

const OtpVerificationScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const {
    type,
    email,
    phoneno,
    user: userType,
    otpNo,
  } = route.params || {};
  const [isAgreed, setIsAgreed] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [otpNumber, setOtpNumber] = useState(otpNo);
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''));
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const handleDigitChange = (text, index) => {
    const cleaned = text.replace(/[^0-9]/g, '');

    if (error) {
      setError('');
    }

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, OTP_LENGTH).split('');
      const nextDigits = Array(OTP_LENGTH).fill('');
      pasted.forEach((digit, idx) => {
        nextDigits[idx] = digit;
      });
      setOtpDigits(nextDigits);

      const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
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

  const handleKeyPress = ({ nativeEvent }, index) => {
    if (nativeEvent.key === 'Backspace' && !otpDigits[index] && index > 0) {
      const updated = [...otpDigits];
      updated[index - 1] = '';
      setOtpDigits(updated);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = () => {
    Keyboard.dismiss();
    const enteredOtp = otpDigits.join('');

    if (enteredOtp.length < OTP_LENGTH) {
      setError('Please enter all 6 digits of the OTP');
      return;
    }

    if (!otpNumber || enteredOtp !== String(otpNumber).trim()) {
      setError('Invalid OTP. Please try again.');
      return;
    }
    if (!isAgreed) {
     setShowAlert(true);
      return;
    }
    setError('');

    const normalizedUser = String(userType || '').toLowerCase();

    const userPayload = {
      type,
      email,
      phoneno,
    };

    if (normalizedUser === 'new') {
      navigation.replace('PersonalInfoScreen', userPayload);
    } else if (
      normalizedUser === 'registered' ||
      normalizedUser === 'existing'
    ) {
      navigation.replace('HomeScreen', userPayload);
    } else {
      setError('Unable to determine user account status.');
    }
  };

  const handleResendOtp = () => {
    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setError('');
    inputRefs.current[0]?.focus();

    const newOtpNumber = generateOtp();
    console.log('your otp is:', newOtpNumber);
    setOtpNumber(newOtpNumber);
  };

  const contactLabel = type === 'phone' ? phoneno : email;

  return (
    <View style={[styles.screen]}>
      <Header />
       <CustomAlert
        visible={showAlert}
        title="Agreement Required"
        message="Please agree to the Terms of Use and Privacy Notice and confirm you are at least 18 years of age to continue."
        iconName="checkbox-marked-circle-outline"
        buttonText="Got It"
        onClose={() => setShowAlert(false)}
/>
      <View style={styles.content}>
        <Text style={styles.title}>Verify your account</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to {contactLabel || 'your account'}
        </Text>

        <View style={styles.otpRow}>
          {otpDigits.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              style={[
                styles.otpBox,
                digit ? styles.otpBoxFilled : null,
                error ? styles.otpBoxError : null,
              ]}
              value={digit}
              onChangeText={(text) => handleDigitChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              textAlign="center"
              autoFocus={index === 0}
            />
          ))}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <View style={styles.checkboxRow}>
          <TouchableOpacity
            onPress={() => setIsAgreed(!isAgreed)}
            activeOpacity={0.7}
            style={styles.checkboxButton}>
            <MaterialDesignIcons
              name={isAgreed ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={22}
              color={theme.primary}
            />
          </TouchableOpacity>
          <Text style={styles.subText}>
            I have read and agree to the{' '}
            <Text style={styles.linkText}>Terms of Use</Text> and acknowledge the{' '}
            <Text style={styles.linkText}>Privacy Notice.</Text> I am at least 18
            years of age.
          </Text>
        </View>
        <View style={styles.buttonWrapper}>
          <Botton title="Verify & Continue" onPress={handleVerifyOtp} width="100%" />
        </View>

        <TouchableOpacity onPress={handleResendOtp} style={styles.resendButton}>
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      padding:20,
       backgroundColor: theme.background
    },
    content: {
      margin: 30,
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
      lineHeight: 20,
      marginBottom: 24,
    },
    otpRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 8,
    },
    otpBox: {
      flex: 1,
      height: 60,
      marginRight:20,
      borderWidth: 1.5,
      borderColor: theme.border || theme.primary,
      borderRadius: 10,
      backgroundColor: theme.inputBackground,
      color: theme.textPrimary,
      fontSize: 20,
      fontWeight: '600',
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
    },
    buttonWrapper: {
      marginTop: 24,
    },
    resendButton: {
      marginTop: 18,
      alignItems: 'center',
    },
    resendText: {
      color: theme.primary,
      fontSize: 14,
      fontWeight: '500',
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
      lineHeight: 20,
    },
    linkText: {
      color: theme.primary,
      textDecorationLine: 'underline',
      fontSize: 14,
      fontWeight: 'bold',
    },
  });

export default OtpVerificationScreen;
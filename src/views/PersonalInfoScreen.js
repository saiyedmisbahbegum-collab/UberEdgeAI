import React, { useMemo, useState, useRef } from 'react';
import {
  View,
  Keyboard,
  Platform,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import useUserViewModel from '../viewmodels/useUserViewModel';

import Input from './Components/Input';
import Botton from './Components/Botton';
import Header from './Components/Header';

// Format phone number for display
const formatPhoneForDisplay = phone => {
  if (!phone) return '';

  const cleanPhone = phone.trim();

  if (/^\+91\d{10}$/.test(cleanPhone)) {
    return `+91 ${cleanPhone.slice(3, 8)} ${cleanPhone.slice(8)}`;
  }

  return cleanPhone;
};

// Normalize phone number for validation and storage
const normalizePhone = phone => {
  return phone.replace(/[\s-]/g, '');
};

// Split Google's display name when firstName/lastName aren't supplied
const getGoogleNames = params => {
  const fullName = (params?.displayName || '').trim();

  const parts = fullName.split(/\s+/).filter(Boolean);

  return {
    firstName: params?.firstName || parts[0] || '',
    lastName: params?.lastName || parts.slice(1).join(' ') || '',
  };
};

const PersonalInfoScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // User ViewModel
  const {
    saveUserProfile,
    loading,
  } = useUserViewModel();

  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const [isSaving, setIsSaving] = useState(false);

  // Parameters received from previous screen
  const params = route?.params || {};

  const passedEmail = params.email || '';
  const passedPhone = params.phoneno || '';

  const googleNames = getGoogleNames(params);

  // Lock only verified information
  const isEmailLocked =
    Boolean(passedEmail) && params.emailVerified === true;

  const isPhoneLocked =
    Boolean(passedPhone) && params.phoneVerified === true;

  const [inputs, setInputs] = useState({
    firstName: googleNames.firstName,
    lastName: googleNames.lastName,
    email: passedEmail,
    phoneno: formatPhoneForDisplay(passedPhone),
  });

  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(?:\+91)?\d{10}$/;

  // Handle input changes
  const handleOnchange = (text, input) => {
    setInputs(prev => ({
      ...prev,
      [input]: text,
    }));

    setErrors(prev => ({
      ...prev,
      [input]: null,
    }));
  };

  // Handle individual input errors
  const handleError = (error, input) => {
    setErrors(prev => ({
      ...prev,
      [input]: error,
    }));
  };


  const validate = () => {
    Keyboard.dismiss();

    const newErrors = {};

    const firstName = inputs.firstName.trim();
    const lastName = inputs.lastName.trim();
    const email = inputs.email.trim().toLowerCase();
    const phone = normalizePhone(inputs.phoneno.trim());

    // First name
    if (!firstName) {
      newErrors.firstName = 'Please enter your first name';
    } else if (!/^[\p{L}]+(?:[ '\-][\p{L}]+)*$/u.test(firstName)) {
      newErrors.firstName = 'Please enter a valid first name';
    }

    // Last name
    if (!lastName) {
      newErrors.lastName = 'Please enter your last name';
    } else if (!/^[\p{L}]+(?:[ '\-][\p{L}]+)*$/u.test(lastName)) {
      newErrors.lastName = 'Please enter a valid last name';
    }

    // Email
    if (!email) {
      newErrors.email = 'Please enter your email address';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone number
    if (!phone) {
      newErrors.phoneno = 'Please enter your phone number';
    } else if (!phoneRegex.test(phone)) {
      newErrors.phoneno = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);

    // Return false if validation fails
    if (Object.keys(newErrors).length > 0) {
      return false;
    }

    return true;
  };

  const handleContinue = async () => {
    // First validate the form
    if (!validate() || isSaving) {
      return;
    }

    try {
      setIsSaving(true);
      Keyboard.dismiss();

      const firstName = inputs.firstName.trim();
      const lastName = inputs.lastName.trim();
      const email = inputs.email.trim().toLowerCase();
      const phone = normalizePhone(inputs.phoneno.trim());

      // Prepare user data for Firestore
      const userData = {
        firstName,
        lastName,
        email,
        phoneNo: phone,

        role: params.role || 'driver',

        authProvider: params.authProvider || 'phone',

        emailVerified: params.emailVerified === true,
        phoneVerified: params.phoneVerified === true,

        emailVerifiedBy: params.emailVerifiedBy || '',
        phoneVerifiedBy: params.phoneVerifiedBy || '',
      };

      // Save user profile to Firebase
      await saveUserProfile(userData);

      // Navigate only after successful Firebase save
      navigation.replace('LocationSelectionScreen', {
        ...params,
        firstName,
        lastName,
        email,
        phoneno: phone,
      });

    } catch (error) {
      console.error('Personal info save error:', error);

      Alert.alert(
        'Registration Failed',
        error?.message ||
          'Unable to save your information. Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  };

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
        <Header />

        <View style={styles.formContainer}>

          {/* First Name */}
          <Input
            iconName="account-outline"
            label="First Name"
            placeholder="Enter your first name"
            value={inputs.firstName}
            error={errors.firstName}
            onFocus={() => handleError(null, 'firstName')}
            onChangeText={text => handleOnchange(text, 'firstName')}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => lastNameRef.current?.focus()}
          />

          {/* Last Name */}
          <Input
            ref={lastNameRef}
            iconName="account-outline"
            label="Last Name"
            placeholder="Enter your last name"
            value={inputs.lastName}
            error={errors.lastName}
            onFocus={() => handleError(null, 'lastName')}
            onChangeText={text => handleOnchange(text, 'lastName')}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => {
              if (!isEmailLocked) {
                emailRef.current?.focus();
              } else if (!isPhoneLocked) {
                phoneRef.current?.focus();
              } else {
                handleContinue();
              }
            }}
          />

          {/* Email */}
          <Input
            ref={emailRef}
            iconName={
              isEmailLocked
                ? 'check-circle-outline'
                : 'email-outline'
            }
            label="Email"
            placeholder="Enter your email address"
            value={inputs.email}
            error={errors.email}
            editable={!isEmailLocked}
            onFocus={() => handleError(null, 'email')}
            onChangeText={text => handleOnchange(text, 'email')}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType={isPhoneLocked ? 'done' : 'next'}
            blurOnSubmit={false}
            onSubmitEditing={() => {
              if (!isPhoneLocked) {
                phoneRef.current?.focus();
              } else {
                handleContinue();
              }
            }}
          />

          {/* Phone Number */}
          <Input
            ref={phoneRef}
            iconName={
              isPhoneLocked
                ? 'check-circle-outline'
                : 'phone-outline'
            }
            label="Phone Number"
            placeholder="Enter your 10-digit phone number"
            value={inputs.phoneno}
            error={errors.phoneno}
            editable={!isPhoneLocked}
            onFocus={() => handleError(null, 'phoneno')}
            onChangeText={text => handleOnchange(text, 'phoneno')}
            keyboardType="phone-pad"
            maxLength={15}
            returnKeyType="done"
            onSubmitEditing={handleContinue}
          />

          {/* Continue */}
          <Botton
            title={isSaving || loading ? 'Saving...' : 'Continue'}
            onPress={handleContinue}
            width="100%"
          />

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
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 30,
    },

    formContainer: {
      width: '100%',
      maxWidth: 600,
      alignSelf: 'center',
      marginTop: 20,
      gap: 16,
    },
  });

export default PersonalInfoScreen;

import React, { useMemo, useState, useRef } from 'react';
import {
  View,
  Keyboard,
  Platform,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import Input from './Components/Input';
import Botton from './Components/Botton';
import Header from './Components/Header';

const PersonalInfoScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Input references for keyboard navigation
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  // Pre-fill verified email or phone
  const passedEmail = route?.params?.email || '';
  const passedPhone = route?.params?.phoneno || '';

  const isEmailLocked = Boolean(passedEmail);
  const isPhoneLocked = Boolean(passedPhone);

  const [inputs, setInputs] = useState({
    firstName: '',
    lastName: '',
    email: passedEmail,
    phoneno: passedPhone,
  });

  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;

  const handleOnchange = (text, input) => {
    setInputs(prevState => ({
      ...prevState,
      [input]: text,
    }));

    if (errors[input]) {
      handleError(null, input);
    }
  };

  const handleError = (error, input) => {
    setErrors(prevState => ({
      ...prevState,
      [input]: error,
    }));
  };

  const validate = () => {
    Keyboard.dismiss();

    let isValid = true;

    // Clear previous errors
    setErrors({});

    if (!inputs.firstName.trim()) {
      handleError('Please enter your first name', 'firstName');
      isValid = false;
    }

    if (!inputs.lastName.trim()) {
      handleError('Please enter your last name', 'lastName');
      isValid = false;
    }

    if (!inputs.email.trim()) {
      handleError('Please enter your email address', 'email');
      isValid = false;
    } else if (!emailRegex.test(inputs.email.trim())) {
      handleError('Please enter a valid email address', 'email');
      isValid = false;
    }

    if (!inputs.phoneno.trim()) {
      handleError('Please enter your phone number', 'phoneno');
      isValid = false;
    } else if (!phoneRegex.test(inputs.phoneno.trim())) {
      handleError('Please enter a valid 10-digit phone number', 'phoneno');
      isValid = false;
    }

    if (isValid) {
      navigation.replace('LocationSelectionScreen', {
        firstName: inputs.firstName.trim(),
        lastName: inputs.lastName.trim(),
        email: inputs.email.trim().toLowerCase(),
        phoneno: inputs.phoneno.trim(),
      });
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
            autoCapitalize="words"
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
            autoCapitalize="words"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => {
              if (!isEmailLocked) {
                emailRef.current?.focus();
              } else if (!isPhoneLocked) {
                phoneRef.current?.focus();
              } else {
                Keyboard.dismiss();
                validate();
              }
            }}
          />

          {/* Email */}
          <Input
            ref={emailRef}
            iconName={isEmailLocked ? 'check-circle-outline' : 'email-outline'}
            label="Email"
            placeholder="Enter your email address"
            value={inputs.email}
            error={errors.email}
            editable={!isEmailLocked}
            onFocus={() => handleError(null, 'email')}
            onChangeText={text => handleOnchange(text, 'email')}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType={isPhoneLocked ?"next" :"done"}
            blurOnSubmit={false}
            onSubmitEditing={() => {
              if (!isPhoneLocked) {
                phoneRef.current?.focus();
              } else {
                Keyboard.dismiss();
                validate();
              }
            }}
          />

          {/* Phone Number */}
          <Input
            ref={phoneRef}
            iconName={isPhoneLocked ? 'check-circle-outline' : 'phone-outline'}
            label="Phone Number"
            placeholder="Enter your 10-digit phone number"
            value={inputs.phoneno}
            error={errors.phoneno}
            editable={!isPhoneLocked}
            onFocus={() => handleError(null, 'phoneno')}
            onChangeText={text => handleOnchange(text, 'phoneno')}
            keyboardType="phone-pad"
            maxLength={13}
            returnKeyType="done"
            onSubmitEditing={validate}
          />

          <Botton
            title="Continue"
            onPress={validate}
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
      backgroundColor: theme.background,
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
      marginTop: 25,
      gap: 16,
    },
  });

export default PersonalInfoScreen;

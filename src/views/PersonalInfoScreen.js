import React, { useMemo, useState, useRef } from 'react';
import {
  View,
  Keyboard,
  Platform,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import { useAppTheme } from '../theme/useAppTheme';
import useUserViewModel from '../viewmodels/useUserViewModel';
import Input from './Components/Input';
import Botton from './Components/Botton';
import Header from './Components/Header';
import CustomAlert from './Components/CustomAlert';
import { usePersistentStorageViewModel } from '../viewmodels/usePersistentStorageViewModel';

const formatPhoneForDisplay = phone => {
  if (!phone) return '';
  const cleanPhone = phone.trim();
  if (/^\+91\d{10}$/.test(cleanPhone)) {
    return `+91 ${cleanPhone.slice(3, 8)} ${cleanPhone.slice(8)}`;
  }
  return cleanPhone;
};

const normalizePhone = phone => {
  const cleaned = phone.replace(/[\s-]/g, '');
  return cleaned.startsWith('+91') ? cleaned : `+91${cleaned}`;
};

const getGoogleNames = params => {
  const fullName = (params?.displayName || '').trim();
  const parts = fullName.split(/\s+/).filter(Boolean);
  return {
    firstName: params?.firstName || parts[0] || '',
    lastName: params?.lastName || parts.slice(1).join(' ') || '',
  };
};

const PersonalInfoScreen = ({ navigation, route }) => {
  const { handleUserCreated } = usePersistentStorageViewModel(navigation);
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { saveUserProfile, loading } = useUserViewModel();

  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const [isSaving, setIsSaving] = useState(false);

  // State matching CustomAlert's exact props
  const [alertConfig, setAlertConfig] = useState({
    visible: false,
    title: '',
    message: '',
    iconName: 'alert-circle-outline',
    onClose: () => {},
  });

  const showAlert = ({
    title,
    message,
    iconName = 'alert-circle-outline',
    onClose,
  }) => {
    setAlertConfig({
      visible: true,
      title,
      message,
      iconName,
      onClose: () => {
        setAlertConfig(prev => ({ ...prev, visible: false }));
        if (onClose) onClose();
      },
    });
  };

  const params = route?.params || {};
  const uid = params.uid || auth().currentUser?.uid;
  const passedEmail = params.email || '';
  const passedPhone = params.phoneno || '';
  const googleNames = getGoogleNames(params);

  const isEmailLocked = Boolean(passedEmail) && params.emailVerified === true;
  const isPhoneLocked = Boolean(passedPhone) && params.phoneVerified === true;

  const [inputs, setInputs] = useState({
    firstName: googleNames.firstName,
    lastName: googleNames.lastName,
    email: passedEmail,
    phoneno: formatPhoneForDisplay(passedPhone),
  });

  const [errors, setErrors] = useState({});

  const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Phone must NOT start with 6-9 (allows 0-5)
  const phoneRegex = /^(?:\+91)?[0-5]\d{9}$/;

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
    const rawPhone = inputs.phoneno.replace(/[\s-]/g, '');

    if (!firstName) {
      newErrors.firstName = 'Please enter your first name';
    } else if (!nameRegex.test(firstName)) {
      newErrors.firstName = 'Please enter a valid first name';
    }

    if (!lastName) {
      newErrors.lastName = 'Please enter your last name';
    } else if (!nameRegex.test(lastName)) {
      newErrors.lastName = 'Please enter a valid last name';
    }

    if (!email) {
      newErrors.email = 'Please enter your email address';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!rawPhone) {
      newErrors.phoneno = 'Please enter your phone number';
    } else if (!phoneRegex.test(rawPhone)) {
      newErrors.phoneno = 'Enter a valid 10-digit number (cannot start with 6-9)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = async () => {
    if (!validate() || isSaving || loading) {
      return;
    }

    try {
      if (!uid) {
        throw new Error('User session expired. Please log in again.');
      }

      setIsSaving(true);
      Keyboard.dismiss();

      const firstName = inputs.firstName.trim();
      const lastName = inputs.lastName.trim();
      const email = inputs.email.trim().toLowerCase();
      const phone = normalizePhone(inputs.phoneno.trim());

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

      await saveUserProfile(userData);
      const userSession = await handleUserCreated(uid);

      if (userSession?.uid === uid && userSession?.userCreated === true) {
        navigation.replace('LocationSelectionScreen');
      } else {
        throw new Error('Could not verify your session. Please try again.');
      }
    } catch (error) {
      console.error('Personal info save error:', error);
      showAlert({
        title: 'Registration Failed',
        message: error?.message || 'Unable to save your information. Please try again.',
        iconName: 'alert-circle-outline',
      });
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
            iconName={isPhoneLocked ? 'check-circle-outline' : 'phone-outline'}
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

          <Botton
            title={isSaving || loading ? 'Saving...' : 'Continue'}
            onPress={handleContinue}
            disabled={isSaving || loading}
            width="100%"
          />
        </View>
      </ScrollView>

      <CustomAlert
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        iconName={alertConfig.iconName}
        onClose={alertConfig.onClose}
      />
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
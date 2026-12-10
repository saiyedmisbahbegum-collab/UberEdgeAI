import React, { useMemo } from 'react';
import {
  View,
  Dimensions,
  Keyboard,
  Text,
  Platform,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../theme/useAppTheme';
import Input from './Components/Input';
import Botton from './Components/Botton';
import Header from './Components/Header';

const { width, height } = Dimensions.get('window');


const PersonalInfoScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Pre-fill email or phoneno if passed from previous registration screens
  const passedEmail = route?.params?.email || '';
  const passedPhone = route?.params?.phoneno || '';

  // Lock whichever field was already verified
  const isEmailLocked = Boolean(passedEmail);
  const isPhoneLocked = Boolean(passedPhone);

  const [inputs, setInputs] = React.useState({
    firstName: '',
    lastName: '',
    email: passedEmail,
    phoneno: passedPhone,
  });
  const [errors, setErrors] = React.useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;

  const handleOnchange = (text, input) => {
    setInputs((prevState) => ({ ...prevState, [input]: text }));
    if (errors[input]) {
      handleError(null, input);
    }
  };

  const handleError = (error, input) => {
    setErrors((prevState) => ({ ...prevState, [input]: error }));
  };

  const validate = () => {
    Keyboard.dismiss();
    let isValid = true;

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
    <View
      style={{ flex: 1, backgroundColor: theme.background, width,padding:20 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 30 }}
        keyboardShouldPersistTaps="handled">
        <Header />

        <View style={styles.formContainer}>
          <Input
            iconName="account-outline"
            label="First Name"
            placeholder="Enter your first name"
            value={inputs.firstName}
            error={errors.firstName}
            onFocus={() => handleError(null, 'firstName')}
            onChangeText={(text) => handleOnchange(text, 'firstName')}
            autoCapitalize="words"
          />

          <Input
            iconName="account-outline"
            label="Last Name"
            placeholder="Enter your last name"
            value={inputs.lastName}
            error={errors.lastName}
            onFocus={() => handleError(null, 'lastName')}
            onChangeText={(text) => handleOnchange(text, 'lastName')}
            autoCapitalize="words"
          />

          <Input
            iconName={isEmailLocked ? 'check-circle-outline' : 'email-outline'}
            label="Email"
            placeholder="Enter your email address"
            value={inputs.email}
            error={errors.email}
            editable={!isEmailLocked}
            onFocus={() => handleError(null, 'email')}
            onChangeText={(text) => handleOnchange(text, 'email')}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Input
            iconName={isPhoneLocked ? 'check-circle-outline' : 'phone-outline'}
            label="Phone Number"
            placeholder="Enter your 10-digit phone number"
            value={inputs.phoneno}
            error={errors.phoneno}
            editable={!isPhoneLocked}
            onFocus={() => handleError(null, 'phoneno')}
            onChangeText={(text) => handleOnchange(text, 'phoneno')}
            keyboardType="phone-pad"
            maxLength={13}
          />

          <Botton title="Continue" onPress={validate} width={'100%'} />
        </View>
      </ScrollView>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'center',
      margin: 20,
    },
    text: {
      color: theme.textPrimary,
      fontSize: 15,
      marginTop: 5,
      lineHeight: 24,
      textAlign: 'center',
    },
    BottomText: {
      color: theme.textPrimary,
      fontSize: 15,
      lineHeight: 22,
      textAlign: 'center',
    },
    orIndicator: {
      height: 2,
      width: 100,
      marginTop: 18,
      marginLeft: 15,
      marginRight: 15,
      backgroundColor: theme.primary,
      marginHorizontal: 3,
      borderRadius: 4,
    },
    Ragistrationbutton: {
      height: 55,
      width: '100%',
      backgroundColor: theme.inputBackground,
      borderRadius: 50,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 15,
    },
    icon: {
      marginRight: 10,
    },
  });

export default PersonalInfoScreen;


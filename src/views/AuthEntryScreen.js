import React, { useMemo, useState } from 'react';
import {View, Keyboard, Text, Platform, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions,} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../theme/useAppTheme';
import useAuthViewModel from '../viewmodels/useAuthViewModel';
import useGoogleAuthViewModel from '../viewmodels/useGoogleAuthViewModel';
import useUserViewModel from '../viewmodels/useUserViewModel';
import useDriverViewModel from '../viewmodels/useDriverViewModel';
import { usePersistentStorageViewModel } from '../viewmodels/usePersistentStorageViewModel';
import Input from './Components/Input';
import Botton from './Components/Botton';
import Header from './Components/Header';
import { SafeAreaProvider } from 'react-native-safe-area-context';


const COUNTRY_CODES = [
  { label: '+91 (IN)', value: '+91' },
  { label: '+1 (US)', value: '+1' },
  { label: '+44 (UK)', value: '+44' },
  { label: '+971 (UAE)', value: '+971' },
  { label: '+61 (AU)', value: '+61' },
  { label: '+65 (SG)', value: '+65' },
];

// Expected national phone number lengths
const PHONE_LENGTHS = {
  '+91': 10,
  '+1': 10,
  '+44': 10,
  '+971': 9,
  '+61': 9,
  '+65': 8,
};

const AuthEntryScreen = ({ navigation }) => {

  console.log("in auth screen");
  const { theme } = useAppTheme();
  const { width } = useWindowDimensions();

  const styles = useMemo(() => createStyles(theme), [theme]);

  const {sendPhoneOTP, loading, error: authError, } = useAuthViewModel();
  const { handleGoogleSignIn, loading: googleLoading, error: googleError,} = useGoogleAuthViewModel();

  const [countryCode, setCountryCode] = useState('+91');
  const [inputs, setInputs] = useState({ phone: '' });
  const [errors, setErrors] = useState({});

  const isIOS = Platform.OS === 'ios';

  // Responsive content width
  const contentWidth = Math.min(width - 40, 520);
  
  const { userCheckExists } = useUserViewModel();
  const { driverCheckExists } = useDriverViewModel(); 
  const { handleUserCreated, handleLoginSuccess, getSession,} = usePersistentStorageViewModel();


  const handleOnchange = (text, input) => {
    const maxDigits = PHONE_LENGTHS[countryCode];

    const digitsOnly = text
      .replace(/[^0-9]/g, '')
      .slice(0, maxDigits);

    setInputs(prevState => ({
      ...prevState,
      [input]: digitsOnly,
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

  const handleCountryChange = item => {
    setCountryCode(item.value);

    // Trim existing input if the new country has fewer digits
    const maxDigits = PHONE_LENGTHS[item.value];

    setInputs(prevState => ({
      ...prevState,
      phone: prevState.phone.slice(0, maxDigits),
    }));

    handleError(null, 'phone');
  };

  // Validate phone number and request Firebase OTP
  const validate = async () => {
    console.log("in validation of authscreen");
  
    if (loading) return;

    Keyboard.dismiss();

    const trimmedPhone = inputs.phone.trim();
    const expectedLength = PHONE_LENGTHS[countryCode];

    if (!trimmedPhone) {
      handleError('Please enter your phone number', 'phone');
      return;
    }

    if (trimmedPhone.length !== expectedLength) {
      handleError(
        `Please enter a valid ${expectedLength}-digit phone number`,
        'phone'
      );
      return;
    }
    

    handleError(null, 'phone');

    // Firebase expects the phone number in E.164 format
    const fullPhoneNumber = `${countryCode}${trimmedPhone}`;

    // Request real OTP from Firebase
    const success = await sendPhoneOTP(fullPhoneNumber);

    if (!success) {
      return;
    }

    // Move to OTP screen only after Firebase succeeds
    navigation.replace('OtpVerificationScreen', {
      phoneno: fullPhoneNumber,
    });
  };
const onGooglePress = async () => {
  if (googleLoading) return;

  const result = await handleGoogleSignIn();

  if (result?.success) {
    const uid = result.user.uid;

    const navParams = {
      uid,
      email: result.user.email,
      firstName: result.user.displayName,
      isNewUser: result.isNewUser,
      emailVerified: result.user.emailVerified,
      authProvider: 'google',
    };

    if (result.isNewUser) {
      navigation.replace('PersonalInfoScreen', navParams);
      return;
    }

    const session = await getSession();
    if (uid === session.uid && session.userCreated) {
      if (session.driverCreated) {
        navigation.replace('HomeScreen', navParams);
      } else {
        navigation.replace('LocationSelectionScreen', navParams);
      }
      return;
    }
  const userCheck = await userCheckExists(uid);

    if (userCheck?.exists) {
      const driverCheck = await driverCheckExists(uid);

      if (driverCheck?.exists) {
        const driverSession = await handleLoginSuccess(uid, true);
        if (driverSession?.driverCreated) {
          navigation.replace('HomeScreen', navParams);
        }
      } else {
         const userSession = await handleUserCreated(uid);
        if (userSession?.userCreated) {
          navigation.replace('LocationSelectionScreen', navParams);
        }
      }
    } else {
      navigation.replace('PersonalInfoScreen', navParams);
    }
  } else if (result && !result.cancelled) {
    console.log('Google Sign-In Failed:', result.error);
  }
};
  const onApplePress = () => {};

  return (
    <SafeAreaProvider style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.content, { width: contentWidth }]}>
          <View  style={{marginTop:15}}>
            <Header />
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.labelText}>
              What's your Phone number?
            </Text>

            <View style={styles.phoneRow}>
              <Dropdown
                style={styles.dropdown}
                containerStyle={styles.dropdownContainer}
                selectedTextStyle={styles.selectedTextStyle}
                itemTextStyle={styles.itemTextStyle}
                activeColor={theme.inputBackground}
                data={COUNTRY_CODES}
                maxHeight={200}
                labelField="label"
                valueField="value"
                value={countryCode}
                onChange={handleCountryChange}
                renderRightIcon={() => (
                  <MaterialDesignIcons
                    name="chevron-down"
                    size={20}
                    color={theme.textPrimary}
                  />
                )}
              />

              <View style={styles.phoneInput}>
                <Input
                  style={{ flex: 1, color: theme.textPrimary }}
                  iconName="phone"
                  placeholder="Enter phone number"
                  value={inputs.phone}
                  //returnKeyType="done"
                  error={errors.phone || authError}
                  onFocus={() => handleError(null, 'phone')}
                  onChangeText={text =>
                    handleOnchange(text, 'phone')
                  }
                  keyboardType="phone-pad"
                  maxLength={PHONE_LENGTHS[countryCode]}
                />
              </View>
            </View>

            <Botton
              title={loading ? 'Sending OTP...' : 'Continue'}
              onPress={validate}
              width="100%"
            />

            <View style={styles.container}>
              <View style={styles.orIndicator} />
              <Text style={styles.text}>or</Text>
              <View style={styles.orIndicator} />
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              disabled={!isIOS && googleLoading}
              style={styles.registrationButton}
              onPress={isIOS ? onApplePress : onGooglePress}
            >
              <MaterialDesignIcons
                name={isIOS ? 'apple' : 'google'}
                size={22}
                color={theme.textPrimary}
                style={styles.icon}
              />

              <Text style={styles.text}>
                {isIOS
                  ? 'Continue with Apple'
                  : googleLoading
                    ? 'Signing in...' : 'Continue with Google'}
              </Text>
            </TouchableOpacity>
            {googleError && (
              <Text style={{ color: theme.error, fontSize: 12, textAlign: 'center', marginTop: 8 }}>
                {googleError}
              </Text>
            )}

            <View style={styles.container}>
              <View style={styles.orIndicator} />
              <Text style={styles.text}>or</Text>
              <View style={styles.orIndicator} />
            </View>

            <View style={styles.findAccount}>
              <MaterialDesignIcons
                name="magnify"
                size={22}
                color={theme.textPrimary}
                style={styles.icon}
              />

              <Text style={styles.text}>
                Find My account
              </Text>
            </View>

            <View style={styles.bottomContainer}>
              <Text style={styles.bottomText}>
                You consent to receive a verification code by SMS.
              </Text>

              <Text style={styles.bottomText}>
                Messages and data rates may apply.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaProvider>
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
      paddingBottom: 25,
    },

    content: {
      flex: 1,
      maxWidth: 520,
      alignSelf: 'center',
    },

    formContainer: {
      paddingHorizontal: 10,
      paddingTop: 20,
      paddingBottom: 20,
    },

    labelText: {
      color: theme.textPrimary,
      fontSize: 17,
      marginBottom: 10,
      marginLeft: 5,
      alignSelf: 'flex-start',
    },

    phoneRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginVertical: 12,
    },

    dropdown: {
      width: '29%',
      height: 55,
      backgroundColor: theme.inputBackground,
      borderRadius: 50,
      borderWidth: 1,
      borderColor: theme.border || theme.primary,
      paddingHorizontal: 10,
    },

    dropdownContainer: {
      backgroundColor: theme.background,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.border || theme.primary,
    },

    selectedTextStyle: {
      color: theme.textPrimary,
      fontSize: 13,
      fontWeight: '600',
    },

    itemTextStyle: {
      color: theme.textPrimary,
      fontSize: 14,
    },

    phoneInput: {
      flex: 1,
      minWidth: 0,
    },

    container: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 18,
    },

    text: {
      color: theme.textPrimary,
      fontSize: 15,
      lineHeight: 24,
      textAlign: 'center',
    },

    bottomText: {
      color: theme.textPrimary,
      fontSize: 13,
      lineHeight: 21,
      textAlign: 'center',
    },

    bottomContainer: {
      alignItems: 'center',
      marginTop: 10,
    },

    orIndicator: {
      height: 2,
      flex: 1,
      marginHorizontal: 15,
      backgroundColor: theme.primary,
      borderRadius: 4,
    },

    registrationButton: {
      minHeight: 55,
      width: '100%',
      backgroundColor: theme.inputBackground,
      borderRadius: 50,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 5,
    },

    findAccount: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },

    icon: {
      marginRight: 10,
    },
  });

export default AuthEntryScreen;

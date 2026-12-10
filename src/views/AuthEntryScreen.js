import React, { useMemo, useState } from 'react';
import {
  View,
  Dimensions,
  Keyboard,
  Text,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Dropdown } from 'react-native-element-dropdown';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../theme/useAppTheme';
import Input from './Components/Input';
import Botton from './Components/Botton';
import Header from './Components/Header';

const { width, height } = Dimensions.get('window');

const COUNTRY_CODES = [
  { label: '+91 (IN)', value: '+91' },
  { label: '+1 (US)', value: '+1' },
  { label: '+44 (UK)', value: '+44' },
  { label: '+971 (UAE)', value: '+971' },
  { label: '+61 (AU)', value: '+61' },
  { label: '+65 (SG)', value: '+65' },
];

const AuthEntryScreen  = ({ navigation }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [countryCode, setCountryCode] = useState('+91');
  const [inputs, setInputs] = useState({ phone: '' });
  const [errors, setErrors] = useState({});

  const isIOS = Platform.OS === 'ios';
  const indianPhoneRegex = /^[6-9]\d{9}$/;
  const generalTenDigitRegex = /^\d{10}$/;

  const handleOnchange = (text, input) => {
    const digitsOnly = text.replace(/[^0-9]/g, '').slice(0, 10);
    setInputs((prevState) => ({ ...prevState, [input]: digitsOnly }));
    if (errors[input]) {
      handleError(null, input);
    }
  };

  const handleError = (error, input) => {
    setErrors((prevState) => ({ ...prevState, [input]: error }));
  };

  const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const validate = () => {
    Keyboard.dismiss();
    const trimmedPhone = inputs.phone.trim();

    if (!trimmedPhone) {
      handleError('Please enter your phone number', 'phone');
      return;
    }

    const isValidPhone =
      countryCode === '+91'
        ? indianPhoneRegex.test(trimmedPhone)
        : generalTenDigitRegex.test(trimmedPhone);

    if (!isValidPhone) {
      handleError('Please enter a valid 10-digit phone number', 'phone');
      return;
    }

    const otp = generateOtp();
    const userType = 'New';
    const fullPhoneNumber = `${countryCode}${trimmedPhone}`;

    console.log('your otp is:', otp);
    handleError(null, 'phone');

    navigation.replace('OtpVerificationScreen', {
      type: 'phone',
      countryCode,
      phoneno: fullPhoneNumber,
      user: userType,
      otpNo: otp,
    });
  };

  const onGooglePress = () => {};
  const onApplePress = () => {};

  return (
    <View style={{ flex: 1, backgroundColor: theme.background, height, width }}>
      <View>
        <Header />
        <View style={{ margin: 30, alignContent: 'center' }}>
          <Text style={styles.labelText}>What's your Phone number?</Text>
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
              onChange={(item) => {
                setCountryCode(item.value);
              }}
              renderRightIcon={() => (
                <MaterialDesignIcons
                  name="chevron-down"
                  size={20}
                  color={theme.textPrimary}
                />
              )}
            />
             <Input
                style={{width:'70%',color:theme.textPrimary}}
                iconName="phone"
                placeholder="Enter 10-digit phone number"
                value={inputs.phone}
                error={errors.phone}
                onFocus={() => handleError(null, 'phone')}
                onChangeText={(text) => handleOnchange(text, 'phone')}
                keyboardType="phone-pad"
                maxLength={10}
              />
          </View>

          <Botton title="Continue" onPress={validate} width={'100%'} />
          <View style={styles.container}>
            <View style={styles.orIndicator} />
            <Text style={styles.text}>or</Text>
            <View style={styles.orIndicator} />
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.Ragistrationbutton}
            onPress={isIOS ? onApplePress : onGooglePress}>
            <MaterialDesignIcons
              name={isIOS ? 'apple' : 'google'}
              size={22}
              color={theme.textPrimary}
              style={styles.icon}
            />
            <Text style={styles.text}>
              {isIOS ? 'Continue with Apple' : 'Continue with Google'}
            </Text>
          </TouchableOpacity>

          <View style={styles.container}>
            <View style={styles.orIndicator} />
            <Text style={styles.text}>or</Text>
            <View style={styles.orIndicator} />
          </View>

          <View style={styles.container}>
            <MaterialDesignIcons
              name="magnify"
              size={22}
              color={theme.textPrimary}
              style={styles.icon}
            />
            <Text style={styles.text}>Find My account</Text>
          </View>

          <View style={{ alignItems: 'flex-start',marginTop:10 }}>
            <Text style={styles.BottomText}>You consent to receive a verification code by text or WhatsApp.</Text>
            <Text style={styles.BottomText}>Messages and data rates may apply</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    labelText: {
      color: theme.textPrimary,
      fontSize: 17,
      marginBottom: 10,
      marginLeft:5,
      alignSelf:'flex-start',
    },
    phoneRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    dropdown: {
      width: '20%',
      height:60,
      marginBottom:15,
      marginTop:15,  
      backgroundColor: theme.inputBackground,
      borderRadius: 50,
      borderWidth: 1,
      borderColor: theme.border || theme.primary,
      paddingHorizontal:25
     },
    dropdownContainer: {
      backgroundColor: theme.background,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.border || theme.primary,
    },
    selectedTextStyle: {
      color: theme.textPrimary,
      fontSize: 14,
      fontWeight: '600',
    },
    itemTextStyle: {
      color: theme.textPrimary,
      fontSize: 14,
    },
    inputWrapper: {
      flex: 1,
    },
    container: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      margin: 20,
    },
    text: {
      color: theme.textPrimary,
      fontSize: 15,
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

export default AuthEntryScreen ;
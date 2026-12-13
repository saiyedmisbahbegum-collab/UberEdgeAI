import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import Input from './Components/Input';
import Botton from './Components/Botton';

const RegisterDriveingLincenseScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseError, setLicenseError] = useState(null);
  const [date, setDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const formatDate = (rawDate) => {
    if (!rawDate) return '';
    const day = String(rawDate.getDate()).padStart(2, '0');
    const month = String(rawDate.getMonth() + 1).padStart(2, '0');
    const year = rawDate.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const onDateChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (event.type === 'set' && selectedDate) {
      setDate(selectedDate);
    }
  };

  // Helper to verify driver is at least 18 years old
  const isAtLeast18 = (dob) => {
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      return age - 1 >= 18;
    }
    return age >= 18;
  };

  const validate = () => {
    Keyboard.dismiss();

    const cleanLicense = licenseNumber.trim().toUpperCase();
    // Standard Indian Driving License format (e.g., GJ0520200012345 or GJ-05-20200012345)
    const indianDLRegex = /^[A-Z]{2}[0-9]{2}[0-9]{4}[0-9]{7}$/;

    if (!cleanLicense) {
      setLicenseError('Please enter your driving license number');
      return;
    }
    if (!indianDLRegex.test(cleanLicense.replace(/[\s-]/g, ''))) {
      setLicenseError('Enter a valid 15-character Indian DL number (e.g. GJ0520200012345)');
      return;
    }
    setLicenseError(null);

    if (!date) {
      Alert.alert('Required', 'Please select your date of birth');
      return;
    }
    if (!isAtLeast18(date)) {
      Alert.alert('Age Requirement', 'You must be at least 18 years old to register');
      return;
    }

    // Navigate to your next screen with collected data
    navigation.navigate('DocumentUploadScreen', {
      ...route?.params,
      licenseNumber: cleanLicense,
      dob: formatDate(date),
    });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Header />

      <View style={styles.content}>
        <Text style={styles.title}>
          Enter your Licence number and date of birth
        </Text>

        {/* Driving License Number Input */}
        <View style={styles.fieldGroup}>
          <Input
            label="Driving Licence Number"
            placeholder="e.g. GJ0520200012345"
            value={licenseNumber}
            autoCapitalize="characters"
            maxLength={16}
            error={licenseError}
            onChangeText={(text) => {
              setLicenseNumber(text);
              if (licenseError) setLicenseError(null);
            }}
          />
        </View>

        {/* Date of Birth Picker */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Date of birth</Text>
          <TouchableOpacity
            style={styles.dateButton}
            activeOpacity={0.8}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={date ? styles.selectedTextStyle : styles.placeholderStyle}>
              {date ? formatDate(date) : 'Select Date (DD/MM/YYYY)'}
            </Text>
            <MaterialDesignIcons
              name="calendar"
              size={20}
              color={theme.textPrimary}
            />
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date || new Date(2000, 0, 1)}
              mode="date"
              display="default"
              maximumDate={new Date()}
              onChange={onDateChange}
            />
          )}
        </View>

        <TouchableOpacity
          style={styles.uploadLink}
          onPress={() => navigation.navigate('UploadLicenseDocScreen', route?.params)}
        >
          <Text style={styles.uploadLinkText}>Upload document Instead?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Botton title={'Submit'} onPress={validate} />
      </View>
    </SafeAreaView>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      padding: 20,
      backgroundColor: theme.surface,
    },
    content: {
      flex: 1,
      marginTop: 15,
    },
    title: {
      color: theme.textPrimary,
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 24,
      lineHeight: 30,
    },
    fieldGroup: {
      marginBottom: 18,
    },
    label: {
      color: theme.textPrimary,
      fontSize: 14,
      fontWeight: '600',
      marginBottom: 8,
    },
    dateButton: {
      width: '100%',
      height: 55,
      backgroundColor: theme.inputBackground,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.border || theme.primary,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    placeholderStyle: {
      color: theme.secondaryText || '#888888',
      fontSize: 14,
    },
    selectedTextStyle: {
      color: theme.textPrimary,
      fontSize: 14,
      fontWeight: '600',
    },
    uploadLink: {
      marginTop: 10,
      alignSelf: 'flex-start',
    },
    uploadLinkText: {
      color: theme.primary,
      fontSize: 15,
      fontWeight: '600',
      textDecorationLine: 'underline',
    },
    footer: {
      paddingVertical: 15,
    },
  });

export default RegisterDriveingLincenseScreen;

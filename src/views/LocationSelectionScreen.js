import React, { useMemo, useRef, useState, useEffect } from 'react';
import { View, Keyboard, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dropdown } from 'react-native-element-dropdown';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import Botton from './Components/Botton';
import CustomAlert from './Components/CustomAlert';
import { getIndianStates, getCitiesByState } from '../models/LocationSelectionModel.js';
import useDriverViewModel from '../viewmodels/useDriverViewModel';
import { usePersistentStorageViewModel } from '../viewmodels/usePersistentStorageViewModel';

const LocationSelectionScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const stateDropdownRef = useRef(null);
  const cityDropdownRef = useRef(null);

  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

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

  const stateOptions = useMemo(() => getIndianStates(), []);
  const cityOptions = useMemo(() => getCitiesByState(selectedState), [selectedState]);

  const { driverData, updateDriverData } = useDriverViewModel();
  const { getSession } = usePersistentStorageViewModel();

  useEffect(() => {
    const loadUid = async () => {
      try {
        const session = await getSession();
        if (session?.uid && driverData?.uid !== session.uid) {
          updateDriverData({ uid: session.uid });
        }
      } catch (error) {
        console.error('Failed to load session:', error);
      }
    };

    loadUid();
  }, [getSession, driverData?.uid, updateDriverData]);

  const onHandleStateChange = (item) => {
    setSelectedState(item.value);
    setSelectedCity(null);
    stateDropdownRef.current?.close();
  };

  const onHandleCityChange = (item) => {
    setSelectedCity(item.value);
    cityDropdownRef.current?.close();
  };

  const goToNextScreen = async () => {
    try {
      let uid = driverData?.uid;
      if (!uid) {
        const session = await getSession();
        uid = session?.uid || '';
      }

      if (!uid) {
        showAlert({
          title: 'Session Error',
          message: 'User ID not found. Please log in again.',
        });
        return;
      }

      updateDriverData({
        uid,
        state: selectedState,
        city: selectedCity,
      });

      console.log('Saved to DriverContext:', {
        userid: uid,
        state: selectedState,
        city: selectedCity,
      });
      navigation.navigate('VehicleSelectionScreen');
    } catch (error) {
      console.error('Error proceeding to next screen:', error);
      showAlert({
        title: 'Error',
        message: 'Something went wrong while saving your location. Please try again.',
      });
    }
  };

  const validate = () => {
    Keyboard.dismiss();

    if (!selectedState) {
      showAlert({
        title: 'Required',
        message: 'Please select your state.',
      });
      return;
    }
    if (!selectedCity) {
      showAlert({
        title: 'Required',
        message: 'Please select your city.',
      });
      return;
    }
    goToNextScreen();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Header />
      <View>
        <Text style={styles.title}>Earn with Uber EdgeAI</Text>
        <Text style={styles.subtitle}>
          Decide when, where, and how you want to earn.
        </Text>

        <View style={{ marginTop: 30, marginBottom: 30 }}>
          <Text style={styles.questionText}>Where would you like to earn?</Text>

          <Dropdown
            ref={stateDropdownRef}
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            activeColor={theme.inputBackground}
            searchPlaceholderTextColor={theme.secondaryText || '#888888'}
            data={stateOptions}
            search
            searchPlaceholder="Search state..."
            maxHeight={200}
            labelField="label"
            valueField="value"
            placeholder="Select State"
            value={selectedState}
            onChange={onHandleStateChange}
            renderRightIcon={() => (
              <MaterialDesignIcons
                name="chevron-down"
                size={20}
                color={theme.textPrimary}
              />
            )}
          />

          <Dropdown
            ref={cityDropdownRef}
            style={[styles.dropdown, !selectedState && { opacity: 0.5 }]}
            containerStyle={styles.dropdownContainer}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            activeColor={theme.inputBackground}
            searchPlaceholderTextColor={theme.secondaryText || '#888888'}
            data={cityOptions}
            search
            searchPlaceholder="Search city..."
            disable={!selectedState}
            maxHeight={200}
            labelField="label"
            valueField="value"
            placeholder={selectedState ? 'Select City' : 'Select a State first'}
            value={selectedCity}
            onChange={onHandleCityChange}
            renderRightIcon={() => (
              <MaterialDesignIcons
                name="chevron-down"
                size={20}
                color={theme.textPrimary}
              />
            )}
          />
        </View>

        <Text style={styles.subtitle}>
          By proceeding, I agree that Uber EdgeAI or its representatives may
          contact me by email, phone, or SMS (including by automatic telephone
          dialing system) at the email address or number I provide, including
          for marketing purposes.
        </Text>
      </View>

      <View style={{ marginTop: 30, marginBottom: 30, alignSelf: 'center', width: '40%' }}>
        <Botton title={'Continue'} onPress={validate} />
      </View>

      <CustomAlert
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        iconName={alertConfig.iconName}
        onClose={alertConfig.onClose}
      />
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
    title: {
      color: theme.textPrimary,
      fontSize: 22,
      fontWeight: 'bold',
      marginTop: 20,
      marginLeft: 10,
      textAlign: 'left',
    },
    subtitle: {
      color: theme.textPrimary,
      fontSize: 15,
      maxWidth: '100%',
      lineHeight: 23,
      textAlign: 'left',
      marginLeft: 10,
    },
    questionText: {
      color: theme.textPrimary,
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 10,
      marginBottom: 15,
    },
    dropdown: {
      width: '100%',
      height: 55,
      backgroundColor: theme.inputBackground,
      borderRadius: 50,
      borderWidth: 1,
      borderColor: theme.border || theme.primary,
      paddingHorizontal: 18,
      marginBottom: 15,
    },
    dropdownContainer: {
      backgroundColor: theme.background,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.border || theme.primary,
    },
    placeholderStyle: {
      color: theme.secondaryText || '#888888',
      fontSize: 14,
    },
    selectedTextStyle: {
      color: theme.secondaryText,
      fontSize: 14,
      fontWeight: '600',
    },
    itemTextStyle: {
      color: theme.secondaryText,
      fontSize: 14,
    },
    inputSearchStyle: {
      color: theme.secondaryText,
      backgroundColor: theme.inputBackground,
      borderRadius: 20,
      borderColor: theme.border || theme.primary,
    },
  });

export default LocationSelectionScreen;

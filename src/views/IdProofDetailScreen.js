import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import DropdownMenu from './Components/DropdownMenu';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const IdProofDetailScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const {
    firstName,
    lastName,
    email,
    phoneno,
    city,
    rideType,
    drivingLicenseData,
    aadharData,
    rcData,
    profilePhotoData,
  } = route.params || {};

  const [docs, setDocs] = useState({
    license: null,
    aadhar: null,
    rc: null,
    photo: null,
  });

  useEffect(() => {
    setDocs((prev) => ({
      license: drivingLicenseData || prev.license,
      aadhar: aadharData || prev.aadhar,
      rc: rcData || prev.rc,
      photo: profilePhotoData || prev.photo,
    }));
  }, [drivingLicenseData, aadharData, rcData, profilePhotoData]);

  useEffect(() => {
    if (docs.license && docs.aadhar && docs.rc && docs.photo) {
      const timer = setTimeout(() => {
        navigation.replace('HomeScreen', {
          firstName,
          lastName,
          email,
          phoneno,
          city,
          rideType,
          documents: docs,
        });
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [docs, navigation, firstName, lastName, email, phoneno, city, rideType]);

  const completedCount = Object.values(docs).filter(Boolean).length;
  const remainingSteps = 4 - completedCount;
  const oncityChange = () => {
    console.log('City item pressed!');
 
    navigation.replace('LocationSelectionScreen', {
      firstName,
      lastName,
      email,
      phoneno,
    });  
  
  };
  const onRideTypeChange = () => {
    console.log('City item pressed!');
 
    navigation.replace('VehicleSelectionScreen', {
      firstName,
      lastName,
      email,
      phoneno,
      city
    });  
  };
  const onDrivingLicense = () => {
    navigation.navigate('RegisterDriveingLincenseScreen', { existingData: docs.license });
  };

  const onAadharCard = () => {
    navigation.navigate('RegisterAdharScreen', { existingData: docs.aadhar });
  };

  const onRegistrationCertificate = () => {
    navigation.navigate('RegisterRCScreen', { existingData: docs.rc });
  };

  const onProfilePhoto = () => {
    navigation.navigate('RegisterProfilePhotoScreen', { existingData: docs.photo });
  };
  
  const dropdownItems = [
    {
      title: city || 'City',
      rightIcon: <MaterialDesignIcons name="pencil" color={theme.primary} size={20} />,
      onPress: () =>oncityChange(),
    },
    {
      title: rideType || 'Ride Type',
      rightIcon: <MaterialDesignIcons name="pencil" color={theme.primary} size={20} />,
      onPress: () => onRideTypeChange(),
    },
  ];
 
  return (
    <SafeAreaProvider style={styles.screen} >
      
    <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
      <Header />

      <View style={styles.topContainer}>
        <Text style={[styles.subtitle, { alignSelf: 'flex-start' }]}>Signing up for</Text>
        <DropdownMenu
          title={
            <View style={styles.row}>
              <Text style={[styles.subtitle, { paddingRight: 10 }]}>{city || 'City'}</Text>
              <MaterialDesignIcons name="circle" color={theme.primary} size={8} />
              <Text style={[styles.subtitle, { paddingLeft: 10 }]}>{rideType || 'Ride Type'}</Text>
            </View>
          }
          rightIcon={<MaterialDesignIcons name="menu-down" color={theme.primary} size={30} />}
          items={dropdownItems}
        />
      </View>

      <View style={styles.status}>
        {[1, 2, 3, 4].map((stepNumber) => {
          const isStepDone = stepNumber <= completedCount;
          return (
            <React.Fragment key={stepNumber}>
              <View
                style={[
                  styles.statusIndicator,
                  { backgroundColor: isStepDone ? theme.primary : theme.secondaryButton },
                ]}
              />

              {isStepDone ? (
                <MaterialDesignIcons name="check-circle" color={theme.primary} size={28} />
              ) : (
                <View style={styles.stepCircle}>
                  <Text style={styles.stepNumberText}>{stepNumber}</Text>
                </View>
              )}
            </React.Fragment>
          );
        })}
      </View>

      <View>
        <Text style={[styles.title, { paddingLeft: 20 }]}>Welcome, {firstName || 'Driver'}!</Text>
        <Text style={[styles.subtitle, { alignSelf: 'flex-start', paddingLeft: 20, paddingBottom: 20 }]}>
          {remainingSteps > 0
            ? `Complete ${remainingSteps} more step${remainingSteps > 1 ? 's' : ''} to start earning`
            : 'All steps completed! Redirecting to Home...'}
        </Text>

        <TouchableOpacity onPress={onDrivingLicense} activeOpacity={0.7}>
          <View style={styles.touchableOpacity}>
            <Text style={styles.subtitle}>Driving License</Text>
            <MaterialDesignIcons
              name={docs.license ? 'check-circle' : 'chevron-right'}
              color={docs.license ? '#28a745' : theme.primary}
              size={28}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={onAadharCard} activeOpacity={0.7}>
          <View style={styles.touchableOpacity}>
            <Text style={styles.subtitle}>Aadhar Card</Text>
            <MaterialDesignIcons
              name={docs.aadhar ? 'check-circle' : 'chevron-right'}
              color={docs.aadhar ? '#28a745' : theme.primary}
              size={28}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={onRegistrationCertificate} activeOpacity={0.7}>
          <View style={styles.touchableOpacity}>
            <Text style={styles.subtitle}>Registration Certificate ( RC )</Text>
            <MaterialDesignIcons
              name={docs.rc ? 'check-circle' : 'chevron-right'}
              color={docs.rc ? '#28a745' : theme.primary}
              size={28}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={onProfilePhoto} activeOpacity={0.7}>
          <View style={styles.touchableOpacity}>
            <Text style={styles.subtitle}>Profile Photo</Text>
            <MaterialDesignIcons
              name={docs.photo ? 'check-circle' : 'chevron-right'}
              color={docs.photo ? '#28a745' : theme.primary}
              size={28}
            />
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </SafeAreaProvider>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      padding: 20,
      backgroundColor: theme.surface,
    },
    topContainer: {
      paddingLeft: 20,
      paddingBottom: 10,
    },
    title: {
      color: theme.textPrimary,
      fontSize: 30,
      fontWeight: 'bold',
      marginTop: 20,
      textAlign: 'left',
    },
    subtitle: {
      color: theme.textPrimary,
      fontSize: 14,
      lineHeight: 23,
      alignSelf: 'center',
      textAlign: 'left',
    },
    status: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 20,
      marginVertical: 15,
    },
    statusIndicator: {
      flex: 1,
      height: 2,
      marginHorizontal: 6,
      borderRadius: 4,
    },
    stepCircle: {
      width: 26,
      height: 26,
      borderRadius: 13,
      borderWidth: 1.5,
      borderColor: theme.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    stepNumberText: {
      color: theme.textPrimary,
      fontSize: 12,
      fontWeight: 'bold',
    },
    touchableOpacity: {
      height: 60,
      backgroundColor: theme.secondaryButton,
      borderWidth: 1,
      borderColor: theme.waveMid || theme.primary,
      borderRadius: 10,
      marginHorizontal: 20,
      marginVertical: 10,
      flexDirection: 'row',
      paddingHorizontal: 20,
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
  });

export default IdProofDetailScreen;

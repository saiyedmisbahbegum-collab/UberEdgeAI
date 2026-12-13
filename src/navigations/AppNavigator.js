import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Screens

import SplashScreen from '../views/SplashScreen';
import OnboardingScreens from '../views/OnboardingScreens';
import HomeScreen from '../views/HomeScreen';
import AuthEntryScreen from '../views/AuthEntryScreen';
import OtpVerificationScreen from '../views/OtpVerificationScreen';
import PersonalInfoScreen from '../views/PersonalInfoScreen';
import LocationSelectionScreen from '../views/LocationSelectionScreen';
import VehicleSelectionScreen from '../views/VehicleSelectionScreen';
import IdProofDetailScreen from '../views/IdProofDetailScreen';
import RegisterRCScreen from '../views/RegisterRCScreen';
import RegisterProfilePhotoScreen from '../views/RegisterProfilePhotoScreen';
import RegisterAadharScreen from '../views/RegisterAadharScreen';
import RegisterDriveingLincenseScreen from '../views/RegisterDriveingLincenseScreen';
import SuccessMessageScreen from '../views/SuccessMessageScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen
        name="SplashScreen"
      //  initialRouteName="SplashScreen"
        component={SplashScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OnboardingScreens"
        component={OnboardingScreens}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="AuthEntryScreen"
        component={AuthEntryScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="OtpVerificationScreen"
        component={OtpVerificationScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="PersonalInfoScreen"
        component={PersonalInfoScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="LocationSelectionScreen"
        component={LocationSelectionScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="VehicleSelectionScreen"
        component={VehicleSelectionScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="IdProofDetailScreen"
        component={IdProofDetailScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="RegisterDriveingLincenseScreen"
        component={RegisterDriveingLincenseScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="RegisterAadharScreen"
        component={RegisterAadharScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="RegisterRCScreen"
        component={RegisterRCScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="RegisterProfilePhotoScreen"
        component={RegisterProfilePhotoScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SuccessMessageScreen"
        component={SuccessMessageScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
      />

    </Stack.Navigator>
  );
};

export default AppNavigator;

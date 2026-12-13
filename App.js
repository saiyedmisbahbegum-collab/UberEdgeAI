import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigations/AppNavigator';
import { DriverRegistrationProvider } from './src/context/DriverRegistrationContext';

export default function App() {
  return (
     <DriverRegistrationProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </DriverRegistrationProvider>
  );
}
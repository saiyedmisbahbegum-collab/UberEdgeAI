import { useState,useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as ExpoSplashScreen from 'expo-splash-screen';
import SplashScreen from './src/views/SplashScreen';
import AppNavigator from './src/navigations/AppNavigator'; // Adjust path if needed
import 'react-native-gesture-handler';
import { testFirebase, testFirestore } from './firebaseTest';

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
useEffect(() => {
  testFirebase();
  testFirestore();
}, []);
 { if (isSplashVisible) {
    return <SplashScreen onFinish={() => setIsSplashVisible(false)} />;
  }
 }
 
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

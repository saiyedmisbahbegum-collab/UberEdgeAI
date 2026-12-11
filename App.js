import { useState,  } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as ExpoSplashScreen from 'expo-splash-screen';
import SplashScreen from './src/views/SplashScreen';
import AppNavigator from './src/navigations/AppNavigator';
import 'react-native-gesture-handler';
//port { testFirebase, testFirestore } from './firebaseTest';

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  console.log('[APP] App component rendered');
  console.log('[APP] Splash visible:', isSplashVisible);
/*
{  useEffect(() => {
    console.log('[APP] useEffect started');

    try {
      console.log('[FIREBASE] Starting Firebase test...');
      const firebaseResult = testFirebase();
      console.log('[FIREBASE] Initialization result:', firebaseResult);

      console.log('[FIRESTORE] Starting Firestore test...');

      testFirestore()
        .then(result => {
          console.log('[FIRESTORE] Test completed:', result);
        })
        .catch(error => {
          console.error('[FIRESTORE] Unexpected error:', error);
        });

    } catch (error) {
      console.error('[APP] Startup error:', error);
    }

    console.log('[APP] useEffect completed');
  }, []);
}*/
  if (isSplashVisible) {
    return (
      <SplashScreen
        onFinish={() => {
          console.log('[SPLASH] Splash finished');
          setIsSplashVisible(false);
        }}
      />
    );
  }

  console.log('[NAVIGATION] Loading AppNavigator');

  return (
    <SafeAreaProvider>
      <NavigationContainer
        onReady={() => console.log('[NAVIGATION] Navigation ready')}
      >
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

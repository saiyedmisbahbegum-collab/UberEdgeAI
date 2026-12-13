import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import * as ExpoSplashScreen from 'expo-splash-screen';
import { PersistentStorageService } from '../services/PersistentStorageService';

export const useSplashViewModel = () => {
  const navigation = useNavigation();

  useEffect(() => {
    let isMounted = true;

    const initSplash = async () => {
      try {
        await ExpoSplashScreen.hideAsync();
      } catch (e) {
        // Ignore if splash screen was already hidden
      }

      const delayPromise = new Promise((resolve) => setTimeout(resolve, 3000));
      const [session] = await Promise.all([
        PersistentStorageService.getSession(),
        delayPromise,
      ]);
      console.log("splash: session",session);
      if (!isMounted) return;

      let targetRoute = 'OnboardingScreens';
      if (session?.uid) {
        if (!session.userCreated) {
           console.log("splash: session.userCreated ",session.userCreated);
          targetRoute = 'OnboardingScreens';
        } else if (!session.driverCreated) {
           console.log("splash: session.driverCreated ",session.driverCreated); 
          targetRoute = 'LocationSelectionScreen';
        } else {
          console.log("splash: session.else ",session.userCreated,session.driverCreated); 
          targetRoute = 'HomeScreen';
        }
      }
      navigation.replace(targetRoute);
    };

    initSplash();

    return () => {
      isMounted = false;
    };
  }, [navigation]);
};

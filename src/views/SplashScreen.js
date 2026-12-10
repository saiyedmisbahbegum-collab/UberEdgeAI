import { useEffect, useMemo } from 'react';

import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  StatusBar,
  Pressable,
} from 'react-native';

import { Image } from 'expo-image';
import * as ExpoSplashScreen from 'expo-splash-screen';

import { useAppTheme } from '../theme/useAppTheme';

export default function SplashScreen({
  onFinish,
  onSettingsPress,
}) {
  const { theme, images } = useAppTheme();

  const { width, height } = useWindowDimensions();

  const styles = useMemo(
    () => createStyles(theme, width, height),
    [theme, width, height]
  );

  // Navigate after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>

      <StatusBar hidden={true} />

      {/* Full Screen Background */}
      <Image
        source={images.SplashScreenImage}
        style={styles.backgroundImage}
        contentFit="cover"
        transition={300}
        onLoadEnd={() => {
          ExpoSplashScreen.hideAsync().catch(() => {});
        }}
      />

      {/* Foreground UI */}
      <View style={styles.foreground}>

        {/* Settings Button */}
        <Pressable
          style={styles.settingsButton}
          onPress={onSettingsPress}
          accessibilityRole="button"
          accessibilityLabel="Settings"
        >
          <Text style={styles.settingsIcon}>
            ⚙
          </Text>
        </Pressable>

      </View>

    </View>
  );
}


// Responsive Styles
const createStyles = (theme, width, height) => {

  const isTablet = width >= 600;

  return StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: theme.surface,
      overflow: 'hidden',
    },

    // Background Image
    backgroundImage: {
      ...StyleSheet.absoluteFillObject,
      width: '100%',
      height: '100%',
    },

    // Foreground
    foreground: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 1,
      elevation: 1,
    },

    // Settings Button
    settingsButton: {
      position: 'absolute',

      top: isTablet ? 25 : 20,
      right: isTablet ? 25 : 20,

      width: isTablet ? 60 : 52,
      height: isTablet ? 60 : 52,

      borderRadius: 50,

      backgroundColor: 'rgba(255,255,255,0.20)',

      justifyContent: 'center',
      alignItems: 'center',

      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.15)',
    },

    settingsIcon: {
      fontSize: isTablet ? 32 : 27,
      color: '#FFFFFF',
    },

  });
};
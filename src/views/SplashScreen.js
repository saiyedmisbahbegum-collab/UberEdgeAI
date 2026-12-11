import { useEffect } from 'react';
import { Image, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import * as ExpoSplashScreen from 'expo-splash-screen';

export default function SplashScreen({ onFinish }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  useEffect(() => {
    // Hide the native OS launch screen immediately so your full-screen image shows
    ExpoSplashScreen.hideAsync();

    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 2000); // Display for 2 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  const splashSource = isDark
    ? require('../../assets/splash/splash_dark.png')
    : require('../../assets/splash/splash_light.png');

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000000' : '#ffffff' },
      ]}
    >
      <StatusBar hidden />
      <Image
        source={splashSource}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

import { useEffect } from 'react';
import { Image, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import * as ExpoSplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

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

  const color = isDark ? "#241E0B" : "#f3ead2" ;
  
  return (
    <SafeAreaProvider style={ {flex: 1,backgroundColor:color}} >
      <StatusBar hidden />
      <Image
        source={splashSource}
        style={styles.image}
        resizeMode="cover"
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
});

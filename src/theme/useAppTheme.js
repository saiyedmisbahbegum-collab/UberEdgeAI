import { useColorScheme } from 'react-native';
import { Colors } from '../theme/color'; // adjust path if needed

export function useAppTheme() {
  const isDarkMode = useColorScheme() === 'dark';
  const theme = isDarkMode ? Colors.dark : Colors.light;

  const images = {
    SplashScreenImage: isDarkMode
      ? require('../assets/splash/splash_screen_dark.png')
      : require('../assets/splash/splash_screen_light.png'), 
     foregroundImage1: isDarkMode
      ? require('../assets/OnboardingScreen/dark_Onboarding_Screen1.png')
      : require('../assets/OnboardingScreen/light_Onboarding_Screen1.png'),
    foregroundImage2: isDarkMode
      ? require('../assets/OnboardingScreen/dark_Onboarding_Screen2.png')
      : require('../assets/OnboardingScreen/light_Onboarding_Screen2.png'),
    foregroundImage3: isDarkMode
      ? require('../assets/OnboardingScreen/dark_Onboarding_Screen3.png')
      : require('../assets/OnboardingScreen/light_Onboarding_Screen3.png'),
    logoImage: isDarkMode
      ? require('../assets/logo/logo_round_dark.png')
      : require('../assets/logo/logo_round_light.png'), 
    bike: isDarkMode
      ? require('../assets/VehicleAssets/dark/dark_bike.png')
      : require('../assets/VehicleAssets/light/light_bike.png'),
      
    car: isDarkMode
      ? require('../assets/VehicleAssets/dark/dark_car.png')
      : require('../assets/VehicleAssets/light/light_car.png'),
      
    autoRickshaw: isDarkMode
      ? require('../assets/VehicleAssets/dark/dark_auto.png')
      : require('../assets/VehicleAssets/light/light_auto.png'), 
        
  };

  return { isDarkMode, theme, images };
}
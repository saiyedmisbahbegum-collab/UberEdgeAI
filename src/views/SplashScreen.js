import React, { useMemo} from 'react';
import { Image, StatusBar, StyleSheet, Text, View,useWindowDimensions,ImageBackground } from 'react-native';
import { useSplashViewModel } from '../viewmodels/useSplashViewModel';
import { useAppTheme } from '../theme/useAppTheme';

export default function SplashScreen() {
  const {theme, images } = useAppTheme();
  console.log("in splash: ");
  const { height, width } = useWindowDimensions();
  const styles = useMemo(() => createStyles(theme, height, width),[theme, height, width]);
  useSplashViewModel();

  return (
       <ImageBackground
          source={images.SplashScreenImage}
          style={styles.backgroundImage}
          resizeMode="stretch">
             <View style={styles.headerContainer}>
                  <Image source={images.logoImage} style={styles.logoImage} resizeMode="contain" />
                  <Text style={styles.headerTitle}>Uber EdgeAI</Text>
                  <View style={styles.subtitleRow}>
                    <View style={styles.Headerindicator} />
                    <Text style={styles.headerSubtitle}>Smarter Rides, Powered by AI.</Text>
                    <View style={styles.Headerindicator} />
                  </View>
                </View>
        </ImageBackground>
  );
}

const createStyles = (theme, height, width) => {
  const isSmallPhone = height < 750;
  const isTablet = width >= 768;

  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      
    },
    backgroundImage: {
      width:'100%',
      height:'100%',
    },
     headerContainer: {
      paddingTop:'12%',
      width: '100%',
      alignItems: 'center',
      paddingVertical: isSmallPhone ? 8 : 14,
      paddingHorizontal: 15,
    },
    logoImage: {
      marginTop: isSmallPhone ? 4 : 12,
      width: isTablet ? 120 : isSmallPhone ? 107 : 117,
      height: isTablet ? 120 : isSmallPhone ? 107 : 117,
    },
    headerTitle: {
      color: theme.textPrimary,
      fontSize: isTablet ? 24 : isSmallPhone ? 20 : 22,
      fontWeight: 'bold',
      marginTop: isSmallPhone ? 6 : 10,
      textAlign: 'center',
    },
    subtitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
    },
    headerSubtitle: {
      color: theme.textPrimary,
      fontSize: isTablet ? 15 : 13,
      lineHeight: 20,
      textAlign: 'center',
    },
    Headerindicator: {
      height: 2,
      width: isTablet ? 40 : 28,
      marginHorizontal: 10,
      backgroundColor: theme.primary,
      borderRadius: 4,
    },
  });
}

import React, { useMemo } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { useAppTheme } from '../../theme/useAppTheme';

const Header = () => {
  const { width, height } = useWindowDimensions();
  const { theme, images } = useAppTheme();
  const styles = useMemo(
    () => createStyles(theme, width, height),
    [theme, width, height]
  );

  return (
    <View style={styles.headerContainer}>
      <Image source={images.logoImage} style={styles.logoImage} resizeMode="contain" />
      <Text style={styles.headerTitle}>Uber EdgeAI</Text>
      <View style={styles.subtitleRow}>
        <View style={styles.Headerindicator} />
        <Text style={styles.headerSubtitle}>Smarter Rides, Powered by AI.</Text>
        <View style={styles.Headerindicator} />
      </View>
    </View>
  );
};

const createStyles = (theme, width, height) => {
  const isSmallPhone = height < 750;
  const isTablet = width >= 768;

  return StyleSheet.create({
    headerContainer: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: isSmallPhone ? 8 : 14,
      paddingHorizontal: 15,
      backgroundColor: theme.surface,
    },
    logoImage: {
      marginTop: isSmallPhone ? 4 : 12,
      width: isTablet ? 75 : isSmallPhone ? 52 : 62,
      height: isTablet ? 75 : isSmallPhone ? 52 : 62,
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
};

export default Header;

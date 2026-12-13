import React, { useMemo } from 'react';
import { View, Dimensions, Text, StyleSheet } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from './Components/Botton';

const { width, height } = Dimensions.get('window');

const SuccessMessageScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const {
    iconName = 'check',
    title = 'Your Registration Certificate (RC) has been submitted',
    subtitle = 'It usually takes less than a day or so for an agent to review your information.',
    routeTo,
  } = route?.params || {};

  const handleContinue = () => {
    if (routeTo) {
      navigation.replace(routeTo);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header />

      {/* Centered Content Area */}
      <View style={styles.contentContainer}>
        <MaterialDesignIcons
          name={iconName}
          color={theme.success}
          size={48}
          style={styles.icon}
        />
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.subTitleText}>{subtitle}</Text>
      </View>

      {/* Bottom Pinned Button */}
      <View style={styles.footerContainer}>
        <Button title="OK" onPress={handleContinue} />
      </View>
    </SafeAreaView>
  );
};

const createStyles = (theme) => {
  const isSmallPhone = height < 750;
  const isTablet = width >= 768;

  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.surface,
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: isTablet ? 60 : 32,
      paddingBottom: 40, // Slightly offsets optical center upward like the reference
    },
    icon: {
      marginBottom: isSmallPhone ? 16 : 24,
    },
    titleText: {
      color: theme.textPrimary,
      fontSize: isTablet ? 24 : isSmallPhone ? 19 : 21,
      fontWeight: '600',
      textAlign: 'center',
      lineHeight: isTablet ? 32 : 28,
      marginBottom: isSmallPhone ? 10 : 14,
    },
    subTitleText: {
      color: theme.textPrimary,
      opacity: 0.7, // Softens subtitle hierarchy without altering theme colors
      fontSize: isTablet ? 15 : 13,
      lineHeight: 20,
      textAlign: 'center',
      maxWidth: '88%',
    },
    footerContainer: {
      width: '100%',
      paddingHorizontal: 16,
      paddingBottom: isSmallPhone ? 16 : 24,
      paddingTop: 8,
    },
  });
};

export default SuccessMessageScreen;

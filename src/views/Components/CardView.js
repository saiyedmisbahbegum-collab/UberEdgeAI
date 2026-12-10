import React, { useMemo, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useAppTheme } from '../../theme/useAppTheme';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';

const { width } = Dimensions.get('window');

const CardView = ({ data, isSelected = false, onPress }) => {
  const { theme, isDarkMode ,images} = useAppTheme();

  const styles = useMemo(
    () => createStyles(theme, isDarkMode, width, isSelected),
    [theme, isDarkMode, width, isSelected]
  );

  // Use dark text/icon on the golden badge when selected, primary color when unselected
  const badgeContentColor = isSelected ? '#1A1400' : theme.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress} // 1. Re-enabled onPress
      style={styles.cardShadow}
    >
      <View style={styles.cardContainer}>
        {/* 2. Top-right checkmark circle when selected */}
        {isSelected && (
          <View style={styles.checkBadge}>
            <MaterialDesignIcons
              name="check-circle"
              color={theme.primary}
              size={26}
            />
          </View>
        )}

        <View style={styles.leftContainer}>
          {/* 3. Pill badge flips color when selected */}
          <View style={styles.rideContainer}>
            <MaterialDesignIcons
              name="account"
              color={badgeContentColor}
              size={18}
            />
            <Text style={styles.rideSubtitleText} numberOfLines={1}>
              Rides
            </Text>
          </View>

          <Text style={styles.cardTitleText} numberOfLines={1}>
            {data?.title}
          </Text>
          <Text style={styles.cardSubtitleText} numberOfLines={2}>
            {data?.subtitle}
          </Text>
        </View>

        <View style={styles.rightContainer}>
          <Image
            source={data?.image}
            style={styles.slideImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const createStyles = (theme, isDarkMode, screenWidth, isSelected) => {
  return StyleSheet.create({
    // Outer wrapper handles position, margins, border radius, and shadow
    cardShadow: {
      width: '92%',
      alignSelf: 'center',
      marginTop: 18,
      borderRadius: 24,
      backgroundColor:theme.inputBackground,
      elevation: isSelected ? 12 : 4,
      shadowColor: isSelected ? theme.primary : '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: isSelected ? 0.45 : 0.15,
      shadowRadius: 12,
    },

    // Inner container clips children and draws the active border
    cardContainer: {
      overflow: 'hidden',
      height: 155,
      width: '100%',
      backgroundColor: isSelected
        ?  theme.surface
        : theme.secondaryButton,
      borderWidth: isSelected ? 2 : 1,
      borderColor: isSelected ? theme.primary : theme.waveMid,
      borderRadius: 24,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },

    checkBadge: {
      position: 'absolute',
      top: 12,
      right: 12,
      zIndex: 10,
      backgroundColor: theme.backgroundDeep,
      borderRadius: 13,
    },

    rideContainer: {
      backgroundColor: isSelected ? theme.primary : theme.background,
      borderWidth: isSelected ? 0 : 1,
      borderColor: theme.border || theme.primary,
      borderRadius: 50,
      flexDirection: 'row',
      paddingHorizontal: 14,
      paddingVertical: 5,
      alignItems: 'center',
      alignSelf: 'flex-start',
    },

    rideSubtitleText: {
      color: isSelected ? theme.backgroundDeep : theme.primary || theme.accent,
      fontSize: 13,
      fontWeight: isSelected ? '700' : '500',
      marginLeft: 6,
    },

    leftContainer: {
      paddingLeft: 18,
      paddingTop: 18,
      paddingBottom: 16,
      width: '58%',
      alignItems: 'flex-start',
      justifyContent: 'center',
    },

    cardTitleText: {
      color: theme.textPrimary,
      fontSize: 20,
      fontWeight: 'bold',
      marginTop: 10,
      textAlign: 'left',
    },

    cardSubtitleText: {
      color: theme.textSecondary || theme.textPrimary,
      fontSize: 13,
      marginTop: 4,
      lineHeight: 18,
      textAlign: 'left',
    },

    rightContainer: {
        width: '42%',
        height: '100%',
        justifyContent: 'flex-end',
        alignContent:'stretch',
        alignItems: 'flex-end',
    },

    slideImage: {
        height: 150,
        width: 150,
    },
  });
};

export default CardView;
 
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../../theme/useAppTheme';

const DropdownMenu = ({ title, onPress, rightIcon, items = [] }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [isOpen, setIsOpen] = useState(false);

  const handleHeaderPress = () => {
    setIsOpen((prev) => !prev);
    if (onPress) onPress();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleHeaderPress} activeOpacity={0.7}>
        <View style={styles.headerTouchableOpacity}>
          <View style={styles.titleWrapper}>
            {typeof title === 'string' ? (
              <Text style={styles.subtitle}>{title}</Text>
            ) : (
              title
            )}
          </View>
          {rightIcon && <View style={styles.rightIconWrapper}>{rightIcon}</View>}
        </View>
      </TouchableOpacity>

      {isOpen && items.length > 0 && (
        <View style={styles.dropdownBox}>
          {items.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.7}
              style={[
                styles.dropdownItem,
                index === items.length - 1 && styles.lastItem,
              ]}
              onPress={() => {
                console.log('Dropdown item tapped:', item.title);
                setIsOpen(false);
                if (item.onPress) item.onPress();
              }}
            >
              <Text style={styles.itemText}>{item.title}</Text>
              {item.rightIcon && item.rightIcon}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      width: '100%',
      zIndex: 10,
    },
    headerTouchableOpacity: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingRight: 20,
      paddingVertical: 6,
    },
    titleWrapper: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    rightIconWrapper: {
      marginLeft: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    subtitle: {
      color: theme.textPrimary,
      fontSize: 14,
      lineHeight: 23,
    },
    dropdownBox: {
      marginTop: 6,
      marginRight: 20,
      backgroundColor: theme.secondaryButton,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.waveMid || theme.primary,
      overflow: 'hidden',
    },
    dropdownItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.surface,
    },
    lastItem: {
      borderBottomWidth: 0,
    },
    itemText: {
      color: theme.textPrimary,
      fontSize: 14,
    },
  });

export default DropdownMenu;

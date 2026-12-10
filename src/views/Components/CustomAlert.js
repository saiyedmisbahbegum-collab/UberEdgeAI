import React, { useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../../theme/useAppTheme'; // adjust path if needed

const CustomAlert = ({
  visible = false,
  title = 'Notice',
  message = '',
  iconName = 'alert-circle-outline',
  buttonText = 'Got It',
  secondaryButtonText,
  onClose,
  onSecondaryPress,
}) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <MaterialDesignIcons
              name={iconName}
              size={32}
              color={theme.primary}
            />
          </View>

          <Text style={styles.title}>{title}</Text>

          {message ? <Text style={styles.message}>{message}</Text> : null}

          <View style={styles.buttonRow}>
            {secondaryButtonText ? (
              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.button, styles.secondaryButton]}
                onPress={onSecondaryPress || onClose}>
                <Text style={styles.secondaryButtonText}>
                  {secondaryButtonText}
                </Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              activeOpacity={0.85}
              style={[
                styles.button,
                styles.primaryButton,
                secondaryButtonText ? styles.flexButton : styles.fullWidth,
              ]}
              onPress={onClose}>
              <Text style={styles.primaryButtonText}>{buttonText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.55)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    card: {
      width: '80%',
      backgroundColor: theme.background,
      borderRadius: 20,
      padding: 24,
      alignItems: 'center',
      borderWidth: 1.5,
      borderColor: theme.primary,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
    },
    iconCircle: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: theme.inputBackground,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 14,
    },
    title: {
      color: theme.textPrimary,
      fontSize: 19,
      fontWeight: '700',
      marginBottom: 8,
      textAlign: 'center',
    },
    message: {
      color: theme.textSecondary || theme.textPrimary,
      fontSize: 14,
      lineHeight: 21,
      textAlign: 'center',
      marginBottom: 22,
    },
    buttonRow: {
      flexDirection: 'row',
      width: '100%',
      gap: 12,
    },
    button: {
      height: 48,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
    },
    fullWidth: {
      width: '100%',
    },
    flexButton: {
      flex: 1,
    },
    primaryButton: {
      backgroundColor: theme.primary,
    },
    primaryButtonText: {
      color: theme.textPrimary,
      fontSize: 15,
      fontWeight: '600',
    },
    secondaryButton: {
      flex: 1,
      backgroundColor: theme.inputBackground,
      borderWidth: 1,
      borderColor: theme.primary,
    },
    secondaryButtonText: {
      color: theme.primary,
      fontSize: 15,
      fontWeight: '600',
    },
  });

export default CustomAlert;
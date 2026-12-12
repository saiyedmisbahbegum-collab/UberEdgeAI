import React, {useState, useMemo } from 'react';
import {
  View,
  Dimensions,
  Text,
  StyleSheet,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const RegisterProfilePhotoScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  
  return (
    <SafeAreaProvider style={styles.screen}>
      <Header/>
      <View>
        <Text style={styles.title}>welcome to Profile photo screen</Text>
      </View>
    </SafeAreaProvider>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
  
  });
export default RegisterProfilePhotoScreen;


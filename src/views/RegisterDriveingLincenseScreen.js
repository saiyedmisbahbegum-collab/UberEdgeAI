import React, {useState, useMemo } from 'react';
import {
  View,
  Dimensions,
  Text,
  StyleSheet,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';

const { width, height } = Dimensions.get('window');

const RegisterDriveingLincenseScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  
  return (
    <View>
      <Header/>
      <View>
        <Text>welcome toDriving license screen</Text>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
  
  });
export default RegisterDriveingLincenseScreen;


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

const RegisterAadharScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  
  return (
    <View>
      <Header/>
      <View>
        <Text>welcome to adhar screen</Text>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
  
  });
export default RegisterAadharScreen;


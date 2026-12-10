import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import { useAppTheme } from '../../theme/useAppTheme';

const Button = ({title,width, onPress = () => {}}) => {
    const { theme } = useAppTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={{
        height: 55,
        width: width,
        backgroundColor: theme.primary,
        borderRadius:50,
        marginVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text style={{color:theme.primaryText, fontWeight: 'bold', fontSize: 18}}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;
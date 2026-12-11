import React, { useState, useMemo } from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { useAppTheme } from '../../theme/useAppTheme'; 

const Input = ({
  returnKeyType,
  label,
  iconName,
  error,
  password,
  onFocus = () => {},
  ...props
}) => {
    const { theme } = useAppTheme();
    const styles = useMemo(() => createStyles(theme), [theme]);

    const [hidePassword, setHidePassword] = React.useState(password);
    const [isFocused, setIsFocused] = React.useState(false);
    return (
        <View style={{marginBottom: 20}}>
          {label && <Text style={styles.label}>{label}</Text>}
          <View style={[ styles.inputContainer, ]}>
            <MaterialDesignIcons
              name={iconName}
              color= {theme.secondaryText}
              size= {22}
              style={{ marginRight: 10}}
            />
            <TextInput
              returnKeyType={returnKeyType}
              autoCorrect={false}
              onFocus={() => {
              onFocus();
              setIsFocused(true);
            }}
            onBlur={() => setIsFocused(false)}
            secureTextEntry={hidePassword}
            style={{color: theme.secondaryText, flex: 1,}}
            {...props}
          />
          {password && (
            <Icon
              onPress={() => setHidePassword(!hidePassword)}
              name={hidePassword ? 'eye-outline' : 'eye-off-outline'}
              style={{color:theme.secondaryText, fontSize: 25}}
            />
          )}
        </View>
        {error && (
          <Text style={{marginTop: 7, color: theme.error, fontSize: 12}}>
           {error}
          </Text>
        )}
      </View>
    );
};

const createStyles = (theme) =>  StyleSheet.create({
    label: {
        marginLeft: 10,
        marginBottom:15,
        marginTop:10,
        fontSize: 14,
        fontWeight: '500',
        color: theme.secondaryText,
        alignSelf:'flex-start'
       },
     inputContainer:{
        height:60,
        marginTop:15,  
        backgroundColor:theme.inputBackground,
        borderWidth: 1,
        borderColor: theme.border || theme.primary,
        borderRadius:50,
        flexDirection:'row',
        paddingHorizontal:25,
        alignItems:'center',
    },

});

export default Input;
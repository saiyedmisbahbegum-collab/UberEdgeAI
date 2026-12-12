import React, {useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const RegisterDriveingLincenseScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  
  return (
    <SafeAreaProvider>
      <Header/>
      <View>
        <Text>Enter your Licence number and date of birth</Text>
          <View>
            <View style={styles.phoneInput}>
              <Input
                style={{ flex: 1, color: theme.textPrimary }}
                iconName="phone"
                placeholder="Enter phone number"
                value={inputs.phone}
                //returnKeyType="done"
                error={errors.phone || authError}
                onFocus={() => handleError(null, 'phone')}
                onChangeText={text =>
                  handleOnchange(text, 'phone')
                }
                keyboardType="phone-pad"
                maxLength={PHONE_LENGTHS[countryCode]}
              />
            </View>
            <TouchableOpacity>
              <Text>Upload document Instead?</Text>
            </TouchableOpacity>
          </View>       
      </View>
       <Botton
              title={"submit"}
              onPress={validate}
              width="100%"
            />
    </SafeAreaProvider>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
  
  });
export default RegisterDriveingLincenseScreen;
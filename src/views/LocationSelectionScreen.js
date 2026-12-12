import React, { useMemo } from 'react';
import {
  View,
  Dimensions,
  Keyboard,
  Text,
  Platform,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import Input from './Components/Input';
import Botton from './Components/Botton';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');


const LocationSelectionScreen = ({ navigation, route }) => {
  const { theme } = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [inputs, setInputs] = React.useState({ city: ''});
  const [errors, setErrors] = React.useState({}); 
  const {firstName,lastName,email, phoneno, } = route.params || {};

  //inputbox things
   const handleOnchange = (text, input) => {
    setInputs((prevState) => ({ ...prevState, [input]: text }));
    if (errors[input]) {
      handleError(null, input);
    }
  };
  const handleError = (error, input) => {
    setErrors((prevState) => ({ ...prevState, [input]: error }));
  };
  const validate = () => {
      Keyboard.dismiss();
      const trimmedValue = inputs.city.trim();
  
      if (!trimmedValue) {
        handleError('Please enter your city', 'city');
        return;
      }
      handleError(null, 'city');
       navigation.replace('VehicleSelectionScreen', {
          firstName,
          lastName,
          email,
          phoneno,
          city:inputs.city
        });
    };
  
  return (
    <SafeAreaProvider style={styles.screen}>
      <Header/>
      <View>
        <Text style={styles.title}>Earn with Uber EdgeAI </Text>
        <Text style={styles.subtitle}>Decide when,where, and how you want to earn.</Text>
        <View style={{marginTop:30,marginBottom:30}}>
            <Input
              label="Where would you like to earn?"
            placeholder="Enter your city"
            value={inputs.city}
            error={errors.city}
            onFocus={() => handleError(null, 'city')}
            onChangeText={(text) => handleOnchange(text, 'city')}
            autoCapitalize="none"
            />

        </View>
        <Text style={styles.subtitle}>By proceeding, I agree that Uber EdgeAI or its representatives may contact me by email, phone, or SMS (including by automatic telephone dialing system) at the email address or number I provide, including for marketing purposes.</Text>
      </View>
      <View style={{marginTop:30,marginBottom:30, alignSelf:'center',width:'40%'}}>
        <Botton title={'continue'} onPress={validate}/>
      </View>
    </SafeAreaProvider>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
   screen: {
      flex: 1,
      padding:20,
       backgroundColor: theme.background
    }, 
    title: {
      color: theme.textPrimary,
      fontSize: 22,
      fontWeight: 'bold',
      marginTop: 20,
      marginLeft:10,
      textAlign: 'left',
    },
   subtitle: {
      color: theme.textPrimary,
      fontSize: 15,
      maxWidth: '100%',
      lineHeight: 23,
      textAlign: 'left',  
      marginLeft:10,
    },
 
  });

export default LocationSelectionScreen;


import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, Text } from 'react-native';

const HomeScreen = () => {
    return <SafeAreaProvider style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <Text>Home Screen</Text>
    </SafeAreaProvider> ;
    
}

export default HomeScreen;
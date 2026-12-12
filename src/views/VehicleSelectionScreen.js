import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';
import Header from './Components/Header';
import Botton from './Components/Botton';
import CardView from './Components/CardView';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const VehicleSelectionScreen = ({ navigation, route }) => {
  const { theme, images } = useAppTheme();

  const styles = useMemo(() => createStyles(theme), [theme]);
  const flatListRef = useRef(null);

  // Default selected card ID ('1' = Bike)
  const [selectedId, setSelectedId] = useState('1');

  const { firstName, lastName, email, phoneno,city } = route?.params || {};

  const slides = useMemo(
    () => [
      {
        id: '1',
        image: images?.bike,
        title: 'Bike',
        subtitle: 'Vehicle: You wish to drive a motorcycle or scooter.',
      },
      {
        id: '2',
        image: images?.car,
        title: 'Car',
        subtitle: 'Vehicle: You have a car that you wish to drive.',
      },
      {
        id: '3',
        image: images?.autoRickshaw,
        title: 'Auto Rickshaw',
        subtitle: 'Vehicle: You wish to drive an Auto Rickshaw.',
      },
    ],
    [images]
  );

  const handleContinue = () => {
    const selectedVehicle = slides.find((item) => item.id === selectedId);

    if (!selectedVehicle) {
      Alert.alert('Selection Required', 'Please select a vehicle type to continue.');
      return;
    }

    // Replace 'NextScreenName' with the actual screen name from your navigator
    navigation.navigate('IdProofDetailScreen', {
      firstName,
      lastName,
      email,
      phoneno,
      city,
      rideType: selectedVehicle.title,
    });
  };

  return (
    <SafeAreaProvider style={styles.screen}>
      <View style={styles.headerWrapper}>
        <Header />
      </View>

      <View style={styles.contentWrapper}>
        <Text style={styles.title}>How do you like to earn?</Text>
        <Text style={styles.subtitle}>
          Choose your vehicle to start driving with Uber EdgeAI
        </Text>

        <FlatList
          ref={flatListRef}
          data={slides}
          extraData={selectedId}
          keyExtractor={(item, index) => String(item.id ?? index)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <CardView
              data={item}
              isSelected={selectedId === item.id}
              onPress={() => setSelectedId(item.id)}
            />
          )}
        />
      </View>

      <View style={styles.bottomContainer}>
        <Text style={styles.footerNote}>
          You can change your selection later
        </Text>
        <Botton title={'Continue'} onPress={handleContinue}  />
      </View>
    </SafeAreaProvider>
  );
};

const createStyles = (theme) => {
  const scale = (size) => Math.round((width / 375) * size);
  const isTablet = width >= 600;

  return StyleSheet.create({
    screen: {
      flex: 1,
      width: width,
      height: height,
      backgroundColor: theme.surface,
    },
    headerWrapper: {
      paddingHorizontal: isTablet ? 32 : scale(16),
    },
    contentWrapper: {
      flex: 1,
    },
    title: {
      color: theme.textPrimary,
      fontSize: isTablet ? 28 : scale(22),
      lineHeight: isTablet ? 36 : scale(30),
      fontWeight: 'bold',
      marginTop: scale(16),
      paddingHorizontal: isTablet ? 32 : scale(16),
      textAlign: 'left',
    },
    subtitle: {
      color: theme.textPrimary,
      fontSize: isTablet ? 15 : scale(16),
      lineHeight: isTablet ? 24 : scale(22),
      marginBottom: scale(12),
      paddingHorizontal: isTablet ? 32 : scale(16),
      textAlign: 'left',
    },
    listContent: {
      paddingBottom: scale(16),
    },
    bottomContainer: {
      paddingHorizontal: 30,
      paddingTop: 12,
      paddingBottom: 20,
      marginBottom:30
    },
    footerNote: {
      color: theme.textPrimary,
      fontSize: isTablet ? 14 : scale(13),
      marginTop: scale(10),
      textAlign: 'center',
      marginBottom:20
    },
  });
};

export default VehicleSelectionScreen;

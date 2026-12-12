import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Image,
  Text,
  StatusBar,
  FlatList,
  StyleSheet,
  useWindowDimensions,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useAppTheme } from '../theme/useAppTheme';
import Botton from './Components/Botton';
import Header from './Components/Header';

import { SafeAreaProvider } from 'react-native-safe-area-context';
// Individual slide component
const SlideItem = ({ item, styles }) => (
  <View style={styles.slideContainer}>
    <Image source={item.image} style={styles.slideImage} resizeMode="cover" />

    <View style={styles.textBlock}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  </View>
);

// Footer component
const Footer = ({
  slides,
  currentSlideIndex,
  theme,
  styles,
  goNextSlide,
  navigation,
  buttonWidth,
}) => (
  <View style={styles.footer}>
    <View style={styles.indicatorContainer}>
      {slides.map((_, index) => (
        <View
          key={index}
          style={[
            styles.indicator,
            currentSlideIndex === index && {
              backgroundColor: theme.primary,
              width: 25,
            },
          ]}
        />
      ))}
    </View>

    <View style={styles.footerButtonContainer}>
      {currentSlideIndex === slides.length - 1 ? (
        <Botton
          title="GET STARTED"
          onPress={() => navigation.navigate('AuthEntryScreen')}
          width={buttonWidth}
        />
      ) : (
        <Botton title="NEXT" onPress={goNextSlide} width={buttonWidth} />
      )}
    </View>
  </View>
);

const OnbordingScreens = ({ navigation }) => {
  const { height, width } = useWindowDimensions();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);
  const flatListRef = useRef(null);
  const { isDarkMode, theme, images } = useAppTheme();

  const buttonWidth = useMemo(() => Math.min(width * 0.72, 260), [width]);

  const styles = useMemo(
    () => createStyles(theme, height, width),
    [theme, height, width]
  );

  const slides = useMemo(
    () => [
      {
        id: '1',
        image: images.foregroundImage1,
        title: 'Drive. Earn. Grow.',
        subtitle:
          'Join a smarter ride network and take control of your earnings.',
      },
      {
        id: '2',
        image: images.foregroundImage2,
        title: 'Get More Rides',
        subtitle:
          'AI-powered matching brings more ride requests your way.',
      },
      {
        id: '3',
        image: images.foregroundImage3,
        title: 'Maximize Your Earnings',
        subtitle: 'Track your earnings, get instant payouts.',
      },
    ],
    [images]
  );

  useEffect(() => {
    if (!autoSlide) return;

    const timer = setTimeout(() => {
      if (currentSlideIndex === slides.length - 1) {
        navigation.replace('AuthEntryScreen');
        return;
      }

      const nextIndex = currentSlideIndex + 1;
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
      setCurrentSlideIndex(nextIndex);
    }, 3000);

    return () => clearTimeout(timer);
  }, [autoSlide, currentSlideIndex, slides.length, navigation]);

  const updateCurrentSlideIndex = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentSlideIndex(index);
  };

  const stopAutoSlide = () => {
    setAutoSlide(false);
  };

  const goNextSlide = () => {
    setAutoSlide(false);
    const nextIndex = currentSlideIndex + 1;
    if (nextIndex < slides.length) {
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
      setCurrentSlideIndex(nextIndex);
    } else {
      navigation.replace('AuthEntryScreen');
    }
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      {/* 1. Header sizes itself cleanly without overflowing */}
      <Header />

      {/* 2. FlatList starts directly after Header and takes remaining middle space */}
      <View style={styles.listWrapper}>
        <FlatList
          ref={flatListRef}
          data={slides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <SlideItem item={item} styles={styles} />}
          onScrollBeginDrag={stopAutoSlide}
          onMomentumScrollEnd={updateCurrentSlideIndex}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
        />
      </View>

      {/* 3. Footer with 20-30px breathing room */}
      <Footer
        slides={slides}
        currentSlideIndex={currentSlideIndex}
        theme={theme}
        styles={styles}
        goNextSlide={goNextSlide}
        navigation={navigation}
        buttonWidth={buttonWidth}
      />
    </SafeAreaProvider>
  );
};

// Styles
const createStyles = (theme, height, width) => {
  const isSmallPhone = height < 750;
  const isTablet = width >= 768;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    listWrapper: {
      flex: 1, // Starts immediately after Header and fills space down to Footer
    },
    slideContainer: {
      width: width,
      height: '100%',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    slideImage: {
      width: width,
      height: isSmallPhone ? '62%' : '66%', // Proportional to the slide area
    },
    textBlock: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 20,
    },
    title: {
      color: theme.textPrimary,
      fontSize: isTablet ? 24 : isSmallPhone ? 20 : 22,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    subtitle: {
      color: theme.textPrimary,
      fontSize: isTablet ? 15 : 13,
      marginTop: isSmallPhone ? 6 : 10,
      maxWidth: isTablet ? '60%' : '78%',
      lineHeight: isTablet ? 23 : 20,
      textAlign: 'center',
    },
    footer: {
      paddingHorizontal: 20,
      paddingTop: 20, // ~20-30px space after subtitle
      paddingBottom: isSmallPhone ? 24 : 36,
      alignItems: 'center',
    },
    indicatorContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 20, // ~20px space before button
    },
    indicator: {
      height: 2.5,
      width: 10,
      backgroundColor: theme.tabBar,
      marginHorizontal: 3,
      borderRadius: 2,
    },
    footerButtonContainer: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};

export default OnbordingScreens;

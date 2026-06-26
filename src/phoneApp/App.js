import React, { useState, useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import { Colors } from './constants/colors';

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simulate loading time for the splash screen (e.g. checking token)
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  // Show splash screen with GiveByte logo while app is loading
  if (!isReady) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.splashContainer}>
          <Image 
            source={require('./assets/images/logo_cyan.png')} 
            style={styles.splashLogo} 
            resizeMode="contain" 
          />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  // Once ready, load the Navigation and screens
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashLogo: {
    width: 250,
    height: 80,
  },
});

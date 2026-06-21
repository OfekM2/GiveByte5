import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens / Tabs
import LoginTab from './tabs/LoginTab';

const Stack = createNativeStackNavigator();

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
      <SafeAreaView style={styles.splashContainer}>
        <Image 
          source={require('./assets/logo_cyan.png')} 
          style={styles.splashLogo} 
          resizeMode="contain" 
        />
      </SafeAreaView>
    );
  }

  // Once ready, load the Navigation and screens
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginTab} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashLogo: {
    width: 250,
    height: 80,
  },
});

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { CartProvider } from '../context/CartContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { getCurrentUser } from '../services/api';

// Customer Screens
import LoginScreen from '../screens/LoginScreen/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen/RegisterScreen';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import OrdersScreen from '../screens/OrdersScreen/OrdersScreen';
import CartScreen from '../screens/CartScreen/CartScreen';
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen';
import RestaurantScreen from '../screens/RestaurantScreen/RestaurantScreen';

// Owner Screens
import ManageRestaurantsScreen from '../screens/ManageRestaurantsScreen/ManageRestaurantsScreen';
import RegisterRestaurantScreen from '../screens/RegisterRestaurantScreen/RegisterRestaurantScreen';
import ManageMenuScreen from '../screens/ManageMenuScreen/ManageMenuScreen';
import RegisterMenuItemScreen from '../screens/RegisterMenuItemScreen/RegisterMenuItemScreen';

const Stack = createNativeStackNavigator();

// --------------------------------------------------------
// CUSTOMER FLOW
// --------------------------------------------------------

function CustomerStack() {
  const { colors } = useTheme();
  return (
    <CartProvider>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Orders" component={OrdersScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Restaurant" component={RestaurantScreen} />
      </Stack.Navigator>
    </CartProvider>
  );
}

// --------------------------------------------------------
// BUSINESS OWNER FLOW
// --------------------------------------------------------

function OwnerStack() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="ManageRestaurants" component={ManageRestaurantsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="RegisterRestaurant" component={RegisterRestaurantScreen} />
      <Stack.Screen name="ManageMenu" component={ManageMenuScreen} />
      <Stack.Screen name="RegisterMenuItem" component={RegisterMenuItemScreen} />
    </Stack.Navigator>
  );
}

// --------------------------------------------------------
// MAIN ROUTER
// --------------------------------------------------------

function MainRouter() {
  const user = getCurrentUser();
  const isOwner = user && (user.role === 'owner' || user.role === 'admin');

  return (
    <ThemeProvider>
      {isOwner ? <OwnerStack /> : <CustomerStack />}
    </ThemeProvider>
  );
}

// --------------------------------------------------------
// ROOT NAVIGATOR
// --------------------------------------------------------

export default function AppNavigator() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Main" component={MainRouter} />
    </Stack.Navigator>
  );
}

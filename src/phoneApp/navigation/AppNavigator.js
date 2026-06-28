import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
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
const Tab = createBottomTabNavigator();

const useTabScreenOptions = () => {
  const { colors } = useTheme();
  
  return ({ route }) => ({
    headerShown: false,
    tabBarIcon: ({ focused, color, size }) => {
      let iconName;
      if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
      else if (route.name === 'Cart') iconName = focused ? 'cart' : 'cart-outline';
      else if (route.name === 'Orders') iconName = focused ? 'receipt' : 'receipt-outline';
      else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
      else if (route.name === 'My Restaurants') iconName = focused ? 'restaurant' : 'restaurant-outline';
      
      return <Ionicons name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.tabInactive || '#999',
    tabBarStyle: {
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderTopColor: colors.inputBorder,
      elevation: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      height: 90,
      paddingBottom: 28,
      paddingTop: 8,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600',
    }
  });
};

// --------------------------------------------------------
// CUSTOMER FLOW
// --------------------------------------------------------

function CustomerTabs() {
  const { colors } = useTheme();
  const screenOptions = useTabScreenOptions();
  return (
    <Tab.Navigator screenOptions={screenOptions} sceneContainerStyle={{ backgroundColor: colors.background }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function CustomerStack() {
  const { colors } = useTheme();
  return (
    <CartProvider>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
        {/* Restaurant is pushed on top of tabs */}
        <Stack.Screen name="Restaurant" component={RestaurantScreen} />
      </Stack.Navigator>
    </CartProvider>
  );
}

// --------------------------------------------------------
// BUSINESS OWNER FLOW
// --------------------------------------------------------

function OwnerTabs() {
  const { colors } = useTheme();
  const screenOptions = useTabScreenOptions();
  return (
    <Tab.Navigator screenOptions={screenOptions} sceneContainerStyle={{ backgroundColor: colors.background }}>
      <Tab.Screen name="My Restaurants" component={ManageRestaurantsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function OwnerStack() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="OwnerTabs" component={OwnerTabs} />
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

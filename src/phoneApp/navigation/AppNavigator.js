import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { CartProvider } from '../context/CartContext';
import { Colors } from '../constants/colors';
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

const tabScreenOptions = ({ route }) => ({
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
  tabBarActiveTintColor: Colors.primary,
  tabBarInactiveTintColor: Colors.tabInactive || '#999',
  tabBarStyle: {
    borderTopWidth: 1,
    borderTopColor: '#f1f3f5',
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

// --------------------------------------------------------
// CUSTOMER FLOW
// --------------------------------------------------------

function CustomerTabs() {
  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function CustomerStack() {
  return (
    <CartProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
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
  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen name="My Restaurants" component={ManageRestaurantsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function OwnerStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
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

  return isOwner ? <OwnerStack /> : <CustomerStack />;
}

// --------------------------------------------------------
// ROOT NAVIGATOR
// --------------------------------------------------------

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Main" component={MainRouter} />
    </Stack.Navigator>
  );
}

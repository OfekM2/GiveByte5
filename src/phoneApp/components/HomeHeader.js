import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { fetchUserProfile } from '../services/api';
import { createHomeStyles } from '../screens/HomeScreen/HomeScreen.styles';

export default function HomeHeader({ onProfilePress }) {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const [coordinates, setCoordinates] = useState('My Location');
  const homeStyles = createHomeStyles(colors);

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await fetchUserProfile();
        if (data && data.address && data.address.x != null && data.address.y != null) {
          setCoordinates(`X: ${data.address.x}, Y: ${data.address.y}`);
        } else {
          setCoordinates('Location not set');
        }
      } catch (err) {
        console.error('Failed to load profile for location:', err);
      }
    }
    loadUser();
  }, []);

  return (
    <View style={homeStyles.header}>
      <TouchableOpacity style={homeStyles.headerLeft} onPress={toggleTheme}>
        <Ionicons name={isDarkMode ? 'sunny' : 'moon-outline'} size={24} color={colors.textDark} />
      </TouchableOpacity>
      <TouchableOpacity style={homeStyles.headerLeft}>
        <Ionicons name="location-outline" size={18} color={colors.textDark} />
        <Text style={[homeStyles.locationText, { color: colors.textDark }]}>{coordinates}</Text>
        <Ionicons name="chevron-down" size={16} color={colors.textDark} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onProfilePress}>
        <View style={homeStyles.avatar} />
      </TouchableOpacity>
    </View>
  );
}

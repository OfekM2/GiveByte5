import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { fetchUserProfile, logout } from '../../services/api';
import { createStyles } from './ProfileScreen.styles';

export default function ProfileScreen({ navigation }) {
  const { colors, setLightMode } = useTheme();
  const styles = createStyles(colors);

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchUserProfile();
        setUser(data);
      } catch (err) {
        console.error('Failed to load profile:', err);
        setError(err.message || 'Could not load profile');
      } finally {
        setIsLoading(false);
      }
    }
    loadProfile();
  }, []);

  const handleLogout = () => {
    setLightMode();
    logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const getRoleBadgeStyle = (role) => {
    return role === 'admin' 
      ? [styles.badgeContainer, styles.badgeAdmin] 
      : [styles.badgeContainer, styles.badgeCustomer];
  };

  const getRoleTextStyle = (role) => {
    return role === 'admin'
      ? [styles.badgeText, styles.badgeTextAdmin]
      : [styles.badgeText, styles.badgeTextCustomer];
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Loading State */}
      {isLoading && (
        <View style={styles.centeredState}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}

      {/* Error State */}
      {!isLoading && !!error && (
        <View style={styles.centeredState}>
          <Ionicons name="alert-circle-outline" size={48} color="#ef4444" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Profile Details */}
      {!isLoading && !error && !!user && (
        <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
          <View style={styles.profileCard}>
            {/* Avatar */}
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: user.image || 'https://api.dicebear.com/7.x/avataaars/svg?seed=placeholder' }}
                style={styles.avatar}
                resizeMode="cover"
              />
            </View>

            {/* Name and Username */}
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.username}>@{user.username}</Text>

            {/* Role Badge */}
            <View style={getRoleBadgeStyle(user.role)}>
              <Text style={getRoleTextStyle(user.role)}>{user.role || 'customer'}</Text>
            </View>

            <View style={styles.divider} />

            {/* User Details Section */}
            <View style={styles.infoSection}>
              {/* Email */}
              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <Ionicons name="mail-outline" size={20} color={colors.primary} />
                </View>
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Email Address</Text>
                  <Text style={styles.infoValue}>{user.email}</Text>
                </View>
              </View>

              {/* Phone */}
              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <Ionicons name="call-outline" size={20} color={colors.primary} />
                </View>
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Phone Number</Text>
                  <Text style={styles.infoValue}>{user.phoneNumber}</Text>
                </View>
              </View>

              {/* Address (Coordinates) */}
              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <Ionicons name="location-outline" size={20} color={colors.primary} />
                </View>
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Delivery Location Coordinates</Text>
                  <Text style={styles.infoValue}>
                    {user.address ? `X: ${user.address.x}, Y: ${user.address.y}` : 'Not set'}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Log Out Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color="#ef4444" style={styles.logoutIcon} />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

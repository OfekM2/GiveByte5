import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { createStyles } from './ManageRestaurantsScreen.styles';
import { fetchRestaurants, deleteRestaurant, getCurrentUser } from '../../services/api';

export default function ManageRestaurantsScreen({ navigation }) {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const styles = createStyles(colors);

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentUser = getCurrentUser();

  const loadRestaurants = async () => {
    try {
      setLoading(true);
      const data = await fetchRestaurants();
      // Filter so owner only sees their own restaurants, admin sees all
      let filteredData = data;
      if (currentUser && currentUser.role !== 'admin') {
          filteredData = data.filter(r => r.creatorId === currentUser.id);
      }
      setRestaurants(filteredData);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to load restaurants');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadRestaurants();
    });
    return unsubscribe;
  }, [navigation]);

  const handleDelete = (id) => {
    Alert.alert('Delete Restaurant', 'Are you sure you want to delete this restaurant?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteRestaurant(id);
            setRestaurants(prev => prev.filter(r => r.id !== id));
          } catch (err) {
            Alert.alert('Error', err.message);
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.restaurantCard}>
      <View style={styles.restaurantInfo}>
        <Image 
          source={item.image ? { uri: item.image } : require('../../assets/images/logo_cyan.png')} 
          style={styles.restaurantImage} 
        />
        <View style={styles.restaurantDetails}>
          <Text style={styles.restaurantName}>{item.name}</Text>
          <Text style={styles.restaurantCategory}>{item.category}</Text>
        </View>
      </View>
      
      { (item.creatorId === currentUser?.id || currentUser?.role === 'admin') && (
        <View style={styles.actionsRow}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.actionButtonPrimary]}
            onPress={() => navigation.navigate('ManageMenu', { restaurantId: item.id, restaurantName: item.name })}
          >
            <Text style={styles.actionTextPrimary}>Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('RegisterRestaurant', { restaurant: item })}
          >
            <Text style={styles.actionText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => handleDelete(item.id)}
          >
            <Text style={styles.actionTextDanger}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Restaurants</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            <Ionicons name={isDarkMode ? 'sunny' : 'moon-outline'} size={24} color={colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            {currentUser?.image ? (
              <Image source={{ uri: currentUser.image }} style={styles.avatar} />
            ) : (
              <View style={styles.avatar} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <View style={styles.centeredState}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : restaurants.length === 0 ? (
        <View style={styles.centeredState}>
          <Ionicons name="restaurant-outline" size={48} color={colors.textSecondary} />
          <Text style={styles.stateText}>You haven't added any restaurants yet.</Text>
        </View>
      ) : (
        <FlatList
          data={restaurants}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      )}

      <TouchableOpacity 
        style={styles.floatingButton}
        onPress={() => navigation.navigate('RegisterRestaurant')}
      >
        <Ionicons name="add" size={32} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

import React, { useState, useCallback, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { FontSizes, FontWeights } from '../constants/typography';
import { useTheme } from '../context/ThemeContext';
import { getRecommendations, fetchRestaurants, fetchRestaurantProducts } from '../services/api';
import { CartContext } from '../context/CartContext';
import { MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.45;

export default function RecommendationsCarousel() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { addToCart } = useContext(CartContext);
  
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecommendations = async () => {
    try {
      let targetProductId = await AsyncStorage.getItem('@last_viewed_product');
      
      // Fallback: If no history, pick the first product from the first restaurant
      if (!targetProductId) {
        const restaurants = await fetchRestaurants();
        if (restaurants && restaurants.length > 0) {
          const firstRes = restaurants[0];
          const products = await fetchRestaurantProducts(firstRes.id || firstRes._id);
          if (products && products.length > 0) {
            targetProductId = products[0].id || products[0]._id;
          }
        }
      }

      if (targetProductId) {
        const data = await getRecommendations(targetProductId);
        setRecommendations(data || []);
      }
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchRecommendations();
    }, [])
  );

  if (loading || recommendations.length === 0) {
    return null; // Don't render anything if there are no recommendations
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.inputBorder }]}
      onPress={() => {
        // Navigate to the restaurant passing the populated restaurantId object
        if (item.restaurantId) {
            navigation.navigate('Restaurant', { restaurant: item.restaurantId });
        }
      }}
    >
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.infoContainer}>
        <Text style={[styles.name, { color: colors.textDark }]} numberOfLines={1}>{item.name}</Text>
        <Text style={[styles.price, { color: colors.primary }]}>₪{item.price}</Text>
      </View>
      <TouchableOpacity 
        style={[styles.addButton, { backgroundColor: colors.primary }]}
        onPress={() => addToCart({ ...item })}
      >
        <MaterialIcons name="add" size={20} color={colors.white} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={[styles.header, { color: colors.textDark }]}>Recommended For You</Text>
      <FlatList
        horizontal
        data={recommendations}
        keyExtractor={(item) => item.id || item._id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: FontWeights.extraBold,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  listContainer: {
    paddingHorizontal: 15,
  },
  card: {
    width: ITEM_WIDTH,
    borderRadius: 12,
    borderWidth: 1,
    marginHorizontal: 5,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 100,
  },
  infoContainer: {
    padding: 10,
    paddingBottom: 20, // Leave space for the add button
  },
  name: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.semiBold,
    marginBottom: 4,
  },
  price: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.bold,
  },
  addButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  }
});

import React, { useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { View, Text, FlatList, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { createHomeStyles } from '../screens/HomeScreen/HomeScreen.styles';
import RestaurantCard from './RestaurantCard';
import { CartContext } from '../context/CartContext';
import { calculateDistance } from '../utils/restaurantUtils';
import { getCurrentUser } from '../services/api';

export default function SearchResults({ query, results, isSearching, onRestaurantPress }) {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const navigation = useNavigation();
  const { addToCart } = useContext(CartContext);

  const currentUser = getCurrentUser();
  const userLocation = currentUser?.address;

  const renderRestaurantCard = ({ item }) => {
    const distance = calculateDistance(userLocation, item.address);
    return (
      <RestaurantCard
        restaurant={item}
        distance={distance}
        onPress={onRestaurantPress}
      />
    );
  };

  return (
    <View style={homeStyles.searchResultsContainer}>
      <Text style={homeStyles.searchResultsTitle}>Results for "{query}"</Text>
      
      {/* Loading Spinner */}
      {isSearching && (
        <View style={homeStyles.centeredState}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}

      {/* Empty State */}
      {!isSearching && results.restaurants.length === 0 && results.products.length === 0 && (
        <View style={homeStyles.centeredState}>
          <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
          <Text style={homeStyles.stateText}>No matches found</Text>
        </View>
      )}

      {/* Matching Restaurants */}
      {!isSearching && results.restaurants.length > 0 && (
        <View style={homeStyles.searchSection}>
          <Text style={homeStyles.searchSectionTitle}>Restaurants</Text>
          <FlatList
            data={results.restaurants}
            renderItem={renderRestaurantCard}
            keyExtractor={(item) => `search-rest-${item.id || item._id}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={homeStyles.restaurantList}
          />
        </View>
      )}

      {/* Matching Menu Items (Products) */}
      {!isSearching && results.products.length > 0 && (
        <View style={homeStyles.searchSection}>
          <Text style={homeStyles.searchSectionTitle}>Menu Items</Text>
          {results.products.map((product) => (
            <TouchableOpacity 
              key={product.id || product._id} 
              style={homeStyles.productItem}
              onPress={() => {
                if (product.restaurantId) {
                  navigation.navigate('Restaurant', { restaurant: product.restaurantId });
                }
              }}
            >
              <View style={homeStyles.productInfo}>
                <Text style={homeStyles.productName}>{product.name}</Text>
                <Text style={homeStyles.productDescription} numberOfLines={2}>{product.description}</Text>
                <Text style={homeStyles.productPrice}>₪{product.price}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {!!product.image && (
                  <Image source={{ uri: product.image }} style={homeStyles.productImage} />
                )}
                <TouchableOpacity 
                  style={[homeStyles.productAddButton, { backgroundColor: colors.primary }]}
                  onPress={() => {
                    const resObj = product.restaurantId || {};
                    const rId = resObj._id || resObj.id || product.restaurantId;
                    const dFee = resObj.deliveryFee || 0;
                    addToCart({ 
                      ...product,
                      restaurantId: rId,
                      deliveryFee: dFee
                    });
                  }}
                >
                  <MaterialIcons name="add" size={20} color={colors.white} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

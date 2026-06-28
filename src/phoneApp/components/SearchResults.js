import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, Text, FlatList, ActivityIndicator, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createHomeStyles } from '../screens/HomeScreen/HomeScreen.styles';
import RestaurantCard from './RestaurantCard';

export default function SearchResults({ query, results, isSearching, onRestaurantPress }) {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const renderRestaurantCard = ({ item }) => (
    <RestaurantCard
      restaurant={item}
      onPress={onRestaurantPress}
    />
  );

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
            <View key={product.id || product._id} style={homeStyles.productItem}>
              <View style={homeStyles.productInfo}>
                <Text style={homeStyles.productName}>{product.name}</Text>
                <Text style={homeStyles.productDescription} numberOfLines={2}>{product.description}</Text>
                <Text style={homeStyles.productPrice}>₪{product.price}</Text>
              </View>
              {!!product.image && (
                <Image source={{ uri: product.image }} style={homeStyles.productImage} />
              )}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

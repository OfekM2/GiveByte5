import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createHomeStyles } from '../screens/HomeScreen/HomeScreen.styles';
import CategoryCarousel from './CategoryCarousel';
import RecommendationsCarousel from './RecommendationsCarousel';
import RestaurantCard from './RestaurantCard';
import { filterByCategory, calculateDistance } from '../utils/restaurantUtils';
import { getCurrentUser } from '../services/api';

export default function DefaultHomeFeed({
  categories,
  selectedCategory,
  restaurants,
  isLoading,
  error,
  onSelectCategory,
  onRestaurantPress,
  onClearCategory,
}) {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const filteredRestaurants = filterByCategory(restaurants, selectedCategory);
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
    <View style={{ flex: 1 }}>
      {/* Categories Carousel */}
      <View style={homeStyles.categoriesSection}>
        <CategoryCarousel
          categories={categories}
          onSelectCategory={onSelectCategory}
          selectedCategory={selectedCategory}
        />
      </View>

      {/* Nearby Restaurants Section Header */}
      <View style={homeStyles.sectionHeader}>
        <Text style={homeStyles.sectionTitle}>
          {selectedCategory ? `${selectedCategory} Restaurants` : 'Nearby Restaurants'}
        </Text>
        {!!selectedCategory && (
          <TouchableOpacity onPress={onClearCategory}>
            <Text style={homeStyles.seeAllText}>See all</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Loading state */}
      {isLoading && (
        <View style={homeStyles.centeredState}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}

      {/* Error state */}
      {!isLoading && !!error && (
        <View style={homeStyles.centeredState}>
          <Ionicons name="cloud-offline-outline" size={48} color={colors.textSecondary} />
          <Text style={homeStyles.stateText}>Could not load restaurants</Text>
        </View>
      )}

      {/* Empty state */}
      {!isLoading && !error && filteredRestaurants.length === 0 && (
        <View style={homeStyles.centeredState}>
          <Text style={homeStyles.stateEmoji}>🛵</Text>
          <Text style={homeStyles.stateText}>No restaurants found</Text>
        </View>
      )}

      {/* Restaurant list */}
      {!isLoading && !error && filteredRestaurants.length > 0 && (
        <FlatList
          data={filteredRestaurants}
          renderItem={renderRestaurantCard}
          keyExtractor={(item) => item.id || item._id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={homeStyles.restaurantList}
          scrollEnabled={true}
          nestedScrollEnabled={true}
        />
      )}

      {/* Recommendations Carousel */}
      <RecommendationsCarousel />
    </View>
  );
}

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { homeStyles } from './HomeScreen.styles';
import SearchBar from '../../components/SearchBar';
import CategoryCarousel from '../../components/CategoryCarousel';
import RestaurantCard from '../../components/RestaurantCard';
import { categories } from '../../constants/dummyData';
import { Colors } from '../../constants/colors';
import { loadRestaurants, filterByCategory, toggleCategory } from '../../utils/restaurantUtils';

export default function HomeScreen({ navigation }) {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRestaurants(setRestaurants, setError, setIsLoading);
  }, []);

  const filteredRestaurants = filterByCategory(restaurants, selectedCategory);

  const handleCategoryPress = (categoryName) => {
    setSelectedCategory(toggleCategory(categoryName, selectedCategory));
  };

  const handleRestaurantPress = (restaurant) => {
    console.log('Restaurant tapped:', restaurant.name);
  };

  const handleSearchPress = () => {
    console.log('Search tapped');
  };

  const handleOrdersPress = () => {
    navigation.navigate('Orders');
  };

  const renderRestaurantCard = ({ item }) => (
    <RestaurantCard
      restaurant={item}
      onPress={handleRestaurantPress}
    />
  );

  return (
    <SafeAreaView style={homeStyles.container}>
      {/* Scrollable content */}
      <ScrollView
        style={homeStyles.container}
        contentContainerStyle={homeStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={homeStyles.header}>
          <View style={homeStyles.headerLeft}>
            <Ionicons name="notifications-outline" size={24} color={Colors.textDark} />
          </View>
          <TouchableOpacity style={homeStyles.headerLeft}>
            <Ionicons name="location-outline" size={18} color={Colors.textDark} />
            <Text style={homeStyles.locationText}>My Location</Text>
            <Ionicons name="chevron-down" size={16} color={Colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <View style={homeStyles.avatar} />
          </TouchableOpacity>
        </View>

        {/* ── Categories Carousel ── */}
        <View style={homeStyles.categoriesSection}>
          <CategoryCarousel
            categories={categories}
            onSelectCategory={handleCategoryPress}
            selectedCategory={selectedCategory}
          />
        </View>

        {/* ── Nearby Restaurants ── */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>
            {selectedCategory ? `${selectedCategory} Restaurants` : 'Nearby Restaurants'}
          </Text>
          {selectedCategory && (
            <TouchableOpacity onPress={() => setSelectedCategory(null)}>
              <Text style={homeStyles.seeAllText}>See all</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Loading state */}
        {isLoading && (
          <View style={homeStyles.centeredState}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
        )}

        {/* Error state */}
        {!isLoading && error && (
          <View style={homeStyles.centeredState}>
            <Ionicons name="cloud-offline-outline" size={48} color={Colors.textSecondary} />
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
            keyExtractor={(item) => item._id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={homeStyles.restaurantList}
            scrollEnabled={true}
            nestedScrollEnabled={true}
          />
        )}
      </ScrollView>

      {/* ── Floating Bottom Bar ── */}
      <View style={homeStyles.floatingBar}>
        <TouchableOpacity style={homeStyles.ordersButton} onPress={handleOrdersPress}>
          <Ionicons name="basket-outline" size={22} color={Colors.white} />
        </TouchableOpacity>
        <SearchBar
          placeholder="Search"
          onChangeText={handleSearchPress}
        />
      </View>
    </SafeAreaView>
  );
}


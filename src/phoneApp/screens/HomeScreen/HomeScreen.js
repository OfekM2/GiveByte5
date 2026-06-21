import React from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { homeStyles } from './HomeScreen.styles';
import SearchBar from '../../components/SearchBar';
import CategoryCarousel from '../../components/CategoryCarousel';
import RestaurantCard from '../../components/RestaurantCard';
import { categories, dummyRestaurants } from '../../constants/dummyData';
import { Colors } from '../../constants/colors';

export default function HomeScreen({ navigation }) {
  const handleCategoryPress = (categoryName) => {
    console.log('Category tapped:', categoryName);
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
      distance={5 + Math.random() * 10} // Placeholder distance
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
          />
        </View>

        {/* ── Nearby Restaurants ── */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>Nearby Restaurants</Text>
          <TouchableOpacity>
            <Text style={homeStyles.seeAllText}>More</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={dummyRestaurants}
          renderItem={renderRestaurantCard}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={homeStyles.restaurantList}
          scrollEnabled={true}
          nestedScrollEnabled={true}
        />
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

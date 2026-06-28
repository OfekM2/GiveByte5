import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createHomeStyles } from './HomeScreen.styles';
import { categories } from '../../constants/dummyData';
import { loadRestaurants, toggleCategory } from '../../utils/restaurantUtils';
import { searchDatabase } from '../../services/api';

// Subcomponents
import HomeHeader from '../../components/HomeHeader';
import HomeBottomBar from '../../components/HomeBottomBar';
import DefaultHomeFeed from '../../components/DefaultHomeFeed';
import SearchResults from '../../components/SearchResults';

export default function HomeScreen({ navigation }) {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const [restaurants, setRestaurants] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({ restaurants: [], products: [] });
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    loadRestaurants(setRestaurants, setError, setIsLoading);
  }, []);

  const handleCategoryPress = (categoryName) => {
    setSelectedCategory(toggleCategory(categoryName, selectedCategory));
  };

  const handleRestaurantPress = (restaurant) => {
    navigation.navigate('Restaurant', { restaurant });
  };

  const handleSearchChange = async (text) => {
    setSearchQuery(text);
    if (text.trim().length >= 2) {
      try {
        setIsSearching(true);
        const results = await searchDatabase(text.trim());
        setSearchResults(results);
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        setIsSearching(false);
      }
    } else {
      setSearchResults({ restaurants: [], products: [] });
    }
  };

  const isSearchActive = searchQuery.trim().length >= 2;

  return (
    <SafeAreaView style={homeStyles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'height' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          style={homeStyles.container}
          contentContainerStyle={homeStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <HomeHeader onProfilePress={() => navigation.navigate('Profile')} />

          {/* Conditional feed rendering */}
          {isSearchActive ? (
            <SearchResults
              query={searchQuery}
              results={searchResults}
              isSearching={isSearching}
              onRestaurantPress={handleRestaurantPress}
            />
          ) : (
            <DefaultHomeFeed
              categories={categories}
              selectedCategory={selectedCategory}
              restaurants={restaurants}
              isLoading={isLoading}
              error={error}
              onSelectCategory={handleCategoryPress}
              onRestaurantPress={handleRestaurantPress}
              onClearCategory={() => setSelectedCategory(null)}
            />
          )}
        </ScrollView>

        {/* Bottom Floating bar containing search bar */}
        <HomeBottomBar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

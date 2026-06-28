import React, { useState, useEffect, useContext } from 'react';
import { useTheme } from '../../context/ThemeContext';
import {View, Text, Image, TouchableOpacity, FlatList, ScrollView, ActivityIndicator} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { createStyles } from './RestaurantScreen.styles';
import { fetchRestaurantProducts, recordProductView } from '../../services/api';
import { CartContext } from '../../context/CartContext';

const CATEGORIES = ['Full Menu', 'Main', 'Side', 'Drink', 'Dessert'];

export default function RestaurantScreen({ route, navigation }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { restaurant } = route.params;
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Full Menu');

  const { cartItems, addToCart } = useContext(CartContext);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true);
        const restaurantId = restaurant._id || restaurant.id;
        const data = await fetchRestaurantProducts(restaurantId);
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadProducts();
  }, [restaurant]);

  const filteredProducts = activeCategory === 'Full Menu'
    ? products
    : products.filter(p => p.type === activeCategory);

  const renderHeader = () => (
    <View>
      {/* Cover Image */}
      <View>
        <Image 
          source={{ uri: restaurant.image }} 
          style={styles.coverImage} 
          resizeMode="cover"
        />
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      {/* Restaurant Info */}
      <View style={styles.restaurantInfoContainer}>
        <Text style={styles.restaurantName}>{restaurant.name}</Text>
        <View style={styles.metaContainer}>
          <Text style={styles.metaText}>{restaurant.category}</Text>
          <Text style={styles.metaText}>•</Text>
          <Text style={styles.metaText}>{restaurant.deliveryFee === 0 ? 'Free Delivery' : `₪${restaurant.deliveryFee}`}</Text>
          <Text style={styles.metaText}>•</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color={colors.ratingGold} />
            <Text style={styles.ratingText}>{restaurant.rating}</Text>
          </View>
        </View>
      </View>

      {/* Category Bar */}
      <View style={styles.categoryBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryTab, isActive && styles.activeCategoryTab]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text style={[styles.categoryTabText, isActive && styles.activeCategoryTabText]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );

  const renderProductItem = ({ item }) => (
    <View style={styles.productItem}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.productPrice}>₪{item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.imageContainer}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.productImage} />
        ) : (
          <View style={[styles.productImage, { backgroundColor: colors.inputBackground }]} />
        )}
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => {
            const restaurantId = restaurant._id || restaurant.id;
            const productId = item._id || item.id;
            recordProductView(restaurantId, productId);
            addToCart({ 
              ...item, 
              restaurantId, 
              deliveryFee: restaurant.deliveryFee 
            });
          }}
        >
          <Ionicons name="add" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={{ color: 'red' }}>Error: {error}</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20 }}>
            <Text style={{ color: colors.primary }}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item, index) => item._id || item.id || index.toString()}
        renderItem={renderProductItem}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
      />
      
      {/* Floating View Cart Button */}
      {totalItems > 0 && (
        <View style={styles.floatingButtonContainer}>
          <TouchableOpacity 
            style={styles.floatingButton}
            onPress={() => navigation.navigate('CustomerTabs', { screen: 'Cart' })}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="cart-outline" size={24} color={colors.white} />
              <Text style={[styles.floatingButtonText, { marginLeft: 10 }]}>{totalItems}</Text>
            </View>
            <Text style={styles.floatingButtonText}>View Cart</Text>
            <Text style={styles.floatingButtonText}>₪{totalPrice.toFixed(2)}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

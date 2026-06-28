import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { fetchUserOrders } from '../../services/api';
import { createStyles } from './OrdersScreen.styles';

export default function OrdersScreen({ navigation }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadOrders() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchUserOrders();
        // Sort orders by date descending (latest first)
        const sorted = (data || []).sort((a, b) => new Date(b.date) - new Date(a.date));
        setOrders(sorted);
      } catch (err) {
        console.error('Failed to load orders:', err);
        setError(err.message || 'Could not load your orders');
      } finally {
        setIsLoading(false);
      }
    }
    loadOrders();
  }, []);

  const formatDate = (isoString) => {
    if (!isoString) return '';
    try {
      const date = new Date(isoString);
      // Format as "YYYY-MM-DD HH:MM"
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      const hh = String(date.getHours()).padStart(2, '0');
      const min = String(date.getMinutes()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
    } catch (e) {
      return isoString.substring(0, 16).replace('T', ' ');
    }
  };

  const renderOrderItem = ({ item: order }) => {
    const restaurant = order.restaurantId || {};
    
    return (
      <View style={styles.orderCard}>
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View style={styles.restaurantInfo}>
            <Image
              source={{ uri: restaurant.image || 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=100&h=100&fit=crop' }}
              style={styles.restaurantImage}
            />
            <Text style={styles.restaurantName} numberOfLines={1}>
              {restaurant.name || 'Unknown Restaurant'}
            </Text>
          </View>
          <Text style={styles.orderDate}>{formatDate(order.date)}</Text>
        </View>

        {/* Card Body - Items list */}
        <View style={styles.itemsSection}>
          {order.items.map((item, index) => (
            <Text key={index} style={styles.itemRow}>
              • {item.quantity}x {item.productName} (₪{item.productPrice} each)
            </Text>
          ))}
        </View>

        {/* Card Footer */}
        <View style={styles.cardFooter}>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Total:</Text>
            <Text style={styles.priceText}>₪{order.totalPrice}</Text>
          </View>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>Completed</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order History</Text>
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
          <Text style={styles.stateTitle}>Error loading history</Text>
          <Text style={styles.stateText}>{error}</Text>
        </View>
      )}

      {/* Empty State */}
      {!isLoading && !error && orders.length === 0 && (
        <View style={styles.centeredState}>
          <Text style={styles.stateEmoji}>🍕</Text>
          <Text style={styles.stateTitle}>No orders placed yet</Text>
          <Text style={styles.stateText}>When you order from restaurants, your order receipt history will show up here.</Text>
        </View>
      )}

      {/* Orders List */}
      {!isLoading && !error && orders.length > 0 && (
        <FlatList
          data={orders}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item.id || item._id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

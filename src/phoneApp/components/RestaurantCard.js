import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FontSizes, FontWeights } from '../constants/typography';

/**
 * Restaurant card matching the web client's RestaurantCard.
 * Props: { restaurant, distance, onPress }
 * - restaurant: { id, name, category, rating, deliveryFee, image }
 * - distance: number (km), used to calculate delivery time
 * - onPress: callback when card is tapped
 */
export default function RestaurantCard({ restaurant, distance, onPress }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { name, category, rating, deliveryFee, image } = restaurant;

  // Calculate estimated delivery time from distance (distance is now scaled)
  let deliveryTime = null;
  if (Number.isFinite(distance)) {
    // Add 15 minutes base prep time so even exact same locations show 15 min
    const totalTime = distance + 15;
    const roundedTime = Math.round(totalTime / 5) * 5;
    deliveryTime = roundedTime > 90 ? '90+' : `${roundedTime}`;
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress?.(restaurant)}
      activeOpacity={0.85}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} />
      </View>

      {/* Card info */}
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
        </View>
        <Text style={styles.category}>{category}</Text>

        <View style={styles.metaRow}>
          <View style={styles.timeContainer}>
            <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.timeText}>{deliveryTime ? `${deliveryTime} min` : '--'}</Text>
          </View>
          <Text style={styles.deliveryFee}>
            {deliveryFee === 0 ? 'Free delivery' : `₪${deliveryFee} delivery`}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const CARD_WIDTH = 220;

const createStyles = (colors) => StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    width: '100%',
    height: 140,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  info: {
    padding: 12,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
    flex: 1,
  },
  category: {
    fontSize: FontSizes.small,
    color: colors.textSecondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 12,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    color: colors.textSecondary,
  },
  deliveryFee: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    color: colors.primary,
  },
});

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

  // Calculate estimated delivery time from distance (same logic as web client)
  let deliveryTime = null;
  if (Number.isFinite(distance)) {
    const roundedTime = Math.round(distance / 5) * 5;
    deliveryTime = roundedTime > 90 ? '90+' : `${roundedTime}`;
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress?.(restaurant)}
      activeOpacity={0.85}
    >
      {/* Image with delivery time badge */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} />
        {deliveryTime !== null && (
          <View style={styles.timeBadge}>
            <Text style={styles.timeBadgeText}>{deliveryTime} min</Text>
          </View>
        )}
      </View>

      {/* Card info */}
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
        </View>
        <Text style={styles.category}>{category}</Text>

        <View style={styles.metaRow}>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color={colors.ratingGold} />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>
          <Text style={styles.deliveryFee}>
            {deliveryFee === 0 ? 'Free delivery' : `NIS ${deliveryFee} delivery`}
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
  timeBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  timeBadgeText: {
    fontSize: 12,
    fontWeight: FontWeights.semiBold,
    color: colors.textDark,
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
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    color: colors.textDark,
  },
  deliveryFee: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    color: colors.primary,
  },
});

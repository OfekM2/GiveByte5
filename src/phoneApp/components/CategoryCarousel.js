import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { FontSizes, FontWeights } from '../constants/typography';

/**
 * Horizontally scrollable category carousel.
 * Each category is a square card with an emoji and a label.
 * Uses FlatList for lazy rendering with many categories.
 */
export default function CategoryCarousel({ categories, onSelectCategory, selectedCategory }) {
  const renderItem = ({ item }) => {
    const isSelected = item.name === selectedCategory;

    return (
      <TouchableOpacity
        style={styles.categoryItem}
        onPress={() => onSelectCategory?.(item.name)}
        activeOpacity={0.7}
      >
        <View style={[styles.emojiBox, isSelected && styles.emojiBoxSelected]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <Text style={[styles.label, isSelected && styles.labelSelected]} numberOfLines={1}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={categories}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryItem: {
    alignItems: 'center',
    width: 80,
  },
  emojiBox: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: Colors.searchBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  emojiBoxSelected: {
    backgroundColor: Colors.primary,
  },
  emoji: {
    fontSize: 32,
  },
  label: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    color: Colors.textDark,
    textAlign: 'center',
  },
  labelSelected: {
    color: Colors.primary,
    fontWeight: FontWeights.bold,
  },
});
